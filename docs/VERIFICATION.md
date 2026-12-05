# 验证记录

日期：2026-12-05

## 已通过

- `node --check client.js`、`node --check index.js`。
- `dev/smoke-plugin.mjs`：212 个 locale key（中英一致）、2 个 slot（一个 `main` + 一个 `sidebar.panellist`）、`unity_snapshot` 工具定义、`/dsh-unity-snapshot` Host 代理路由。
- `dev/test-proxy.mjs`：Host 同源代理 `/dsh-unity-snapshot/api/status` 成功转发到正在运行的 Unity 桥接。
- `dev/render-smoke.mjs`：离线、在线安全仪表盘、版本时间线、apply 弹窗、详情抽屉，以及快照收纳（Unity 快照面板内的切换视图）离线/对象网格/聚合图/组内对象图/焦点图，以及默认关系图、平移缩放控件均渲染通过（极简 hook runtime，仅捕获渲染期 JS 错误，不代表视觉验收）。
- 实测 DSH Host：`http://127.0.0.1:55648/dsh-unity-snapshot/api/status` 返回 200，内容为正在运行的 Unity 工程 `26-10-26`；带 `Sec-Fetch-Site: cross-site` 的请求返回 403。快照收纳页面使用同一 Host 代理读取 `current`。
- DSH 本地 bundle 安装并启用，Host 行 `include:unity-snapshot` 为 `active`；插件管理器返回 `application: applied`。
- Unity 2022.3.62f3c1 批处理自测（`test-unity-project`）：
  - 捕获 4 个对象、6 个组件、2 个对象引用、1 个脚本 GUID。
  - 一键应用恢复 77 个属性，Transform / GameObject / int 数组引用均恢复。
  - 应用前自动备份、更新存档、删除到 trash 均通过。
  - HTTP 桥接 `GET /api/status`、`POST /api/snapshots`、`GET /api/snapshots`、`DELETE` 通过。
  - CORS 预检通过；桥接已改为回环地址上的 `Access-Control-Allow-Origin: *`，兼容 DSH Desktop 的 `dsh-app://app` 页面来源。
- 使用 `dev/mock-bridge.mjs` 验证 `unity_snapshot` 工具全部 action（status/list/save/archive/apply/update/delete/inspect）。

## 连接方式

- DSH 面板默认请求 `/dsh-unity-snapshot/api/...`，由 Host 在 Node 侧转发到 `http://127.0.0.1:17777`。这样 `dsh-app://app` 页面不需要直接跨域访问回环端口。
- 设置里仍可改为直连 `http://127.0.0.1:17777`；桥接自身也允许任意来源（仅监听回环地址），用于排查问题。
- 旧版桥接即使尚未重新编译，也能通过 Host 代理工作；更新 `DSHBridge.cs` 后直连模式也会启用通配 CORS。

## 未验证 / 限制

- 没有可用的浏览器控制或截图，未验证面板在 DSH 中的实际渲染、浅色/深色主题和 390px 窄屏表现；需要在 DSH 页面刷新后人工确认。
- 已在真实工程 `26-10-26` 上通过 DSH 代理验证状态、存档列表和 `current` 大快照读取（约 2.2 MB 响应，1.16 s）；未在该工程执行 apply，以免覆盖用户场景。抓取/应用的写入路径在独立 `test-unity-project` 中验证。
- AnimationCurve、Gradient、SerializeReference 不恢复，应用报告会列出。
- 只恢复仍存在的对象/组件；不会重建被删除的 GameObject。
