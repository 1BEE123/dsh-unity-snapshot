# 发布 Unity 快照插件

这份说明针对当前目录里的 `dsh-unity-snapshot`，按 DSH 社区插件市场的实际流程整理。两条路线可以只做一条：

- **推荐**：发布到 npm，再向 `awesome-dsh-plugin` 提交一个 YAML 条目。用户可在 DSH 的插件市场/Discover 里搜索、安装、升级。
- **只发 GitHub**：不发布 npm 也能被收录；条目里用 `tarball:` 指向 GitHub Release 的 `.tgz`，或者让用户从源码安装。

> 当前目录里的包还是本地开发身份：`name` 是 `@local/unity-snapshot`，`private: true`。这**不能直接 npm publish**，也不能作为公开条目。发布前必须换成公开包名。

## 1. 先决定发布身份

建议的公开包名（2026-12-02 查询 `registry.npmjs.org` 时为 404，通常可用）：

```text
dsh-unity-snapshot
```

也可以用自己的 npm scope：

```text
@your-name/dsh-unity-snapshot
```

包名、`cordis.patch.yml` 的 `name`、`client.js` 的 factory `id` 必须完全一致。建议现在就用 `dsh-unity-snapshot`，避免 scope 的 `publishConfig` 和权限问题。

不要直接改当前正在被桌面 profile 链接的目录，否则 `@local/unity-snapshot` 的本地链接会失配。复制一份发布目录：

```powershell
Copy-Item -LiteralPath 'D:\解谜游戏\dsh-unity-snapshot' -Destination 'D:\解谜游戏\dsh-unity-snapshot-publish' -Recurse
```

## 2. 改三处身份和 package.json

### 2.1 包名

`package.json`：

```json
{
  "name": "dsh-unity-snapshot",
  "version": "1.0.0",
  "type": "module",
  "description": "Save, archive, and one-click restore Unity scene object parameters and object references.",
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/1BEE123/dsh-unity-snapshot.git"
  },
  "homepage": "https://github.com/1BEE123/dsh-unity-snapshot#readme",
  "bugs": {
    "url": "https://github.com/1BEE123/dsh-unity-snapshot/issues"
  },
  "engines": {
    "node": ">=20",
    "dsh": ">=0.2.2-rc.1 <0.3.0-0"
  },
  "keywords": [
    "dsh",
    "deepseek-harness",
    "unity",
    "unity3d",
    "snapshot",
    "editor"
  ],
  "exports": {
    ".": "./index.js",
    "./client": "./client.js",
    "./locale/*.json": "./locale/*.json",
    "./icon": "./icon.svg"
  },
  "files": [
    "index.js",
    "client.js",
    "cordis.patch.yml",
    "locale/*.json",
    "docs",
    "icon.svg",
    "unity",
    "README.md",
    "LICENSE"
  ],
  "dsh": {
    "bundle": {
      "patch": "./cordis.patch.yml"
    },
    "client": {
      "platform": "web",
      "immediately": true,
      "inject": [
        "@deepseek-ai/dsh-client-locale",
        "@deepseek-ai/dsh-client-ui-layout",
        "@deepseek-ai/dsh-client-ui-sidebar"
      ]
    }
  }
}
```

关键点：

- 删除 `"private": true`，否则 `npm publish` 会拒绝。
- `repository` 必须指向你真正提交到 awesome 列表的 GitHub 仓库；npm 包与列表条目靠它自动关联。
- `engines.dsh` 写你实际测试过的范围；当前插件在 DSH `0.2.2-rc.5` 上验证过。
- `dev/` 可以保留在仓库里，但不建议放进 npm 的 `files`；它只是本地测试脚本。
- `LICENSE` 是发布前必须补的文件；下面用 MIT 举例，你也可以选择其他许可证。

### 2.2 loader 行名

`cordis.patch.yml`：

```yaml
- insert:
    - id: unity-snapshot
      name: 'dsh-unity-snapshot'
```

### 2.3 Client factory id

`client.js` 第 1 行附近：

```js
window.__ModuleLoader__.load({
  id: 'dsh-unity-snapshot',
  factory(require) {
```

