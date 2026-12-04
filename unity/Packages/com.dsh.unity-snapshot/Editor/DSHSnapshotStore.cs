using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;
using Object = UnityEngine.Object;

namespace DSH.UnitySnapshot
{
    /// <summary>
    /// Captures serialized scene objects and applies them back. A snapshot keeps
    /// both the serialized property path and the field identity (type and name),
    /// so a field that moved inside a renamed script type can still be recovered
    /// when its script GUID and value type match.
    /// </summary>
    public static class DSHSnapshotStore
    {
        public const string Format = "dsh.unity-snapshot";
        public const int FormatVersion = 1;
        public const string BridgeVersion = "1.0.0";

        private const int MaxPropertiesPerComponent = 4000;
        private const int MaxArrayElements = 512;
        private const int MaxWarnings = 120;
        private const int MaxStringLength = 20000;

        private static readonly UTF8Encoding Utf8NoBom = new UTF8Encoding(false);

        private static readonly HashSet<string> SkippedPropertyPaths = new HashSet<string>(StringComparer.Ordinal)
        {
            "m_ObjectHideFlags",
            "m_CorrespondingSourceObject",
            "m_PrefabInstance",
            "m_PrefabAsset",
            "m_GameObject",
            "m_Script",
            "m_EditorHideFlags",
            "m_EditorClassIdentifier",
            "m_Children",
            "m_Father",
            "m_RootOrder",
            "m_Enabled",
        };

        /// <summary>Project root that owns the DSH_Snapshots directory.</summary>
        public static string ProjectRoot
        {
            get { return Path.GetFullPath(Path.Combine(Application.dataPath, "..")); }
        }

        /// <summary>Directory containing current, archive, backup, and trash snapshots.</summary>
        public static string RootDir
        {
            get { return Path.Combine(ProjectRoot, "DSH_Snapshots"); }
        }

        private static string CurrentPath
        {
            get { return Path.Combine(RootDir, "current.json"); }
        }

        private static string ArchiveDir
        {
            get { return Path.Combine(RootDir, "archive"); }
        }

        private static string BackupDir
        {
            get { return Path.Combine(RootDir, "backups"); }
        }

        private static string TrashDir
        {
            get { return Path.Combine(RootDir, "trash"); }
        }

        /// <summary>Read the bridge-facing project and scene status.</summary>
        public static StatusResponse GetStatus()
        {
            EnsureDirectories();
            var stage = PrefabStageUtility.GetCurrentPrefabStage();
            var scene = stage != null ? stage.scene : SceneManager.GetActiveScene();
            var response = new StatusResponse
            {
                ok = true,
                connected = true,
                bridgeVersion = BridgeVersion,
                projectName = Path.GetFileName(ProjectRoot),
                projectPath = ProjectRoot,
                unityVersion = Application.unityVersion,
                scene = new SceneInfo
                {
                    path = stage != null ? stage.assetPath : scene.path,
                    name = stage != null ? Path.GetFileNameWithoutExtension(stage.assetPath) : scene.name,
                    prefabAssetPath = stage != null ? stage.assetPath : null,
                    isDirty = scene.isDirty,
                    isPrefabStage = stage != null,
                },
                current = TryReadMeta("current", true),
                snapshotCount = Directory.GetFiles(ArchiveDir, "*.json").Length,
                snapshotsDir = RootDir,
            };
            return response;
        }

        /// <summary>Capture the current scene (or selection) into current.json.</summary>
        public static SnapshotData SaveCurrent(SaveRequest request)
        {
            RequireEditMode();
            request = request ?? new SaveRequest();
            EnsureDirectories();
            var snapshot = Capture(request.selectionOnly);
            snapshot.id = "current";
            snapshot.name = string.IsNullOrWhiteSpace(request.name) ? "当前调试参数" : request.name.Trim();
            snapshot.note = request.note ?? string.Empty;
            snapshot.createdAt = Now();
            snapshot.updatedAt = snapshot.createdAt;
            WriteSnapshot(CurrentPath, snapshot);

            if (!request.archive)
            {
                return snapshot;
            }

            var archived = Clone(snapshot);
            archived.id = NewId();
            archived.name = string.IsNullOrWhiteSpace(request.name)
                ? DefaultName(snapshot.sceneName)
                : request.name.Trim();
            archived.note = request.note ?? string.Empty;
            archived.createdAt = Now();
            archived.updatedAt = archived.createdAt;
            WriteSnapshot(Path.Combine(ArchiveDir, archived.id + ".json"), archived);
            return archived;
        }

        /// <summary>Capture the current scene and keep it as a named archive.</summary>
        public static SnapshotData CreateArchive(SaveRequest request)
        {
            request = request ?? new SaveRequest();
            request.archive = true;
            return SaveCurrent(request);
        }

        /// <summary>Recapture the current scene into an existing archive id.</summary>
        public static SnapshotData UpdateArchive(string id, UpdateRequest request)
        {
            if (string.IsNullOrWhiteSpace(id) || id == "current")
            {
                throw new InvalidOperationException("只能更新已存档的快照。");
            }

            RequireEditMode();
            request = request ?? new UpdateRequest();
            var previous = Read(id);
            var snapshot = Capture(request.selectionOnly);
            snapshot.id = id;
            snapshot.name = string.IsNullOrWhiteSpace(request.name) ? previous.name : request.name.Trim();
            snapshot.note = request.note ?? previous.note ?? string.Empty;
            snapshot.createdAt = previous.createdAt;
            snapshot.updatedAt = Now();
            WriteSnapshot(Path.Combine(ArchiveDir, id + ".json"), snapshot);

            var current = Clone(snapshot);
            current.id = "current";
            current.name = "当前调试参数";
            current.createdAt = Now();
            current.updatedAt = current.createdAt;
            WriteSnapshot(CurrentPath, current);
            return snapshot;
        }

        /// <summary>Read all archive metadata, newest first.</summary>
        public static SnapshotMeta[] ListArchives()
        {
            EnsureDirectories();
            var files = Directory.GetFiles(ArchiveDir, "*.json");
            var result = new List<SnapshotMeta>();
            foreach (var file in files)
            {
                try
                {
                    var snapshot = ReadFile(file);
                    result.Add(MetaOf(snapshot, file, false));
                }
                catch (Exception exception)
                {
                    Debug.LogWarning("[DSH Snapshot] 跳过无法读取的存档 " + file + "：" + exception.Message);
                }
            }

            return result
                .OrderByDescending(meta => meta.updatedAt, StringComparer.Ordinal)
                .ToArray();
        }

