using System;

namespace DSH.UnitySnapshot
{
    /// <summary>One captured Unity object graph and the code/reference identity needed to restore it.</summary>
    [Serializable]
    public class SnapshotData
    {
        public string format = "dsh.unity-snapshot";
        public int version = 1;
        public string id;
        public string name;
        public string note;
        public string createdAt;
        public string updatedAt;
        public string projectName;
        public string projectPath;
        public string unityVersion;
        public string scenePath;
        public string sceneName;
        public bool selectionOnly;
        public bool prefabStage;
        public string prefabAssetPath;
        public int objectCount;
        public int componentCount;
        public int referenceCount;
        public int scriptCount;
        public SnapshotObject[] objects = new SnapshotObject[0];
        public SnapshotScript[] scripts = new SnapshotScript[0];
        public string[] warnings = new string[0];
    }

    /// <summary>One scene GameObject and its serializable components.</summary>
    [Serializable]
    public class SnapshotObject
    {
        public string kind = "scene";
        public string globalId;
        public string path;
        public string scenePath;
        public string name;
        public bool activeSelf;
        public string tag;
        public int layer;
        public bool isStatic;
        public SnapshotComponent[] components = new SnapshotComponent[0];
    }

    /// <summary>One component on a GameObject, identified by type and script GUID.</summary>
    [Serializable]
    public class SnapshotComponent
    {
        public string type;
        public string typeFullName;
        public string scriptGuid;
        public string globalId;
        public bool enabled;
        public SnapshotProperty[] properties = new SnapshotProperty[0];
    }

    /// <summary>One serialized property value or object reference.</summary>
    [Serializable]
    public class SnapshotProperty
    {
        public string path;
        public string name;
        public string type;
        public string value;
        public string displayValue;
        public string enumName;
        public string refGlobalId;
        public string refAssetPath;
        public string refScenePath;
        public string refObjectPath;
        public string refType;
        public string refName;
    }

    /// <summary>A script asset referenced by one or more captured components.</summary>
    [Serializable]
    public class SnapshotScript
    {
        public string guid;
        public string path;
        public string className;
        public string assembly;
    }

    /// <summary>Compact archive metadata returned by the list endpoint.</summary>
    [Serializable]
    public class SnapshotMeta
    {
        public string id;
        public string name;
        public string note;
        public string createdAt;
        public string updatedAt;
        public string sceneName;
        public string scenePath;
        public string projectName;
        public int objectCount;
        public int componentCount;
        public int referenceCount;
        public int scriptCount;
        public bool selectionOnly;
        public bool prefabStage;
        public bool isCurrent;
        public long sizeBytes;
    }

    /// <summary>Request body for saving or archiving the current scene.</summary>
    [Serializable]
    public class SaveRequest
    {
        public string name;
        public string note;
        public bool selectionOnly;
        public bool archive;
    }

    /// <summary>Request body for updating an existing archive.</summary>
    [Serializable]
    public class UpdateRequest
    {
        public string name;
        public string note;
        public bool selectionOnly;
    }

    /// <summary>Request body for applying a snapshot.</summary>
    [Serializable]
    public class ApplyRequest
    {
        public bool saveScene = true;
    }

    /// <summary>Serializable scene identity for the status endpoint.</summary>
    [Serializable]
    public class SceneInfo
    {
        public string path;
        public string name;
        public string prefabAssetPath;
        public bool isDirty;
        public bool isPrefabStage;
    }

    /// <summary>Response for the bridge status endpoint.</summary>
    [Serializable]
    public class StatusResponse
    {
        public bool ok;
        public string error;
        public bool connected;
        public string bridgeVersion;
        public string projectName;
        public string projectPath;
        public string unityVersion;
        public SceneInfo scene;
        public SnapshotMeta current;
        public int snapshotCount;
        public string snapshotsDir;
    }

    /// <summary>Response for the archive list endpoint.</summary>
    [Serializable]
    public class SnapshotListResponse
    {
        public bool ok;
        public string error;
        public SnapshotMeta current;
        public SnapshotMeta[] snapshots = new SnapshotMeta[0];
    }

    /// <summary>Response carrying one snapshot.</summary>
    [Serializable]
    public class SnapshotResponse
    {
        public bool ok;
        public string error;
        public SnapshotData snapshot;
    }

    /// <summary>Aggregate result of one apply operation.</summary>
    [Serializable]
    public class ApplyReport
    {
        public int appliedObjects;
        public int appliedComponents;
        public int appliedProperties;
        public int missingObjects;
        public int missingComponents;
        public int missingProperties;
        public int unresolvedReferences;
        public bool savedScene;
        public string[] warnings = new string[0];
    }

    /// <summary>Response carrying an apply report.</summary>
    [Serializable]
    public class ApplyResponse
    {
        public bool ok;
        public string error;
        public SnapshotMeta snapshot;
        public ApplyReport report;
    }

    /// <summary>Generic success response for deletion.</summary>
    [Serializable]
    public class SimpleResponse
    {
        public bool ok;
        public string error;
        public string message;
    }

    /// <summary>Error envelope returned by the bridge.</summary>
    [Serializable]
    public class ErrorResponse
    {
        public bool ok;
        public string error;
    }
}
