using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Text;
using System.Threading;
using UnityEditor;
using UnityEngine;

namespace DSH.UnitySnapshot
{
    /// <summary>
    /// Loopback HTTP bridge used by the DeepSeek Harness browser panel and agent
    /// tool. Requests are parsed on a worker thread and every Unity API call is
    /// pumped on the editor main thread.
    /// </summary>
    [InitializeOnLoad]
    public static class DSHBridge
    {
        public const int DefaultPort = 17777;
        private const string PortKey = "DSH.UnitySnapshot.Port";
        private const int MaxBodyBytes = 16 * 1024 * 1024;

        private static readonly ConcurrentQueue<BridgeJob> Jobs = new ConcurrentQueue<BridgeJob>();
        private static readonly HashSet<string> LoggedRequests = new HashSet<string>(StringComparer.Ordinal);
        private static readonly object LogGate = new object();
        private static HttpListener listener;
        private static Thread listenerThread;
        private static volatile bool running;

        static DSHBridge()
        {
            EditorApplication.update += Pump;
            AssemblyReloadEvents.beforeAssemblyReload += Stop;
            EditorApplication.quitting += Stop;
            Start();
        }

        /// <summary>Configured bridge port.</summary>
        public static int Port
        {
            get { return EditorPrefs.GetInt(PortKey, DefaultPort); }
            set { EditorPrefs.SetInt(PortKey, Mathf.Clamp(value, 1024, 65535)); }
        }

        /// <summary>Whether the listener is currently accepting requests.</summary>
        public static bool IsRunning
        {
            get { return running; }
        }

        /// <summary>Start the listener if it is not already running.</summary>
        public static void Start()
        {
            if (running)
            {
                return;
            }

            var port = Port;
            try
            {
                listener = new HttpListener();
                listener.Prefixes.Add("http://127.0.0.1:" + port + "/");
                listener.Start();
            }
            catch (Exception firstFailure)
            {
                try
                {
                    if (listener != null)
                    {
                        listener.Close();
                    }

                    listener = new HttpListener();
                    listener.Prefixes.Add("http://localhost:" + port + "/");
                    listener.Start();
                }
                catch (Exception secondFailure)
                {
                    running = false;
                    try
                    {
                        if (listener != null)
                        {
                            listener.Close();
                        }
                    }
                    catch
                    {
                        // The bridge is already unavailable; keep the original diagnostic.
                    }

                    listener = null;
                    Debug.LogWarning("[DSH Snapshot] 无法启动本机桥接（端口 " + port + "）："
                        + firstFailure.Message + " / " + secondFailure.Message
                        + "。可在 Tools > DSH 快照 > 桥接设置 中换一个端口。");
                    return;
                }
            }

            running = true;
            listenerThread = new Thread(ListenLoop)
            {
                IsBackground = true,
                Name = "DSH-Unity-Snapshot-Bridge",
            };
            listenerThread.Start();
            Debug.Log("[DSH Snapshot] 桥接已启动：http://127.0.0.1:" + port + "/");
        }

        /// <summary>Stop and start the listener on the current port.</summary>
        public static void Restart()
        {
            Stop();
            Start();
        }

        /// <summary>Stop the listener and release the port.</summary>
        public static void Stop()
        {
            running = false;
            try
            {
                if (listener != null)
                {
                    listener.Stop();
                }
            }
            catch
            {
                // Ignore teardown races.
            }

            try
            {
                if (listener != null)
                {
                    listener.Close();
                }
            }
            catch
            {
                // Ignore teardown races.
            }

            listener = null;
            try
            {
                if (listenerThread != null)
                {
                    listenerThread.Join(400);
                }
            }
            catch
            {
                // The thread is a background thread and may already be gone.
            }

            listenerThread = null;
        }

        private static void ListenLoop()
        {
            while (running)
            {
                HttpListenerContext context;
                try
                {
                    context = listener.GetContext();
                }
                catch (HttpListenerException)
                {
                    break;
                }
                catch (ObjectDisposedException)
                {
                    break;
                }
                catch (InvalidOperationException)
                {
                    break;
                }

                ThreadPool.QueueUserWorkItem(_ => Handle(context));
            }
        }