        /// <summary>Read one snapshot by id; "current" is the working snapshot.</summary>
        public static SnapshotData Read(string id)
        {
            var path = ResolvePath(id);
            if (!File.Exists(path))
            {
                throw new InvalidOperationException("找不到快照：" + id);
            }

            var snapshot = ReadFile(path);
            snapshot.id = id;
            return snapshot;
        }

        /// <summary>Move an archive to the trash directory.</summary>
        public static void DeleteArchive(string id)
        {
            if (string.IsNullOrWhiteSpace(id) || id == "current")
            {
                throw new InvalidOperationException("当前工作快照不能删除。");
            }

            var path = ResolvePath(id);
            if (!File.Exists(path))
            {
                throw new InvalidOperationException("找不到快照：" + id);
            }

            Directory.CreateDirectory(TrashDir);
            var target = Path.Combine(TrashDir, id + "-" + DateTime.Now.ToString("yyyyMMdd-HHmmss") + ".json");
            if (File.Exists(target))
            {
                target = Path.Combine(TrashDir, id + "-" + DateTime.Now.ToString("yyyyMMdd-HHmmss") + "-" + Guid.NewGuid().ToString("N").Substring(0, 4) + ".json");
            }

            File.Move(path, target);
        }

        /// <summary>
        /// Apply one snapshot to the current scene. A pre-apply snapshot is
        /// written to backups before any object is touched.
        /// </summary>
        public static ApplyResponse Apply(string id, bool saveScene)
        {
            RequireEditMode();
            var snapshot = Read(id);
            var stage = PrefabStageUtility.GetCurrentPrefabStage();
            if (snapshot.prefabStage && stage == null)
            {
                throw new InvalidOperationException("这个快照来自预制体编辑模式。请先在 Unity 中打开对应的预制体，再应用。");
            }

            EnsureDirectories();
            var backup = Capture(false);
            backup.id = "pre-apply-" + DateTime.Now.ToString("yyyyMMdd-HHmmss");
            backup.name = "应用前自动备份";
            backup.note = "由 DSH Unity Snapshot 在应用「" + snapshot.name + "」前自动创建。";
            backup.createdAt = Now();
            backup.updatedAt = backup.createdAt;
            var backupPath = Path.Combine(BackupDir, backup.id + ".json");
            if (File.Exists(backupPath))
            {
                backupPath = Path.Combine(BackupDir, backup.id + "-" + Guid.NewGuid().ToString("N").Substring(0, 4) + ".json");
            }

            WriteSnapshot(backupPath, backup);

            var scene = stage != null ? stage.scene : SceneManager.GetActiveScene();
            var roots = stage != null
                ? new[] { stage.prefabContentsRoot }
                : scene.GetRootGameObjects();

            var report = new ApplyReport();
            var warnings = new List<string>();
            if (!snapshot.prefabStage && stage != null)
            {
                AddWarning(warnings, "当前在预制体编辑模式，快照来自场景；只应用仍能定位到的对象。");
            }

            var currentScenePath = stage != null ? stage.assetPath : scene.path;
            if (!string.IsNullOrEmpty(snapshot.scenePath) && !string.IsNullOrEmpty(currentScenePath)
                && snapshot.scenePath != currentScenePath)
            {
                AddWarning(warnings, "快照场景与当前场景不同：" + snapshot.scenePath + " → " + currentScenePath + "。只应用仍能定位到的对象。");
            }

            Undo.IncrementCurrentGroup();
            var undoGroup = Undo.GetCurrentGroup();
            Undo.SetCurrentGroupName("Apply DSH Snapshot: " + snapshot.name);

            foreach (var captured in snapshot.objects ?? new SnapshotObject[0])
            {
                var gameObject = FindGameObject(captured, scene, roots);
                if (gameObject == null)
                {
                    report.missingObjects++;
                    AddWarning(warnings, "找不到对象：" + (captured.path ?? captured.name ?? captured.globalId));
                    continue;
                }

                Undo.RegisterCompleteObjectUndo(gameObject, "Apply DSH Snapshot");
                SetGameObject(gameObject, captured, warnings);
                report.appliedObjects++;

                foreach (var capturedComponent in captured.components ?? new SnapshotComponent[0])
                {
                    var component = FindComponent(gameObject, capturedComponent);
                    if (component == null)
                    {
                        report.missingComponents++;
                        AddWarning(warnings, "找不到组件：" + (captured.path ?? gameObject.name) + " / " + capturedComponent.type);
                        continue;
                    }

                    Undo.RegisterCompleteObjectUndo(component, "Apply DSH Snapshot");
                    ApplyComponent(component, capturedComponent, report, warnings);
                    EditorUtility.SetDirty(component);
                    if (PrefabUtility.IsPartOfPrefabInstance(component))
                    {
                        PrefabUtility.RecordPrefabInstancePropertyModifications(component);
                    }

                    report.appliedComponents++;
                }
            }

            Undo.CollapseUndoOperations(undoGroup);

            if (saveScene)
            {
                if (stage != null)
                {
                    PrefabUtility.SaveAsPrefabAsset(stage.prefabContentsRoot, stage.assetPath);
                    AssetDatabase.SaveAssets();
                }
                else
                {
                    EditorSceneManager.MarkSceneDirty(scene);
                    if (!EditorSceneManager.SaveScene(scene))
                    {
                        throw new InvalidOperationException("参数已应用，但保存场景失败。请检查场景是否可写。");
                    }
                }

                report.savedScene = true;
            }

            report.warnings = warnings.ToArray();
            return new ApplyResponse
            {
                ok = true,
                snapshot = MetaOf(snapshot, ResolvePath(id), id == "current"),
                report = report,
            };
        }