scope 包则写成完整名字：

```js
id: '@your-name/dsh-unity-snapshot',
```

### 2.4 许可证

新建 `LICENSE`（MIT 示例，把年份和作者换掉）：

```text
MIT License

Copyright (c) 2026 YOUR NAME

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 3. 发布前本地验证

在发布目录里：

```powershell
pnpm pack --pack-destination dist
```

检查 tarball 内容：

```powershell
tar -tzf dist\dsh-unity-snapshot-1.0.0.tgz
```

至少应该包含：

```text
package/package.json
package/index.js
package/client.js
package/cordis.patch.yml
package/icon.svg
package/locale/en.json
package/locale/zh.json
package/unity/Packages/com.dsh.unity-snapshot/package.json
package/unity/Packages/com.dsh.unity-snapshot/Editor/DSHBridge.cs
```

在一个**临时 profile** 里安装 tarball，不要动你日常使用的 `desktop` profile：

```powershell
dsh plugin --profile publish-test add .\dist\dsh-unity-snapshot-1.0.0.tgz
dsh --profile publish-test web
```

如果本机没有 `dsh` 命令，可以在 DSH 的 **Plugins → Add plugin** 里指向解压后的包目录；或者把 tarball 解压后使用 `plugin_manager install_bundle`。

验证清单：

- 侧边栏出现 **Unity 快照**。
- 面板显示已连接（默认走 `/dsh-unity-snapshot` Host 代理）。
- **保存当前 / 存档当前 / 一键应用 / 更新 / 查看 / 导出 / 删除** 都能用。
- 安装 Unity 桥接后，保存、应用、备份正常。
- 浏览器控制台没有 slot entry crash；深浅色和窄屏至少看一遍。

## 4. 发布到 npm

先确认 npm 包名可用：

```powershell
npm view dsh-unity-snapshot version
```

如果返回 404，通常说明可用；如果已存在，换名字或加 scope。

登录并发布：

```powershell
npm login
npm publish --dry-run
npm publish
```

scope 包用：

```powershell
npm publish --access public
```

发布后**不要只看 `npm publish` 的输出**。检查真实产物：

```powershell
npm view dsh-unity-snapshot version dist.tarball
```

并实际下载 tarball 验证：

```powershell
npm pack dsh-unity-snapshot@1.0.0
```

首次发布新包名时，npm 可能出现短暂的 `0.0.0-stage` 占位或 tarball 404；按社区经验，必要时对同一版本再发布一次，或等几分钟/触发镜像同步：

```powershell
curl -X PUT https://registry.npmmirror.com/dsh-unity-snapshot/sync
```

确认 `dist-tags.latest` 指向你的版本，且 `dist.tarball` 真能下载，再去提交列表。

## 5. 创建 GitHub 仓库和 Release

在 GitHub 新建公开仓库 `dsh-unity-snapshot`，把发布目录推上去：

```powershell
git init
git add .
git commit -m "feat: Unity parameter snapshots for DSH"
git branch -M main
git remote add origin https://github.com/1BEE123/dsh-unity-snapshot.git
git push -u origin main
git tag v1.0.0
git push origin v1.0.0
```

然后：

- 仓库 **About** 里加 `dsh-plugin` topic。
- 建 GitHub Release `v1.0.0`，上传 `dsh-unity-snapshot-1.0.0.tgz`（可选；npm 已发布就不是必需）。
- 确认仓库根目录有 `package.json`、`cordis.patch.yml`、`index.js`、`client.js`、`unity/`。
- 新仓库需要**至少 1 天**才能提交 awesome 列表。

## 6. 提交到社区目录

市场列表来自 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)，不是 dshmarket 仓库。

fork 后新增**一个文件**：

```text
data/plugins/1BEE123__dsh-unity-snapshot.yml
```

内容示例：

```yaml
url: https://github.com/1BEE123/dsh-unity-snapshot
name: 1BEE123/dsh-unity-snapshot
category: dev
description:
  en: Saves, archives, and restores Unity scene object parameters and object references through a local Editor bridge, with a pre-apply backup.
  zh: 通过本机 Unity 编辑器桥接保存、存档并一键恢复场景对象参数与对象引用，应用前自动备份。
