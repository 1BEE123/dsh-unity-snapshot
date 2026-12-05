# dsh-unity-snapshot v1.0.1

DSH 可视化插件：保存、存档并一键恢复 Unity 场景对象参数和对象引用，并新增当前快照的“快照收纳”界面。

## 安装

```sh
dsh plugin add https://github.com/1BEE123/dsh-unity-snapshot
```

或下载本 Release 的 `dsh-unity-snapshot-1.0.1.tgz`。

安装 DSH 插件后，把仓库里的 `unity/Packages/com.dsh.unity-snapshot` 复制到 Unity 工程的 `Packages/` 目录。

## 新增：快照收纳

**Unity 快照** 面板顶部新增 **快照收纳** 切换视图，只读取当前工作快照：

- **关系图**：一个全量视图显示当前快照的全部对象引用关系。
- 根节点在左、子节点在右，按引用连通性分列；列内使用固定垂直间距，不压缩布局。
- 标题、统计、搜索、缩放和对象详情都覆盖在关系图上，不再占用独立页面空间。
- 没有聚合/组内/焦点模式切换，没有脚本节点、资源节点、反向引用等冗余开关。
- 对象引用为曲线箭头；拖动不会选中文本。
- 画布支持拖动平移、滚轮/按钮缩放、1:1 和适应画布。
- 点击对象查看组件、出向/入向引用和脚本 GUID。

## 原有功能

- 保存当前 Unity 场景参数到 `DSH_Snapshots/current.json`
- 创建命名版本，支持备注和仅保存选中对象
- 一键恢复参数、对象设置和对象引用，应用前自动备份
- 更新旧版本、查看对象/组件/引用、导出 JSON、删除到回收站
- 同时提供 `unity_snapshot` Agent 工具
- DSH 面板默认通过 Host 同源代理连接 Unity，兼容 `dsh-app://` 页面
- 首屏安全状态仪表盘、版本时间线、四标签详情抽屉和应用结果条

## 说明

- Unity 2020.3+；测试于 Unity 2022.3.62f3c1
- 只恢复仍存在的对象和组件；缺失项会出现在应用报告里
- AnimationCurve、Gradient、SerializeReference 暂不恢复
- 桥接只监听本机回环地址
- 快照收纳的关系图只针对当前快照，不切换历史版本

验证记录见 [docs/VERIFICATION.md](docs/VERIFICATION.md)。