        /// <summary>Capture the active scene, prefab stage, or selected objects.</summary>
        public static SnapshotData Capture(bool selectionOnly)
        {
            var stage = PrefabStageUtility.GetCurrentPrefabStage();
            var scene = stage != null ? stage.scene : SceneManager.GetActiveScene();
            var roots = stage != null
                ? new[] { stage.prefabContentsRoot }
                : scene.GetRootGameObjects();

            var gameObjects = new List<GameObject>();
            var seen = new HashSet<int>();
            if (selectionOnly)
            {
                foreach (var selected in Selection.gameObjects)
                {
                    if (selected == null || selected.scene != scene)
                    {
                        continue;
                    }

                    AddWithChildren(selected, gameObjects, seen);
                }

                if (gameObjects.Count == 0)
                {
                    throw new InvalidOperationException("当前没有选中场景对象。");
                }
            }
            else
            {
                foreach (var root in roots)
                {
                    if (root != null)
                    {
                        AddWithChildren(root, gameObjects, seen);
                    }
                }
            }

            gameObjects.Sort((left, right) => string.CompareOrdinal(PathOf(left), PathOf(right)));

            var warnings = new List<string>();
            var scripts = new Dictionary<string, SnapshotScript>(StringComparer.Ordinal);
            var objects = new List<SnapshotObject>(gameObjects.Count);
            var referenceCount = 0;
            foreach (var gameObject in gameObjects)
            {
                objects.Add(CaptureObject(gameObject, scene, scripts, warnings, ref referenceCount));
            }

            var snapshot = new SnapshotData
            {
                format = Format,
                version = FormatVersion,
                id = "capture",
                name = "capture",
                projectName = Path.GetFileName(ProjectRoot),
                projectPath = ProjectRoot,
                unityVersion = Application.unityVersion,
                scenePath = stage != null ? stage.assetPath : scene.path,
                sceneName = stage != null ? Path.GetFileNameWithoutExtension(stage.assetPath) : scene.name,
                selectionOnly = selectionOnly,
                prefabStage = stage != null,
                prefabAssetPath = stage != null ? stage.assetPath : null,
                objectCount = objects.Count,
                componentCount = objects.Sum(item => item.components == null ? 0 : item.components.Length),
                referenceCount = referenceCount,
                scriptCount = scripts.Count,
                objects = objects.ToArray(),
                scripts = scripts.Values.OrderBy(item => item.path, StringComparer.Ordinal).ToArray(),
                warnings = warnings.ToArray(),
            };
            return snapshot;
        }

        private static SnapshotObject CaptureObject(
            GameObject gameObject,
            Scene scene,
            Dictionary<string, SnapshotScript> scripts,
            List<string> warnings,
            ref int referenceCount)
        {
            var captured = new SnapshotObject
            {
                kind = PrefabStageUtility.GetCurrentPrefabStage() != null ? "prefabStage" : "scene",
                globalId = GlobalId(gameObject),
                path = PathOf(gameObject),
                scenePath = scene.path,
                name = gameObject.name,
                activeSelf = gameObject.activeSelf,
                tag = SafeTag(gameObject),
                layer = gameObject.layer,
                isStatic = gameObject.isStatic,
            };

            var components = new List<SnapshotComponent>();
            foreach (var component in gameObject.GetComponents<Component>())
            {
                if (component == null)
                {
                    AddWarning(warnings, captured.path + "：有缺失脚本组件，已跳过。");
                    continue;
                }

                var item = CaptureComponent(component, scripts, warnings, ref referenceCount);
                if (item != null)
                {
                    components.Add(item);
                }
            }

            captured.components = components.ToArray();
            return captured;
        }

        private static SnapshotComponent CaptureComponent(
            Component component,
            Dictionary<string, SnapshotScript> scripts,
            List<string> warnings,
            ref int referenceCount)
        {
            var serialized = new SerializedObject(component);
            serialized.Update();
            var scriptGuid = ScriptGuid(component);
            var type = component.GetType();
            var captured = new SnapshotComponent
            {
                type = type.Name,
                typeFullName = type.FullName,
                scriptGuid = scriptGuid,
                globalId = GlobalId(component),
                enabled = true,
            };

            var enabledProperty = serialized.FindProperty("m_Enabled");
            if (enabledProperty != null && enabledProperty.propertyType == SerializedPropertyType.Boolean)
            {
                captured.enabled = enabledProperty.boolValue;
            }

            if (!string.IsNullOrEmpty(scriptGuid) && !scripts.ContainsKey(scriptGuid))
            {
                var scriptPath = AssetDatabase.GUIDToAssetPath(scriptGuid);
                var monoScript = string.IsNullOrEmpty(scriptPath) ? null : AssetDatabase.LoadAssetAtPath<MonoScript>(scriptPath);
                scripts[scriptGuid] = new SnapshotScript
                {
                    guid = scriptGuid,
                    path = scriptPath,
                    className = monoScript != null && monoScript.GetClass() != null ? monoScript.GetClass().FullName : type.FullName,
                    assembly = type.Assembly != null ? type.Assembly.GetName().Name : null,
                };
            }

            var properties = new List<SnapshotProperty>();
            var count = 0;
            var iterator = serialized.GetIterator();
            var enterChildren = true;
            while (iterator.NextVisible(enterChildren))
            {
                enterChildren = false;
                if (ShouldSkip(iterator))
                {
                    continue;
                }

                CaptureProperty(iterator, properties, warnings, 0, ref count, ref referenceCount);
                if (count >= MaxPropertiesPerComponent)
                {
                    AddWarning(warnings, captured.type + "：属性超过 " + MaxPropertiesPerComponent + " 个，已截断。");
                    break;
                }
            }

            captured.properties = properties.ToArray();
            return captured;
        }

        private static void CaptureProperty(
            SerializedProperty property,
            List<SnapshotProperty> output,
            List<string> warnings,
            int depth,
            ref int count,
            ref int referenceCount)
        {
            if (count >= MaxPropertiesPerComponent || depth > 48)
            {
                return;
            }

            if (property.propertyType == SerializedPropertyType.ArraySize)
            {
                output.Add(new SnapshotProperty
                {
                    path = property.propertyPath,
                    name = "ArraySize",
                    type = "ArraySize",
                    value = property.arraySize.ToString(CultureInfo.InvariantCulture),
                    displayValue = "size = " + property.arraySize.ToString(CultureInfo.InvariantCulture),
                });
                count++;
                return;
            }

            if (property.isArray)
            {
                output.Add(new SnapshotProperty
                {
                    path = property.propertyPath,
                    name = "ArraySize",
                    type = "ArraySize",
                    value = property.arraySize.ToString(CultureInfo.InvariantCulture),
                    displayValue = "size = " + property.arraySize.ToString(CultureInfo.InvariantCulture),
                });
                count++;

                var length = Mathf.Min(property.arraySize, MaxArrayElements);
                if (property.arraySize > MaxArrayElements)
                {
                    AddWarning(warnings, property.propertyPath + "：数组超过 " + MaxArrayElements + " 项，已截断。");
                }

                for (var index = 0; index < length; index++)
                {
                    if (count >= MaxPropertiesPerComponent)
                    {
                        return;
                    }

                    CaptureProperty(property.GetArrayElementAtIndex(index), output, warnings, depth + 1, ref count, ref referenceCount);
                }

                return;
            }

            if (property.propertyType == SerializedPropertyType.Generic && property.hasVisibleChildren)
            {
                CaptureChildren(property, output, warnings, depth, ref count, ref referenceCount);
                return;
            }

            var leaf = CaptureLeaf(property, warnings, ref referenceCount);
            if (leaf != null)
            {
                output.Add(leaf);
                count++;
            }
        }