        private static void Handle(HttpListenerContext context)
        {
            try
            {
                var method = context.Request.HttpMethod;
                var path = context.Request.Url == null ? "/" : context.Request.Url.AbsolutePath;
                var origin = context.Request.Headers["Origin"];
                LogRequest(method, path, origin);
                ApplyCors(context);
                if (method == "OPTIONS")
                {
                    context.Response.StatusCode = 204;
                    return;
                }

                var body = ReadBody(context);
                var reply = RunOnMainThread(() => Route(method, path, body));
                WriteJson(context, reply.Status, reply.Body);
            }
            catch (Exception exception)
            {
                try
                {
                    WriteJson(context, 500, ErrorJson(exception.Message));
                }
                catch
                {
                    // The response may already be closed by the client.
                }
            }
            finally
            {
                try
                {
                    context.Response.Close();
                }
                catch
                {
                    // Ignore a connection the browser already dropped.
                }
            }
        }

        private static BridgeReply Route(string method, string path, string body)
        {
            var trimmed = path.Trim('/');
            var parts = trimmed.Length == 0 ? new string[0] : trimmed.Split('/');

            if (method == "GET" && (path == "/api/status" || path == "/api/health" || path == "/api/ping"))
            {
                return Json(200, DSHSnapshotStore.GetStatus());
            }

            if (method == "GET" && path == "/api/snapshots")
            {
                var response = new SnapshotListResponse
                {
                    ok = true,
                    current = TryCurrentMeta(),
                    snapshots = DSHSnapshotStore.ListArchives(),
                };
                return Json(200, response);
            }

            if (method == "POST" && path == "/api/snapshots")
            {
                var request = Parse<SaveRequest>(body);
                var snapshot = DSHSnapshotStore.SaveCurrent(request);
                return Json(200, new SnapshotResponse { ok = true, snapshot = snapshot });
            }

            if (parts.Length >= 3 && parts[0] == "api" && parts[1] == "snapshots")
            {
                var id = Uri.UnescapeDataString(parts[2]);
                if (method == "GET" && parts.Length == 3)
                {
                    return Json(200, new SnapshotResponse { ok = true, snapshot = DSHSnapshotStore.Read(id) });
                }

                if (method == "DELETE" && parts.Length == 3)
                {
                    DSHSnapshotStore.DeleteArchive(id);
                    return Json(200, new SimpleResponse { ok = true, message = "deleted" });
                }

                if (method == "POST" && parts.Length == 4 && parts[3] == "apply")
                {
                    var request = Parse<ApplyRequest>(body);
                    return Json(200, DSHSnapshotStore.Apply(id, request.saveScene));
                }

                if (method == "POST" && parts.Length == 4 && parts[3] == "update")
                {
                    var request = Parse<UpdateRequest>(body);
                    var snapshot = DSHSnapshotStore.UpdateArchive(id, request);
                    return Json(200, new SnapshotResponse { ok = true, snapshot = snapshot });
                }
            }

            return new BridgeReply(404, ErrorJson("未知的桥接接口：" + method + " " + path));
        }

        private static SnapshotMeta TryCurrentMeta()
        {
            try
            {
                var status = DSHSnapshotStore.GetStatus();
                return status.current;
            }
            catch
            {
                return null;
            }
        }

        private static T Parse<T>(string body) where T : class, new()
        {
            if (string.IsNullOrWhiteSpace(body))
            {
                return new T();
            }

            try
            {
                return JsonUtility.FromJson<T>(body) ?? new T();
            }
            catch (Exception exception)
            {
                throw new InvalidOperationException("请求 JSON 无法解析：" + exception.Message);
            }
        }

        private static BridgeReply RunOnMainThread(Func<BridgeReply> work)
        {
            var job = new BridgeJob { Work = work };
            Jobs.Enqueue(job);
            if (!job.Done.Wait(TimeSpan.FromSeconds(120)))
            {
                return new BridgeReply(503, ErrorJson("Unity 编辑器响应超时。请确认编辑器没有卡在编译、导入或播放模式切换中。"));
            }

            return job.Reply ?? new BridgeReply(500, ErrorJson("Unity 编辑器没有返回结果。"));
        }

