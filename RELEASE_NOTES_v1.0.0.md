# dsh-unity-snapshot v1.0.0

DSH 可视化插件：保存、存档并一键恢复 Unity 场景对象参数和对象引用。

## 安装

```sh
dsh plugin add https://github.com/1BEE123/dsh-unity-snapshot
```

或下载本 Release 的 `dsh-unity-snapshot-1.0.0.tgz`。

安装 DSH 插件后，把仓库里的 `unity/Packages/com.dsh.unity-snapshot` 复制到 Unity 工程的 `Packages/` 目录。

## 功能

- 保存当前 Unity 场景参数到 `DSH_Snapshots/current.json`
- 创建命名存档，支持备注和仅保存选中对象
- 一键应用参数、对象设置和对象引用，应用前自动备份
- 更新旧存档、查看对象/组件/引用、导出 JSON、删除到回收站
- 同时提供 `unity_snapshot` Agent 工具
- DSH 面板默认通过 Host 同源代理连接 Unity，兼容 `dsh-app://` 页面

## 说明

- Unity 2020.3+；测试于 Unity 2022.3.62f3c1
- 只恢复仍存在的对象和组件；缺失项会出现在应用报告里
- AnimationCurve、Gradient、SerializeReference 暂不恢复
- 桥接只监听本机回环地址

验证记录见 [docs/VERIFICATION.md](docs/VERIFICATION.md)。