        private static void CaptureChildren(
            SerializedProperty parent,
            List<SnapshotProperty> output,
            List<string> warnings,
            int depth,
            ref int count,
            ref int referenceCount)
        {
            var end = parent.GetEndProperty();
            var child = parent.Copy();
            var enterChildren = true;
            while (child.NextVisible(enterChildren) && !SerializedProperty.EqualContents(child, end))
            {
                enterChildren = false;
                if (ShouldSkip(child))
                {
                    continue;
                }

                CaptureProperty(child, output, warnings, depth + 1, ref count, ref referenceCount);
                if (count >= MaxPropertiesPerComponent)
                {
                    return;
                }
            }
        }

        private static SnapshotProperty CaptureLeaf(SerializedProperty property, List<string> warnings, ref int referenceCount)
        {
            var item = new SnapshotProperty
            {
                path = property.propertyPath,
                name = property.name,
                type = property.propertyType.ToString(),
            };

            try
            {
                switch (property.propertyType)
                {
                    case SerializedPropertyType.Integer:
                        item.value = property.intValue.ToString(CultureInfo.InvariantCulture);
                        item.displayValue = item.value;
                        break;
                    case SerializedPropertyType.Boolean:
                        item.value = property.boolValue ? "1" : "0";
                        item.displayValue = property.boolValue ? "true" : "false";
                        break;
                    case SerializedPropertyType.Float:
                        item.value = F(property.floatValue);
                        item.displayValue = item.value;
                        break;
                    case SerializedPropertyType.String:
                        item.value = property.stringValue ?? string.Empty;
                        if (item.value.Length > MaxStringLength)
                        {
                            item.value = item.value.Substring(0, MaxStringLength);
                            AddWarning(warnings, property.propertyPath + "：字符串过长，已截断。");
                        }
                        item.displayValue = item.value.Length > 180 ? item.value.Substring(0, 180) + "…" : item.value;
                        break;
                    case SerializedPropertyType.Color:
                        var color = property.colorValue;
                        item.value = Join(color.r, color.g, color.b, color.a);
                        item.displayValue = "#" + ColorUtility.ToHtmlStringRGBA(color);
                        break;
                    case SerializedPropertyType.Vector2:
                        var vector2 = property.vector2Value;
                        item.value = Join(vector2.x, vector2.y);
                        item.displayValue = item.value;
                        break;
                    case SerializedPropertyType.Vector3:
                        var vector3 = property.vector3Value;
                        item.value = Join(vector3.x, vector3.y, vector3.z);
                        item.displayValue = item.value;
                        break;
                    case SerializedPropertyType.Vector4:
                        var vector4 = property.vector4Value;
                        item.value = Join(vector4.x, vector4.y, vector4.z, vector4.w);
                        item.displayValue = item.value;
                        break;
                    case SerializedPropertyType.Quaternion:
                        var quaternion = property.quaternionValue;
                        item.value = Join(quaternion.x, quaternion.y, quaternion.z, quaternion.w);
                        item.displayValue = item.value;
                        break;
                    case SerializedPropertyType.Rect:
                        var rect = property.rectValue;
                        item.value = Join(rect.x, rect.y, rect.width, rect.height);
                        item.displayValue = item.value;
                        break;
                    case SerializedPropertyType.Bounds:
                        var bounds = property.boundsValue;
                        item.value = Join(bounds.center.x, bounds.center.y, bounds.center.z, bounds.size.x, bounds.size.y, bounds.size.z);
                        item.displayValue = item.value;
                        break;
                    case SerializedPropertyType.Vector2Int:
                        var vector2Int = property.vector2IntValue;
                        item.value = vector2Int.x.ToString(CultureInfo.InvariantCulture) + "," + vector2Int.y.ToString(CultureInfo.InvariantCulture);
                        item.displayValue = item.value;
                        break;
                    case SerializedPropertyType.Vector3Int:
                        var vector3Int = property.vector3IntValue;
                        item.value = vector3Int.x.ToString(CultureInfo.InvariantCulture) + "," + vector3Int.y.ToString(CultureInfo.InvariantCulture) + "," + vector3Int.z.ToString(CultureInfo.InvariantCulture);
                        item.displayValue = item.value;
                        break;
                    case SerializedPropertyType.RectInt:
                        var rectInt = property.rectIntValue;
                        item.value = rectInt.x + "," + rectInt.y + "," + rectInt.width + "," + rectInt.height;
                        item.displayValue = item.value;
                        break;
                    case SerializedPropertyType.BoundsInt:
                        var boundsInt = property.boundsIntValue;
                        item.value = Join(boundsInt.position.x, boundsInt.position.y, boundsInt.position.z, boundsInt.size.x, boundsInt.size.y, boundsInt.size.z);
                        item.displayValue = item.value;
                        break;
                    case SerializedPropertyType.Enum:
                        var enumIndex = property.enumValueIndex;
                        item.value = enumIndex.ToString(CultureInfo.InvariantCulture);
                        item.enumName = property.enumNames != null && enumIndex >= 0 && enumIndex < property.enumNames.Length
                            ? property.enumNames[enumIndex]
                            : null;
                        item.displayValue = property.enumDisplayNames != null && enumIndex >= 0 && enumIndex < property.enumDisplayNames.Length
                            ? property.enumDisplayNames[enumIndex]
                            : item.enumName;
                        break;
                    case SerializedPropertyType.LayerMask:
                        item.value = property.intValue.ToString(CultureInfo.InvariantCulture);
                        item.displayValue = "layer " + property.intValue.ToString(CultureInfo.InvariantCulture);
                        break;
                    case SerializedPropertyType.Character:
                        item.value = property.intValue.ToString(CultureInfo.InvariantCulture);
                        item.displayValue = ((char)property.intValue).ToString();
                        break;
                    case SerializedPropertyType.Hash128:
                        item.value = property.hash128Value.ToString();
                        item.displayValue = item.value;
                        break;
                    case SerializedPropertyType.ObjectReference:
                        CaptureReference(property, item, ref referenceCount);
                        break;
                    case SerializedPropertyType.AnimationCurve:
                        item.displayValue = "AnimationCurve（未恢复）";
                        AddWarning(warnings, property.propertyPath + "：AnimationCurve 暂不恢复。");
                        break;
                    case SerializedPropertyType.Gradient:
                        item.displayValue = "Gradient（未恢复）";
                        AddWarning(warnings, property.propertyPath + "：Gradient 暂不恢复。");
                        break;
                    case SerializedPropertyType.ManagedReference:
                        item.value = property.managedReferenceFullTypename;
                        item.displayValue = "SerializeReference " + property.managedReferenceFullTypename + "（未恢复）";
                        AddWarning(warnings, property.propertyPath + "：SerializeReference 暂不恢复。");
                        break;
                    default:
                        item.displayValue = property.propertyType + "（未恢复）";
                        AddWarning(warnings, property.propertyPath + "：" + property.propertyType + " 暂不恢复。");
                        break;
                }
            }
            catch (Exception exception)
            {
                AddWarning(warnings, property.propertyPath + "：读取失败（" + exception.Message + "）。");
                return null;
            }

            return item;
        }

