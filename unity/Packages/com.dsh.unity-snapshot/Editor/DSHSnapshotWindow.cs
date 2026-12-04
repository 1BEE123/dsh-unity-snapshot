using System;
using System.IO;
using UnityEditor;
using UnityEngine;

namespace DSH.UnitySnapshot
{
    /// <summary>Small Unity-side control panel for the same bridge used by DSH.</summary>
    public class DSHSnapshotWindow : EditorWindow
    {
        private string lastMessage = "先在场景中调好参数，然后保存当前参数或创建存档。";
        private bool lastMessageIsError;
        private Vector2 scroll;

        /// <summary>Open the Unity-side snapshot window.</summary>
        [MenuItem("Tools/DSH 快照/打开面板", false, 1000)]
        public static void Open()
        {
            var window = GetWindow<DSHSnapshotWindow>("DSH 快照");
            window.minSize = new Vector2(430, 330);
            window.Show();
        }

        private void OnGUI()
        {
            scroll = EditorGUILayout.BeginScrollView(scroll);
            EditorGUILayout.Space(6);
            EditorGUILayout.LabelField("DSH Unity Snapshot", EditorStyles.boldLabel);
            EditorGUILayout.LabelField("保存场景参数、对象引用和脚本 GUID，改代码后可从 DSH 面板一键恢复。", EditorStyles.wordWrappedLabel);
            EditorGUILayout.Space(8);

            var running = DSHBridge.IsRunning;
            EditorGUILayout.HelpBox(
                running
                    ? "桥接运行中：http://127.0.0.1:" + DSHBridge.Port + "/"
                    : "桥接未运行。可尝试换一个端口后重启。",
                running ? MessageType.Info : MessageType.Warning);

            EditorGUILayout.BeginHorizontal();
            if (GUILayout.Button("保存当前参数", GUILayout.Height(28)))
            {
                SaveCurrent();
            }

            if (GUILayout.Button("存档当前参数", GUILayout.Height(28)))
            {
                ArchiveCurrent();
            }

            EditorGUILayout.EndHorizontal();

            EditorGUILayout.BeginHorizontal();
            if (GUILayout.Button("打开快照文件夹"))
            {
                Directory.CreateDirectory(DSHSnapshotStore.RootDir);
                EditorUtility.RevealInFinder(DSHSnapshotStore.RootDir);
            }

            if (GUILayout.Button("重启桥接"))
            {
                DSHBridge.Restart();
                SetMessage(DSHBridge.IsRunning ? "桥接已重启。" : "桥接启动失败，请检查端口或控制台日志。", !DSHBridge.IsRunning);
            }

            if (GUILayout.Button("复制桥接地址"))
            {
                EditorGUIUtility.systemCopyBuffer = "http://127.0.0.1:" + DSHBridge.Port;
                SetMessage("桥接地址已复制。", false);
            }

            EditorGUILayout.EndHorizontal();

            EditorGUILayout.Space(8);
            EditorGUILayout.LabelField("桥接端口", EditorStyles.boldLabel);
            EditorGUILayout.BeginHorizontal();
            var port = EditorGUILayout.IntField(DSHBridge.Port, GUILayout.Width(90));
            if (port != DSHBridge.Port && port >= 1024 && port <= 65535)
            {
                DSHBridge.Port = port;
            }

            if (GUILayout.Button("应用并重启", GUILayout.Width(100)))
            {
                DSHBridge.Restart();
                SetMessage(DSHBridge.IsRunning ? "端口已应用，桥接已重启。" : "桥接启动失败，请换一个端口。", !DSHBridge.IsRunning);
            }

            EditorGUILayout.EndHorizontal();

            EditorGUILayout.Space(8);
            EditorGUILayout.HelpBox(
                "应用快照前会自动把当前状态写入 DSH_Snapshots/backups。\n"
                + "只恢复仍存在的对象和组件；被删除的对象不会重建，缺失引用会在应用报告中列出。",
                MessageType.None);

            EditorGUILayout.Space(8);
            if (lastMessageIsError)
            {
                EditorGUILayout.HelpBox(lastMessage, MessageType.Error);
            }
            else
            {
                EditorGUILayout.HelpBox(lastMessage, MessageType.None);
            }

            if (GUILayout.Button("在 DSH 中打开", GUILayout.Height(24)))
            {
                SetMessage("在 DeepSeek Harness 侧边栏点击「Unity 快照」即可打开可视化面板。", false);
            }

            EditorGUILayout.EndScrollView();
        }

        private void SaveCurrent()
        {
            try
            {
                var snapshot = DSHSnapshotStore.SaveCurrent(new SaveRequest { archive = false });
                SetMessage("已保存当前参数：" + snapshot.objectCount + " 个对象，" + snapshot.referenceCount + " 个引用。", false);
            }
            catch (Exception exception)
            {
                SetMessage(exception.Message, true);
            }
        }

        private void ArchiveCurrent()
        {
            try
            {
                var snapshot = DSHSnapshotStore.CreateArchive(new SaveRequest
                {
                    name = (string.IsNullOrEmpty(UnityEngine.SceneManagement.SceneManager.GetActiveScene().name)
                        ? "Scene"
                        : UnityEngine.SceneManagement.SceneManager.GetActiveScene().name)
                        + " " + DateTime.Now.ToString("MM-dd HH:mm"),
                    note = "Unity 面板创建",
                });
                SetMessage("已创建存档「" + snapshot.name + "」：" + snapshot.objectCount + " 个对象。", false);
            }
            catch (Exception exception)
            {
                SetMessage(exception.Message, true);
            }
        }

        private void SetMessage(string message, bool isError)
        {
            lastMessage = message;
            lastMessageIsError = isError;
            Repaint();
        }
    }
}