icon: https://raw.githubusercontent.com/1BEE123/dsh-unity-snapshot/main/assets/icon-180.png
```

规则要点：

- 文件名必须由 `url` 推导：`1BEE123__dsh-unity-snapshot.yml`。
- `category` 选实际分类；这个插件建议 `dev`（Development & Runtime）。
- `description.en` 必填、单行、以句号结尾；不要写营销词，不要夸大。描述里含 `: ` 时要给 YAML 字符串加引号。
- `name` 用 `1BEE123/repo`；monorepo 才用 `1BEE123/repo#subname`。
- `icon` 可选，但必须是 **GitHub 托管的位图**（png/jpg/jpeg/webp），不要用 SVG；发布目录已经生成 `assets/icon-180.png`，填上面的 `icon:` 行即可。
- `tarball` 只在没有 npm 包或无法源码安装时需要，必须是 GitHub Release 的 `.tgz`。
- 一个 PR 最多 3 条；这个插件只提交 1 条。
- 仓库要加 `dsh-plugin` topic，且至少创建满 1 天。
- 只改自己的条目，不要动别人的条目或生成的 README。

提交 PR 后 CI 会检查：

- `package.json` 里有 `dsh.bundle`（当前插件已有）；
- 仓库年龄；
- YAML 文件名、分类、描述格式；
- 生成的 README 是否匹配数据源。

合并后站点和市场通常一天内收录。

### 可选：商店截图

在仓库 `package.json` 旁边放 `screenshots.json`：

```json
[
  "assets/screenshot-1.png",
  "assets/screenshot-2.png"
]
```

1–8 张，路径相对该文件，图片必须在仓库里；也接受 GitHub 托管的 https 绝对地址。没有的话，市场会从 README 自动抽图。

## 7. 以后怎么更新

1. 改代码。
2. 升版本（`npm version patch` / `minor` / `major`）。
3. `pnpm pack`，在临时 profile 验证。
4. `npm publish`。
5. `git push` + `git tag vX.Y.Z` + GitHub Release。
6. 如果 URL、描述、分类没变，**不用**改 awesome 条目；npm 版本会被自动识别。只有条目内容变化时才改自己的 YAML。

## 8. 审核与安全注意事项

这个插件会：

- 在本机启动 Unity Editor 桥接，监听 `127.0.0.1:17777`；
- 通过 DSH Host 的 `/dsh-unity-snapshot` 代理转发；
- 读取/写入 Unity 场景参数、对象引用和快照文件。

请在 README 和 `meta.description` 里如实说明：

- 桥接只监听回环地址，但没有额外鉴权；
- 直接模式允许任意来源，Host 代理会拒绝 `Sec-Fetch-Site: cross-site`；
- 应用快照前会写 `DSH_Snapshots/backups`；
- 只恢复仍存在的对象/组件，不会重建被删除的 GameObject。

不要加入混淆代码、安装期脚本、凭据读取或外部上报；市场会人工阅读源码，描述与代码不一致会被打回。

## 9. 最短路径清单

- [ ] 复制发布目录，改 `name` 为 `dsh-unity-snapshot`。
- [ ] 改 `cordis.patch.yml` 的 `name`。
- [ ] 改 `client.js` 的 factory `id`。
- [ ] 删除 `private`，补 `license`、`repository`、`engines`。
- [ ] 加 `LICENSE`；可选加 `assets/icon-180.png` 和 `screenshots.json`。
- [ ] `pnpm pack` + 临时 profile 安装验证。
- [ ] `npm publish`，验证 `dist-tags.latest` 和 `dist.tarball`。
- [ ] GitHub 仓库、`dsh-plugin` topic、Release。
- [ ] 提交 `data/plugins/1BEE123__dsh-unity-snapshot.yml` 一个文件。
- [ ] 合并后确认市场/Discover 可搜到，并用干净 profile 安装一次。

当前这台机器没有 `git` 命令；需要先安装 Git 或 GitHub Desktop，npm 发布则需要你自己的 npm 账号和 2FA。