        private static void CaptureReference(SerializedProperty property, SnapshotProperty item, ref int referenceCount)
        {
            var target = property.objectReferenceValue;
            if (target == null)
            {
                item.value = "null";
                item.displayValue = "None";
                return;
            }

            item.value = "ref";
            item.refGlobalId = GlobalId(target);
            item.refAssetPath = AssetDatabase.GetAssetPath(target);
            item.refType = target.GetType().FullName;
            item.refName = target.name;

            var targetComponent = target as Component;
            if (targetComponent != null && targetComponent.gameObject != null)
            {
                item.refScenePath = targetComponent.gameObject.scene.path;
                item.refObjectPath = PathOf(targetComponent.gameObject);
            }
            else
            {
                var targetGameObject = target as GameObject;
                if (targetGameObject != null)
                {
                    item.refScenePath = targetGameObject.scene.path;
                    item.refObjectPath = PathOf(targetGameObject);
                }
            }

            item.displayValue = target.name + " (" + target.GetType().Name + ")";
            if (!string.IsNullOrEmpty(item.refAssetPath))
            {
                item.displayValue = item.refAssetPath + " · " + item.displayValue;
            }

            referenceCount++;
        }

        private static void ApplyComponent(
            Component component,
            SnapshotComponent captured,
            ApplyReport report,
            List<string> warnings)
        {
            var serialized = new SerializedObject(component);
            serialized.Update();

            var enabledProperty = serialized.FindProperty("m_Enabled");
            if (enabledProperty != null && enabledProperty.propertyType == SerializedPropertyType.Boolean)
            {
                enabledProperty.boolValue = captured.enabled;
            }

            var properties = captured.properties ?? new SnapshotProperty[0];
            foreach (var item in properties.Where(property => property.type == "ArraySize"))
            {
                ApplyProperty(serialized, item, report, warnings, true);
            }

            if (properties.Any(property => property.type == "ArraySize"))
            {
                serialized.ApplyModifiedPropertiesWithoutUndo();
                serialized.Update();
            }

            foreach (var item in properties.Where(property => property.type != "ArraySize"))
            {
                ApplyProperty(serialized, item, report, warnings, false);
            }

            serialized.ApplyModifiedPropertiesWithoutUndo();
        }

        private static void ApplyProperty(
            SerializedObject serialized,
            SnapshotProperty captured,
            ApplyReport report,
            List<string> warnings,
            bool arraySizePass)
        {
            var property = serialized.FindProperty(captured.path);
            if (property == null)
            {
                property = FindFallbackProperty(serialized, captured);
            }

            if (property == null)
            {
                report.missingProperties++;
                AddWarning(warnings, "找不到属性：" + captured.path);
                return;
            }

            if (captured.type == "ArraySize")
            {
                try
                {
                    var size = ParseInt(captured.value, property.arraySize);
                    property.arraySize = Mathf.Clamp(size, 0, 4096);
                    report.appliedProperties++;
                }
                catch (Exception exception)
                {
                    AddWarning(warnings, "数组长度写入失败：" + captured.path + "（" + exception.Message + "）");
                }

                return;
            }

            if (!arraySizePass && property.propertyType.ToString() != captured.type)
            {
                AddWarning(warnings, "属性类型已变化：" + captured.path + "（快照 " + captured.type + "，当前 " + property.propertyType + "）");
            }

            try
            {
                if (SetPropertyValue(property, captured, report, warnings))
                {
                    report.appliedProperties++;
                }
            }
            catch (Exception exception)
            {
                AddWarning(warnings, "写入失败：" + captured.path + "（" + exception.Message + "）");
            }
        }

        private static SerializedProperty FindFallbackProperty(SerializedObject serialized, SnapshotProperty captured)
        {
            if (string.IsNullOrEmpty(captured.name) || captured.path != null && captured.path.Contains(".Array."))
            {
                return null;
            }

            var iterator = serialized.GetIterator();
            var enterChildren = true;
            while (iterator.NextVisible(enterChildren))
            {
                enterChildren = false;
                if (iterator.name == captured.name && iterator.propertyType.ToString() == captured.type)
                {
                    return iterator.Copy();
                }
            }

            return null;
        }