        /// <summary>Run queued bridge work once without waiting for the editor update loop.</summary>
        public static void PumpForTest()
        {
            Pump();
        }

        private static void Pump()
        {
            for (var index = 0; index < 8; index++)
            {
                BridgeJob job;
                if (!Jobs.TryDequeue(out job))
                {
                    return;
                }

                try
                {
                    job.Reply = job.Work();
                }
                catch (Exception exception)
                {
                    job.Reply = new BridgeReply(500, ErrorJson(exception.Message));
                    Debug.LogException(exception);
                }
                finally
                {
                    job.Done.Set();
                }
            }
        }

        private static string ReadBody(HttpListenerContext context)
        {
            if (context.Request.ContentLength64 > MaxBodyBytes)
            {
                throw new InvalidOperationException("请求体过大。");
            }

            using (var reader = new StreamReader(context.Request.InputStream, context.Request.ContentEncoding ?? Encoding.UTF8))
            {
                var body = reader.ReadToEnd();
                if (body.Length > MaxBodyBytes)
                {
                    throw new InvalidOperationException("请求体过大。");
                }

                return body;
            }
        }

        private static void ApplyCors(HttpListenerContext context)
        {
            // The listener is loopback-only. DSH Desktop can render from a custom
            // scheme (dsh-app://), so echo a wildcard instead of rejecting origins.
            context.Response.Headers["Access-Control-Allow-Origin"] = "*";
            context.Response.Headers["Access-Control-Allow-Methods"] = "GET,POST,DELETE,OPTIONS";
            context.Response.Headers["Access-Control-Allow-Headers"] = "Content-Type, X-DSH-Bridge";
            context.Response.Headers["Access-Control-Allow-Private-Network"] = "true";
            context.Response.Headers["Access-Control-Max-Age"] = "600";
            context.Response.Headers["Cache-Control"] = "no-store";
        }

        private static void LogRequest(string method, string path, string origin)
        {
            var key = method + " " + path + " " + (origin ?? "(none)");
            lock (LogGate)
            {
                if (!LoggedRequests.Add(key))
                {
                    return;
                }
            }

            try
            {
                Directory.CreateDirectory(DSHSnapshotStore.RootDir);
                var log = Path.Combine(DSHSnapshotStore.RootDir, "bridge.log");
                if (File.Exists(log) && new FileInfo(log).Length > 256 * 1024)
                {
                    var previous = log + ".1";
                    if (File.Exists(previous))
                    {
                        File.Delete(previous);
                    }

                    File.Move(log, previous);
                }

                File.AppendAllText(
                    log,
                    DateTime.Now.ToString("o") + " " + method + " " + path + " origin=" + (origin ?? "(none)") + Environment.NewLine,
                    Encoding.UTF8);
            }
            catch
            {
                // Logging must never make the bridge unavailable.
            }
        }

        private static BridgeReply Json(int status, object value)
        {
            return new BridgeReply(status, JsonUtility.ToJson(value));
        }

        private static string ErrorJson(string message)
        {
            return JsonUtility.ToJson(new ErrorResponse { ok = false, error = message });
        }

        private static void WriteJson(HttpListenerContext context, int status, string body)
        {
            var bytes = Encoding.UTF8.GetBytes(body ?? string.Empty);
            context.Response.StatusCode = status;
            context.Response.ContentType = "application/json; charset=utf-8";
            context.Response.ContentLength64 = bytes.Length;
            context.Response.OutputStream.Write(bytes, 0, bytes.Length);
        }

        private sealed class BridgeJob
        {
            public Func<BridgeReply> Work;
            public readonly ManualResetEventSlim Done = new ManualResetEventSlim(false);
            public BridgeReply Reply;
        }

        private sealed class BridgeReply
        {
            public BridgeReply(int status, string body)
            {
                Status = status;
                Body = body;
            }

            public int Status { get; private set; }
            public string Body { get; private set; }
        }
    }
}
