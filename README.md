# Unity 参数快照 / Unity parameter snapshots

DeepSeek Harness 的可视化插件：把 Unity 场景里调好的对象参数、组件设置和对象引用保存成快照；改代码或重新打开工程后，一键覆盖回当前场景。它同时提供 `unity_snapshot` Agent 工具，面板和模型调用的是同一套 Unity 桥接操作。

## 它解决什么问题

- Unity 的序列化字段在改脚本、换引用、重新导入资源后容易丢值或丢引用。
- 手动抄参数容易漏，尤其是 Inspector 里的对象引用、数组、颜色、向量和嵌套组件。
- 需要一个「当前调试版本」加多个「命名存档」，能随时回滚，也能用现在调好的状态覆盖旧存档。

快照会保存：

- 场景层级路径、GameObject 激活状态、Tag、Layer、Static。
- 每个组件的序列化属性（int、float、bool、string、enum、颜色、向量、四元数、Rect、Bounds、数组等）。
- 对象引用：`GlobalObjectId`、资源路径、场景路径、层级路径、类型名和对象名；应用时按这个顺序回找。
- 每个 MonoBehaviour 的脚本 GUID、脚本资源路径和类名。改代码后只要脚本 GUID 不变，组件仍能被定位。
- 快照文件写入 `DSH_Snapshots/`，每次应用前自动备份到 `DSH_Snapshots/backups/`。

## 安装

### 1. 安装 DSH 插件

从 GitHub 安装：

```sh
dsh plugin add https://github.com/1BEE123/dsh-unity-snapshot
```