        private static bool SetPropertyValue(
            SerializedProperty property,
            SnapshotProperty captured,
            ApplyReport report,
            List<string> warnings)
        {
            switch (property.propertyType)
            {
                case SerializedPropertyType.Integer:
                case SerializedPropertyType.Character:
                    property.intValue = ParseInt(captured.value, property.intValue);
                    return true;
                case SerializedPropertyType.Boolean:
                    property.boolValue = captured.value == "1" || string.Equals(captured.value, "true", StringComparison.OrdinalIgnoreCase);
                    return true;
                case SerializedPropertyType.Float:
                    property.floatValue = ParseFloat(captured.value, property.floatValue);
                    return true;
                case SerializedPropertyType.String:
                    property.stringValue = captured.value ?? string.Empty;
                    return true;
                case SerializedPropertyType.Color:
                    var color = SplitFloats(captured.value, 4);
                    property.colorValue = new Color(color[0], color[1], color[2], color[3]);
                    return true;
                case SerializedPropertyType.Vector2:
                    var vector2 = SplitFloats(captured.value, 2);
                    property.vector2Value = new Vector2(vector2[0], vector2[1]);
                    return true;
                case SerializedPropertyType.Vector3:
                    var vector3 = SplitFloats(captured.value, 3);
                    property.vector3Value = new Vector3(vector3[0], vector3[1], vector3[2]);
                    return true;
                case SerializedPropertyType.Vector4:
                    var vector4 = SplitFloats(captured.value, 4);
                    property.vector4Value = new Vector4(vector4[0], vector4[1], vector4[2], vector4[3]);
                    return true;
                case SerializedPropertyType.Quaternion:
                    var quaternion = SplitFloats(captured.value, 4);
                    property.quaternionValue = new Quaternion(quaternion[0], quaternion[1], quaternion[2], quaternion[3]);
                    return true;
                case SerializedPropertyType.Rect:
                    var rect = SplitFloats(captured.value, 4);
                    property.rectValue = new Rect(rect[0], rect[1], rect[2], rect[3]);
                    return true;
                case SerializedPropertyType.Bounds:
                    var bounds = SplitFloats(captured.value, 6);
                    property.boundsValue = new Bounds(
                        new Vector3(bounds[0], bounds[1], bounds[2]),
                        new Vector3(bounds[3], bounds[4], bounds[5]));
                    return true;
                case SerializedPropertyType.Vector2Int:
                    var vector2Int = SplitInts(captured.value, 2);
                    property.vector2IntValue = new Vector2Int(vector2Int[0], vector2Int[1]);
                    return true;
                case SerializedPropertyType.Vector3Int:
                    var vector3Int = SplitInts(captured.value, 3);
                    property.vector3IntValue = new Vector3Int(vector3Int[0], vector3Int[1], vector3Int[2]);
                    return true;
                case SerializedPropertyType.RectInt:
                    var rectInt = SplitInts(captured.value, 4);
                    property.rectIntValue = new RectInt(rectInt[0], rectInt[1], rectInt[2], rectInt[3]);
                    return true;
                case SerializedPropertyType.BoundsInt:
                    var boundsInt = SplitInts(captured.value, 6);
                    property.boundsIntValue = new BoundsInt(
                        new Vector3Int(boundsInt[0], boundsInt[1], boundsInt[2]),
                        new Vector3Int(boundsInt[3], boundsInt[4], boundsInt[5]));
                    return true;
                case SerializedPropertyType.Enum:
                    var enumIndex = property.enumValueIndex;
                    if (!string.IsNullOrEmpty(captured.enumName) && property.enumNames != null)
                    {
                        var found = Array.IndexOf(property.enumNames, captured.enumName);
                        if (found >= 0)
                        {
                            enumIndex = found;
                        }
                        else
                        {
                            enumIndex = ParseInt(captured.value, enumIndex);
                        }
                    }
                    else
                    {
                        enumIndex = ParseInt(captured.value, enumIndex);
                    }

                    property.enumValueIndex = enumIndex;
                    return true;
                case SerializedPropertyType.LayerMask:
                    property.intValue = ParseInt(captured.value, property.intValue);
                    return true;
                case SerializedPropertyType.Hash128:
                    property.hash128Value = Hash128.Parse(captured.value ?? string.Empty);
                    return true;
                case SerializedPropertyType.ObjectReference:
                    var reference = ResolveReference(captured, report, warnings);
                    property.objectReferenceValue = reference;
                    if (reference == null && captured.value != "null")
                    {
                        report.unresolvedReferences++;
                        AddWarning(warnings, "未解析引用：" + captured.path + " → " + (captured.displayValue ?? captured.refGlobalId));
                    }

                    return true;
                default:
                    AddWarning(warnings, "暂不支持恢复：" + captured.path + "（" + property.propertyType + "）");
                    return false;
            }
        }

        private static Object ResolveReference(SnapshotProperty captured, ApplyReport report, List<string> warnings)
        {
            if (captured == null || captured.value == "null")
            {
                return null;
            }

            if (!string.IsNullOrEmpty(captured.refGlobalId) && GlobalObjectId.TryParse(captured.refGlobalId, out var globalId))
            {
                var resolved = GlobalObjectId.GlobalObjectIdentifierToObjectSlow(globalId);
                if (resolved != null)
                {
                    return resolved;
                }
            }

            if (!string.IsNullOrEmpty(captured.refAssetPath))
            {
                var main = AssetDatabase.LoadAssetAtPath<Object>(captured.refAssetPath);
                if (main != null && (string.IsNullOrEmpty(captured.refType) || main.GetType().FullName == captured.refType))
                {
                    return main;
                }

                foreach (var candidate in AssetDatabase.LoadAllAssetsAtPath(captured.refAssetPath))
                {
                    if (candidate == null)
                    {
                        continue;
                    }

                    if ((string.IsNullOrEmpty(captured.refType) || candidate.GetType().FullName == captured.refType)
                        && (string.IsNullOrEmpty(captured.refName) || candidate.name == captured.refName))
                    {
                        return candidate;
                    }
                }

                if (main != null)
                {
                    return main;
                }
            }

            if (!string.IsNullOrEmpty(captured.refObjectPath))
            {
                var gameObject = FindObjectByPath(captured.refScenePath, captured.refObjectPath);
                if (gameObject != null)
                {
                    if (captured.refType == "UnityEngine.GameObject")
                    {
                        return gameObject;
                    }

                    foreach (var candidate in gameObject.GetComponents<Component>())
                    {
                        if (candidate != null && (string.IsNullOrEmpty(captured.refType) || candidate.GetType().FullName == captured.refType))
                        {
                            return candidate;
                        }
                    }
                }
            }

            AddWarning(warnings, "引用目标已不存在：" + (captured.displayValue ?? captured.refGlobalId));
            return null;
        }

