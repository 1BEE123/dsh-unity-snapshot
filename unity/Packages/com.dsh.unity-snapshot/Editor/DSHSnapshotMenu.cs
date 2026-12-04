using System;
using System.IO;
using UnityEditor;
using UnityEngine;

namespace DSH.UnitySnapshot
{
    /// <summary>Menu shortcuts for saving, archiving, and inspecting snapshot files.</summary>
    public static class DSHSnapshotMenu
    {
        [MenuItem("Tools/DSH 快照/保存当前参数", false, 1001)]
        public static void SaveCurrent()
        {
            try
            {
                var snapshot = DSHSnapshotStore.SaveCurrent(new SaveRequest { archive = false });
                Debug.Log("[DSH Snapshot] 已保存当前参数：" + snapshot.objectCount + " 个对象，" + snapshot.referenceCount + " 个引用。");
            }
            catch (Exception exception)
            {
                Debug.LogError("[DSH Snapshot] 保存失败：" + exception.Message);
            }
        }

        [MenuItem("Tools/DSH 快照/存档当前参数", false, 1002)]
        public static void ArchiveCurrent()
        {
            try
            {
                var scene = UnityEngine.SceneManagement.SceneManager.GetActiveScene();
                var snapshot = DSHSnapshotStore.CreateArchive(new SaveRequest
                {
                    name = (string.IsNullOrEmpty(scene.name) ? "Scene" : scene.name) + " " + DateTime.Now.ToString("MM-dd HH:mm"),
                    note = "Unity 菜单创建",
                });
                Debug.Log("[DSH Snapshot] 已创建存档：" + snapshot.name + "（" + snapshot.id + "）");
            }
            catch (Exception exception)
            {
                Debug.LogError("[DSH Snapshot] 存档失败：" + exception.Message);
            }
        }

        [MenuItem("Tools/DSH 快照/打开快照文件夹", false, 1010)]
        public static void OpenFolder()
        {
            Directory.CreateDirectory(DSHSnapshotStore.RootDir);
            EditorUtility.RevealInFinder(DSHSnapshotStore.RootDir);
        }

        [MenuItem("Tools/DSH 快照/重启桥接", false, 1011)]
        public static void RestartBridge()
        {
            DSHBridge.Restart();
            Debug.Log(DSHBridge.IsRunning
                ? "[DSH Snapshot] 桥接已重启：http://127.0.0.1:" + DSHBridge.Port + "/"
                : "[DSH Snapshot] 桥接启动失败，请检查端口或控制台日志。");
        }

        [MenuItem("Tools/DSH 快照/桥接设置", false, 1012)]
        public static void OpenSettings()
        {
            DSHSnapshotWindow.Open();
        }
    }
}