也可以打开 [Releases](https://github.com/1BEE123/dsh-unity-snapshot/releases) 下载打包好的 `.tgz`，或在 DeepSeek Harness 的 **Plugins** 页面选择 **Add plugin** 指向本地目录。安装后侧边栏只有一个 **Unity 快照** 入口，快照收纳在面板内通过顶部按钮切换。

### 2. 安装 Unity 桥接

把 `unity/Packages/com.dsh.unity-snapshot` 整个文件夹复制到 Unity 工程的 `Packages/` 下：

```text
<你的 Unity 工程>/
  Assets/
  Packages/
    com.dsh.unity-snapshot/
      Editor/
        DSHBridge.cs
        DSHSnapshotStore.cs
        ...
```

回到 Unity，等待编译完成。桥接会自动监听 `http://127.0.0.1:17777/`。菜单 **Tools > DSH 快照** 里有保存、存档、打开文件夹、重启桥接和桥接设置。

> 需要 Unity 2020.3+，Editor 脚本使用 `HttpListener`。如果工程使用 .NET Standard 2.0 且 `System.Net.HttpListener` 不可用，请在 Player Settings 中把 Api Compatibility Level 切到 **.NET Framework**。

### 3. 打开面板

DSH 侧边栏点击 **Unity 快照**。面板默认通过 DSH Host 的同源代理 `/dsh-unity-snapshot` 访问 Unity 桥接，因此不需要浏览器直接跨域访问 `127.0.0.1:17777`；这在 DSH Desktop 的 `dsh-app://app` 页面里尤其重要。面板显示「已连接」后：

1. 在 Unity 中调好参数，点击 **保存当前状态**，写入 `DSH_Snapshots/current.json`。
2. 点击 **另存为版本**，填写名称和备注，创建可回滚的命名版本。
3. 改代码 / 重开工程后，在版本行点击 **恢复**；确认后会先备份当前状态，再覆盖参数和引用，并按选项保存场景或预制体。
4. 用 **更新** 可以把当前调好的参数覆盖到某个旧存档。

## 界面

- 首屏是“参数安全状态”仪表盘：连接状态、工程/场景、当前快照时间、场景是否有未保存修改，以及“保存当前状态 / 另存为版本”。
- 版本按“置顶 / 今天 / 昨天 / 更早”分组显示，可置顶、搜索；每行只保留“恢复”主操作，更新/导出/删除在 `⋯` 菜单。
- 详情以右侧抽屉打开，分为“概览 / 对象 / 引用 / 脚本”四个标签。
- 应用结果直接显示在页面内，不再阻塞操作；有缺失对象、缺失组件或未解析引用时会标为琥珀/红色并列出警告。

## 快照收纳

在 **Unity 快照** 面板顶部点击 **快照收纳** 进入；它只读取当前工作快照，不切换历史版本，点击 **返回时间线** 回到原面板。默认显示关系图并占满主区域，对象网格可切换；对象详情是浮层，不占画布宽度。

- **对象网格**：按根节点分组的对象方块；竖条表示组件数，点表示引用数，颜色表示主要脚本。点击对象查看组件、出向/入向引用和脚本 GUID。
- **关系图**：支持聚合图、组内对象图和焦点图。对象是圆点，脚本 GUID 是菱形，资源是方块；实线为对象引用，虚线为脚本使用。可筛选脚本、切换 1/2 跳、显示脚本/资源节点和反向引用。画布支持拖动平移、滚轮/按钮缩放和“适应画布”。

关系图只绘制当前可见层级，不会一次画出全部 200 多个对象；点击分组或对象逐层展开。

## 面板功能

- **当前 Unity 工程**：工程名、路径、场景、Unity 版本、对象/引用/脚本数量。
- **保存当前状态**：快速抓取当前场景到工作快照 `current.json`。
- **另存为版本**：命名版本，可写备注，可只抓当前选中的对象。
- **恢复**：按版本恢复对象、组件、属性和引用；应用结果会在页面内列出恢复数量、缺失对象/组件、未解析引用和警告。
- **更新**：用当前场景重新抓取并覆盖指定存档。
- **查看**：对象树、组件、属性、引用和脚本 GUID 清单，可搜索。
- **导出**：下载完整 JSON。
- **删除**：移到 `DSH_Snapshots/trash`，不会立即物理删除。
- **桥接设置**：默认使用 DSH 本机代理 `/dsh-unity-snapshot`；高级排查时可改成直连 `http://127.0.0.1:17777`，并用「连接诊断」复制页面来源、连接方式和错误信息。

### 连接排查

- 面板显示「未连接」但 Unity 窗口显示「桥接运行中」时，通常是页面跨域或 WebView 自定义协议限制。默认代理会绕过它；如果改过设置，把连接方式改回 `/dsh-unity-snapshot` 再重试。
- 代理请求仍失败时，查看 Unity 工程根目录的 `DSH_Snapshots/bridge.log`，里面记录最近的方法、路径和请求来源。
- 直连模式下，桥接已允许回环地址上的任意来源；如果 Unity 还没重新编译桥接，请回到 Unity 触发一次编译，或使用 **Tools > DSH 快照 > 重启桥接**。

## Agent 工具

`unity_snapshot` 支持：

| action | 作用 |
|---|---|
| `status` | 工程、场景、桥接状态和当前快照 |
| `list` | 列出所有存档 |
| `save` | 保存当前场景到工作快照 |
| `archive` | 创建命名存档 |
| `apply` | 一键应用（可传 `saveScene`） |
| `update` | 用当前场景覆盖存档 |
| `delete` | 移到回收站 |
| `inspect` | 读取完整快照 JSON |

示例：

```text
unity_snapshot action=archive name="大厅灯光 v3" note="目前最满意的亮度"
unity_snapshot action=apply id=20261130-205500-a1b2 saveScene=true
```

## 限制和安全

- 只恢复「仍存在」的对象和组件；被删除的 GameObject 不会重建。
- 字段改名后，如果脚本 GUID 和字段类型仍匹配，会按字段名做一次回退匹配；如果字段被删除或类型改变，会报告为缺失/类型变化。
- `AnimationCurve`、`Gradient`、`SerializeReference` 暂不恢复，会在应用报告里列出警告。
- 预制体编辑模式下的快照需要在对应的 Prefab Mode 中应用；否则会拒绝，避免写错资源。
- 快照目录在工程根目录的 `DSH_Snapshots/`，不会进入 `Assets/`，不会被 Unity 导入。
- 桥接只监听本机回环地址；为了兼容 DSH Desktop 的 `dsh-app://app` 页面，直连模式允许任意来源。DSH 面板默认走 Host 同源代理，代理会拒绝 `Sec-Fetch-Site: cross-site` 的请求；但本机其他程序仍可直接访问桥接。只在本机开发环境使用。
- 应用前会写 `backups/pre-apply-*.json`；如果备份失败，应用会中止。

## 发布

见 [PUBLISHING.md](PUBLISHING.md)：改公开包名、补 `license`/`repository`、`pnpm pack` 本地验证、`npm publish`、GitHub Release，以及向 `awesome-dsh-plugin` 提交一个 `data/plugins/<owner>__<repo>.yml` 条目。

## 开发与验证

- `dev/mock-bridge.mjs` 是仅用于界面调试的本地假桥接，不参与插件运行。
- `dev/test-proxy.mjs` 用正在运行的 Unity 桥接验证 `/dsh-unity-snapshot` Host 代理。
- `dev/render-smoke.mjs` 用极简 hook runtime 执行离线、在线和 apply 弹窗面板树，捕获渲染期 JS 错误（不是视觉验证）。
- `test-unity-project/` 是 Unity 编译与自测用的临时工程，可在删除前用来跑 `DSHUnitySnapshotSelfTest`。
- 打包内容：Host `index.js`、Client `client.js`、`cordis.patch.yml`、`locale/`、`icon.svg`、`unity/`、`docs/`。