        private static void SetGameObject(GameObject gameObject, SnapshotObject captured, List<string> warnings)
        {
            try
            {
                gameObject.SetActive(captured.activeSelf);
            }
            catch (Exception exception)
            {
                AddWarning(warnings, "设置激活状态失败：" + captured.path + "（" + exception.Message + "）");
            }

            try
            {
                if (!string.IsNullOrEmpty(captured.tag))
                {
                    gameObject.tag = captured.tag;
                }
            }
            catch (Exception exception)
            {
                AddWarning(warnings, "设置 Tag 失败：" + captured.path + "（" + exception.Message + "）");
            }

            if (captured.layer >= 0 && captured.layer <= 31)
            {
                gameObject.layer = captured.layer;
            }

            gameObject.isStatic = captured.isStatic;
        }

        private static GameObject FindGameObject(SnapshotObject captured, Scene scene, GameObject[] roots)
        {
            if (!string.IsNullOrEmpty(captured.globalId) && GlobalObjectId.TryParse(captured.globalId, out var globalId))
            {
                var resolved = GlobalObjectId.GlobalObjectIdentifierToObjectSlow(globalId);
                var gameObject = resolved as GameObject;
                if (gameObject != null)
                {
                    return gameObject;
                }

                var component = resolved as Component;
                if (component != null)
                {
                    return component.gameObject;
                }
            }

            if (string.IsNullOrEmpty(captured.path))
            {
                return null;
            }

            foreach (var root in roots)
            {
                if (root == null)
                {
                    continue;
                }

                foreach (var transform in root.GetComponentsInChildren<Transform>(true))
                {
                    if (PathOf(transform.gameObject) == captured.path)
                    {
                        return transform.gameObject;
                    }
                }
            }

            foreach (var root in scene.GetRootGameObjects())
            {
                foreach (var transform in root.GetComponentsInChildren<Transform>(true))
                {
                    if (PathOf(transform.gameObject) == captured.path)
                    {
                        return transform.gameObject;
                    }
                }
            }

            return null;
        }

        private static GameObject FindObjectByPath(string scenePath, string objectPath)
        {
            var stage = PrefabStageUtility.GetCurrentPrefabStage();
            var scene = stage != null ? stage.scene : SceneManager.GetActiveScene();
            if (!string.IsNullOrEmpty(scenePath) && !string.IsNullOrEmpty(scene.path) && scenePath != scene.path && scenePath != stage?.assetPath)
            {
                return null;
            }

            var roots = stage != null
                ? new[] { stage.prefabContentsRoot }
                : scene.GetRootGameObjects();
            foreach (var root in roots)
            {
                if (root == null)
                {
                    continue;
                }

                foreach (var transform in root.GetComponentsInChildren<Transform>(true))
                {
                    if (PathOf(transform.gameObject) == objectPath)
                    {
                        return transform.gameObject;
                    }
                }
            }

            return null;
        }

        private static Component FindComponent(GameObject gameObject, SnapshotComponent captured)
        {
            var components = gameObject.GetComponents<Component>();
            if (!string.IsNullOrEmpty(captured.scriptGuid))
            {
                foreach (var component in components)
                {
                    if (component != null && ScriptGuid(component) == captured.scriptGuid)
                    {
                        return component;
                    }
                }
            }

            foreach (var component in components)
            {
                if (component != null && component.GetType().FullName == captured.typeFullName)
                {
                    return component;
                }
            }

            foreach (var component in components)
            {
                if (component != null && component.GetType().Name == captured.type)
                {
                    return component;
                }
            }

            return null;
        }

        private static string ScriptGuid(Component component)
        {
            var behaviour = component as MonoBehaviour;
            if (behaviour == null)
            {
                return null;
            }

            var script = MonoScript.FromMonoBehaviour(behaviour);
            if (script == null)
            {
                return null;
            }

            var path = AssetDatabase.GetAssetPath(script);
            return string.IsNullOrEmpty(path) ? null : AssetDatabase.AssetPathToGUID(path);
        }

        private static string GlobalId(Object target)
        {
            if (target == null)
            {
                return null;
            }

            try
            {
                return GlobalObjectId.GetGlobalObjectIdSlow(target).ToString();
            }
            catch
            {
                return null;
            }
        }

        private static string PathOf(GameObject gameObject)
        {
            var names = new List<string>();
            var transform = gameObject.transform;
            while (transform != null)
            {
                names.Add(transform.name);
                transform = transform.parent;
            }

            names.Reverse();
            return string.Join("/", names);
        }

        private static string SafeTag(GameObject gameObject)
        {
            try
            {
                return gameObject.tag;
            }
            catch
            {
                return "Untagged";
            }
        }

        private static bool ShouldSkip(SerializedProperty property)
        {
            if (SkippedPropertyPaths.Contains(property.propertyPath))
            {
                return true;
            }

            return property.propertyPath.EndsWith(".Array.size", StringComparison.Ordinal);
        }

        private static void AddWithChildren(GameObject gameObject, List<GameObject> output, HashSet<int> seen)
        {
            if (gameObject == null)
            {
                return;
            }

            foreach (var transform in gameObject.GetComponentsInChildren<Transform>(true))
            {
                if (transform == null || !seen.Add(transform.gameObject.GetInstanceID()))
                {
                    continue;
                }

                output.Add(transform.gameObject);
            }
        }

        private static SnapshotData Clone(SnapshotData snapshot)
        {
            return JsonUtility.FromJson<SnapshotData>(JsonUtility.ToJson(snapshot));
        }

        private static SnapshotMeta MetaOf(SnapshotData snapshot, string path, bool isCurrent)
        {
            return new SnapshotMeta
            {
                id = snapshot.id,
                name = snapshot.name,
                note = snapshot.note,
                createdAt = snapshot.createdAt,
                updatedAt = snapshot.updatedAt,
                sceneName = snapshot.sceneName,
                scenePath = snapshot.scenePath,
                projectName = snapshot.projectName,
                objectCount = snapshot.objectCount,
                componentCount = snapshot.componentCount,
                referenceCount = snapshot.referenceCount,
                scriptCount = snapshot.scriptCount,
                selectionOnly = snapshot.selectionOnly,
                prefabStage = snapshot.prefabStage,
                isCurrent = isCurrent,
                sizeBytes = File.Exists(path) ? new FileInfo(path).Length : 0,
            };
        }

        private static SnapshotMeta TryReadMeta(string id, bool isCurrent)
        {
            try
            {
                var path = ResolvePath(id);
                if (!File.Exists(path))
                {
                    return null;
                }

                return MetaOf(ReadFile(path), path, isCurrent);
            }
            catch
            {
                return null;
            }
        }

        private static SnapshotData ReadFile(string path)
        {
            var json = File.ReadAllText(path, Encoding.UTF8);
            var snapshot = JsonUtility.FromJson<SnapshotData>(json);
            if (snapshot == null || snapshot.format != Format)
            {
                throw new InvalidOperationException("不是有效的 DSH 快照文件：" + path);
            }

            snapshot.objects = snapshot.objects ?? new SnapshotObject[0];
            snapshot.scripts = snapshot.scripts ?? new SnapshotScript[0];
            snapshot.warnings = snapshot.warnings ?? new string[0];
            snapshot.objectCount = snapshot.objects.Length;
            snapshot.componentCount = snapshot.objects.Sum(item => item.components == null ? 0 : item.components.Length);
            snapshot.scriptCount = snapshot.scripts.Length;
            return snapshot;
        }

        private static void WriteSnapshot(string path, SnapshotData snapshot)
        {
            EnsureDirectories();
            snapshot.format = Format;
            snapshot.version = FormatVersion;
            snapshot.objects = snapshot.objects ?? new SnapshotObject[0];
            snapshot.scripts = snapshot.scripts ?? new SnapshotScript[0];
            snapshot.warnings = snapshot.warnings ?? new string[0];
            snapshot.objectCount = snapshot.objects.Length;
            snapshot.componentCount = snapshot.objects.Sum(item => item.components == null ? 0 : item.components.Length);
            snapshot.scriptCount = snapshot.scripts.Length;
            snapshot.referenceCount = snapshot.objects.Sum(item => item.components == null
                ? 0
                : item.components.Sum(component => component.properties == null
                    ? 0
                    : component.properties.Count(property => property.type == "ObjectReference" && property.value == "ref")));

            var json = JsonUtility.ToJson(snapshot, true);
            var directory = Path.GetDirectoryName(path);
            if (!string.IsNullOrEmpty(directory))
            {
                Directory.CreateDirectory(directory);
            }

            var temporary = path + ".tmp";
            File.WriteAllText(temporary, json, Utf8NoBom);
            if (File.Exists(path))
            {
                try
                {
                    File.Replace(temporary, path, null);
                }
                catch
                {
                    File.Copy(temporary, path, true);
                    File.Delete(temporary);
                }
            }
            else
            {
                File.Move(temporary, path);
            }
        }

        private static string ResolvePath(string id)
        {
            if (string.IsNullOrWhiteSpace(id))
            {
                throw new InvalidOperationException("快照 id 不能为空。");
            }

            if (id == "current")
            {
                return CurrentPath;
            }

            if (id != Path.GetFileName(id) || id.Contains("..") || id.IndexOfAny(Path.GetInvalidFileNameChars()) >= 0)
            {
                throw new InvalidOperationException("无效的快照 id：" + id);
            }

            return Path.Combine(ArchiveDir, id + ".json");
        }

        private static void RequireEditMode()
        {
            if (EditorApplication.isPlayingOrWillChangePlaymode)
            {
                throw new InvalidOperationException("请先退出播放模式，再保存或应用快照。");
            }

            if (EditorApplication.isCompiling)
            {
                throw new InvalidOperationException("Unity 正在编译脚本，请等待编译完成后再操作。");
            }
        }

        private static void EnsureDirectories()
        {
            Directory.CreateDirectory(RootDir);
            Directory.CreateDirectory(ArchiveDir);
            Directory.CreateDirectory(BackupDir);
            Directory.CreateDirectory(TrashDir);
        }

        private static string NewId()
        {
            return DateTime.Now.ToString("yyyyMMdd-HHmmss", CultureInfo.InvariantCulture)
                + "-" + Guid.NewGuid().ToString("N").Substring(0, 4);
        }

        private static string DefaultName(string sceneName)
        {
            return (string.IsNullOrEmpty(sceneName) ? "Scene" : sceneName) + " " + DateTime.Now.ToString("MM-dd HH:mm", CultureInfo.InvariantCulture);
        }

        private static string Now()
        {
            return DateTimeOffset.Now.ToString("o", CultureInfo.InvariantCulture);
        }

        private static string F(float value)
        {
            return value.ToString("R", CultureInfo.InvariantCulture);
        }

        private static string Join(params float[] values)
        {
            return string.Join(",", values.Select(F).ToArray());
        }

        private static string Join(params int[] values)
        {
            return string.Join(",", values.Select(value => value.ToString(CultureInfo.InvariantCulture)).ToArray());
        }

        private static float[] SplitFloats(string value, int expected)
        {
            if (string.IsNullOrEmpty(value))
            {
                return new float[expected];
            }

            var parts = value.Split(',');
            var result = new float[expected];
            for (var index = 0; index < expected; index++)
            {
                result[index] = index < parts.Length && float.TryParse(parts[index], NumberStyles.Float, CultureInfo.InvariantCulture, out var parsed)
                    ? parsed
                    : 0f;
            }

            return result;
        }

        private static int[] SplitInts(string value, int expected)
        {
            if (string.IsNullOrEmpty(value))
            {
                return new int[expected];
            }

            var parts = value.Split(',');
            var result = new int[expected];
            for (var index = 0; index < expected; index++)
            {
                result[index] = index < parts.Length && int.TryParse(parts[index], NumberStyles.Integer, CultureInfo.InvariantCulture, out var parsed)
                    ? parsed
                    : 0;
            }

            return result;
        }

        private static int ParseInt(string value, int fallback)
        {
            return int.TryParse(value, NumberStyles.Integer, CultureInfo.InvariantCulture, out var parsed) ? parsed : fallback;
        }

        private static float ParseFloat(string value, float fallback)
        {
            return float.TryParse(value, NumberStyles.Float, CultureInfo.InvariantCulture, out var parsed) ? parsed : fallback;
        }

        private static double ParseDouble(string value, double fallback)
        {
            return double.TryParse(value, NumberStyles.Float, CultureInfo.InvariantCulture, out var parsed) ? parsed : fallback;
        }

        private static void AddWarning(List<string> warnings, string message)
        {
            if (warnings.Count < MaxWarnings)
            {
                warnings.Add(message);
            }
        }
    }
}
