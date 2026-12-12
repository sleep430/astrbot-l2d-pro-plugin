# AstrBot Live2D Desktop Pro 2.0.0

把 Live2D 角色放到桌面上。点头可以让角色微笑，点身体可以播放动作，几秒后自动切回你喜欢的表情。**本地互动可以离线使用**，接入 AstrBot 后还能聊天、录音和播放多媒体消息。

**[下载 Windows x64 免安装版](https://github.com/sleep430/astrbot-l2d-pro-plugin/releases/download/v2.0.0/AstrBot-Live2D-Pro-2.0.0-Windows-x64.zip)** · [全部下载与更新说明](https://github.com/sleep430/astrbot-l2d-pro-plugin/releases/tag/v2.0.0) · [English](README.en.md)

## 第一次使用

1. 解压完整 ZIP，双击 `AstrBot Live2D Desktop Pro.exe`。保留同目录下的 `resources` 和其他文件。免安装版无需安装 Node.js 或 pnpm。
2. 填写昵称，按 Enter。打开「设置 → 模型 → 模型库」，选择包含 `.model3.json` 的模型文件夹，或导入 Live2DViewerEX 的 `.lpk` 文件。欢迎页的猫耳少女是界面立绘，桌宠使用你自己导入的模型。
3. 载入模型，打开「模型 → 点击交互与测试」，开启「启用点击交互」。按 Ctrl+K 可以直接搜索设置。

## 试试摸头和点身体

下面是一个例子。可选的名称和动作序号取决于模型。

| 想要的效果 | 设置方法 |
| --- | --- |
| 摸头微笑 | 在 Head 区域选择一个微笑表情，动作组选「不触发动作」。 |
| 点身体播放动作 | 在 Body 区域选择 TapBody 或其他动作组，选择有效序号，表情选「不触发表情」。 |
| 3 秒后恢复 | 开启「表情自动回归」，保持时间填 3 秒。回归表情可以选择「模型默认」或指定表情。重复触发会重新计时。 |
| 一直保持表情 | 关闭自动回归，或把保持时间设成 0。 |
| 模型没有 HitArea | 选择「按头部和身体划分」，拖动头部占比滑块。 |

![点击交互与测试页面，左侧绑定头部表情，右侧绑定身体动作](docs/previews/interactions.png)

点区域下方的「测试」可直接预览，页面底部的「测试管线」会列出结果。配置自动保存。如果测试能播放，直接点击却没反应，检查全局和区域开关、鼠标穿透、冷却时间，以及是否命中模型区域。

## 2.0.0 更新

- 欢迎页和模型库使用新的猫耳魔法少女立绘，设置窗口支持搜索和折叠侧栏。[预览欢迎页](docs/previews/welcome.png) · [预览模型库](docs/previews/library.png)
- 点击交互与测试有独立入口。可以为每个区域设置动作、表情、回归目标、优先级、淡入和冷却时间。
- 在「模型参数」中搜索参数 ID 并实时调节。点击「全部恢复」可取消手动覆盖，让动作、表情、视线和口型重新驱动参数。
- 修复连接保存后重复握手、意外断线后未重连、参数名显示异常等问题。发布流程会重新构建源码，并检查点击交互页面和跨窗口接口是否进入构建产物。

## 连接 AstrBot

本仓库提供桌面客户端。要使用聊天功能，请在 AstrBot 服务端安装并启用 [Live2D 适配器](https://github.com/lxfight/astrbot_plugin_live2d_adapter)，再把适配器给出的 WebSocket 地址和令牌填入「设置 → 连接 → Bridge 连接」。如果录音快捷键被占用，可在「高级 → 快捷键」重新注册。

## 功能概览

### 继承自原项目的基础能力

- Live2D 桌面模型渲染，面向 Cubism 3/4 的 `.model3.json` 模型。
- AstrBot WebSocket Bridge 连接，支持 token、资源地址、保持连接和自动重试。
- 文本、图片、音频、视频、Markdown、LaTeX 等富内容展示。
- 主窗口、欢迎页和设置窗口分离。
- 模型库导入、当前模型管理、模型预览、表情测试和模型配置维护。
- `.motion3.json`、`.exp3.json`、`.vtube.json`、`astrbot.live2d.profile.json` 的兼容发现。
- 历史消息、媒体资源、统计概览和本地 SQLite 存储。
- 桌面窗口感知、活动窗口识别、截图能力、游戏/全屏检测。
- 置顶、透明窗口、鼠标穿透、智能穿透和托盘控制。
- 录音输入、全局快捷键、音频播放等待和唇形同步分析。
- 配置导入导出、日志导出、缓存清理、数据占用查看。
- 浅色/深色主题、主题色提取和独立设置窗口钉住。

### Pro 版重点能力

#### 1. Live2DViewerEX `.lpk` 导入

模型导入入口支持两种来源：

- 标准 Live2D 模型文件夹。
- Live2DViewerEX 风格 `.lpk` 文件。

导入 `.lpk` 时，应用会尽量完成以下流程：

1. 识别并读取 `.lpk` 包。
2. 解包或解密常见 LPK 内容。
3. 查找模型入口、动作、表情、纹理和配置文件。
4. 转换为应用内部可识别的 `.model3.json` 模型目录。
5. 交给原有模型导入管线处理。

这意味着很多原本要求使用 Live2DViewerEX 打开的模型包，可以直接尝试导入到本客户端里。

#### 2. Live2DViewerEX 桌面交互兼容

Pro 版会尽量读取 EX 风格配置中的：

- `HitAreas`
- `Motion`
- `Expression`
- `Choices`
- 模型自带动作组和表情文件

当模型配置里存在点击区域时，应用会优先按 HitArea 触发对应动作；如果动作不可直接播放，会尝试从可用动作组中推断最接近的目标。若模型只有表情没有动作，则点击交互会退化为表情触发。

#### 3. 本地桌面点击交互

设置中可以启用桌面点击交互，并配置：

- 全局开关。
- HitArea 模式或头部/身体区域模式。
- 每个区域绑定的动作组、动作序号或表情。
- 动作优先级。
- 冷却时间。
- 表情淡入淡出时间。
- 是否显示点击提示。
- 没有命中 HitArea 时是否回退到头部/身体区域。

这部分的目标是接近 Live2DViewerEX 的桌宠点击体验：点不同区域，触发不同动作或表情。

#### 4. 测试管线

为了避免“配置了但不知道有没有生效”，Pro 版增加了测试入口：

- 点击某个表情可以直接测试触发。
- 点击某个动作可以直接测试播放。
- 点击交互配置可通过测试流程确认是否命中、是否有动作/表情输出。
- 测试结果会尽量给出失败原因，例如没有可执行表情、动作组不存在、HitArea 没有可用配置等。

#### 5. 表情自回归和平滑回归

表情和点击触发后可以配置自动回归：

- 是否启用自动回归。
- x 秒后回归。
- 回归到默认表情，或回归到指定表情。
- 新触发会刷新旧的回归计时。
- 默认回归过渡为平滑插值，避免表情参数瞬间归零造成僵硬感。

如果不指定回归表情，应用会把当前表情参数平滑滑回模型默认值；如果指定回归表情，则会切到指定表情并使用淡入淡出。

## 兼容边界

### Live2D 模型

- 只支持 Cubism 3/4 的 `.model3.json` 模型。
- 不支持 Cubism 2 的 `.model.json` 模型。
- 受 Cubism Core 版本影响，部分较新的 `.moc3` 可能无法加载。
- 模型动作与表情是否可播放，取决于模型资源本身是否包含有效 `.motion3.json` / `.exp3.json`。

### LPK / Live2DViewerEX

`.lpk` 兼容是尽力适配，不等同于完整复刻 Live2DViewerEX：

- 支持常见 LPK 包结构和 EX 风格桌面点击配置。
- 支持从 HitArea 映射动作或表情。
- 支持将可识别资源导入为普通模型目录。
- 不实现 Live2DViewerEX 的全部运行时语义。
- `VarFloats` 等更复杂的 EX 参数逻辑当前不处理。
- 如果 `.lpk` 使用特殊加密、特殊脚本或非标准资源组织，可能需要手动整理后再导入。

### 桌面点击交互

点击交互依赖模型实际提供的 HitArea、动作和表情：

- 模型没有交互动作时，应用无法凭空生成动作。
- 模型只有表情时，点击只能触发表情。
- HitArea 命名不规范时，可能需要在设置中手动绑定。
- 部分模型的动作适配 Live2DViewerEX，但未声明为标准 motion group，此时会尝试推断，但不保证 100% 命中。

## 从源码运行

GitHub 自动生成的 Source code 压缩包供开发使用。只想使用桌宠可直接下载上方 Windows 免安装包。

本地构建使用 Node.js 22.16 和 pnpm 10.28.2。Windows 重建原生依赖时可能需要 Visual Studio Build Tools。

```bash
pnpm install --frozen-lockfile
pnpm run rebuild
pnpm start
```

安装脚本会准备 Cubism Core、Framework 和补丁。依赖就绪后，Windows 也可以双击 [启动桌宠.cmd](启动桌宠.cmd) 运行仓库中的构建。修改源码时运行 `pnpm dev` 开启热更新。

### 测试和构建

```bash
pnpm test
pnpm run build:prepare
```

`build:prepare` 会执行类型检查、Vite 构建和入口校验。Windows 发布工作流使用 `pnpm run package:win` 重新构建，并生成安装程序、便携程序和完整目录 ZIP。

### 打包

```bash
pnpm run package:dir
pnpm run package:win
pnpm run package:mac
pnpm run package:linux
```

以上 package 命令先从当前源码构建，再检查主窗口、设置页和 Electron 跨窗口接口。通过后才打包。底层 pack 命令用于已有构建的 CI 阶段。打包排除用户模型目录。Windows 免安装包包含 Electron、原生运行依赖和本次构建使用的 Cubism Core 运行时，源码仓库不保存 Core 文件。

## 目录结构

```text
src/               渲染进程源码（Vue 3 组件、Pinia stores、窗口入口、工具与类型）
electron/          Electron 主进程与 preload 源码
tests/             Vitest 单元测试
docs/              使用文档
docs-site/         VitePress 文档站源码
scripts/           构建、原生依赖重建、Cubism SDK 拉取与补丁脚本
public/            前端静态资源
resources/         应用图标与打包资源
dist/              Renderer 构建产物（随仓库携带，可直接运行）
dist-electron/     主进程与 preload 构建产物（随仓库携带）
package.json       依赖、脚本与 electron-builder 打包配置
README.md          当前项目说明
NOTICE.md          来源与第三方运行时说明
LICENSE            MIT 许可
```

## 仓库形态说明

本仓库是完整的开发源码工程：

- `src/` 与 `electron/` 保存全部 Vue 3 / TypeScript 开发源码。
- `tests/`、`docs-site/`、构建链配置（Vite / vitest / electron-builder）一并提交。
- `dist/` 与 `dist-electron/` 随仓库提供。安装依赖并准备好 Cubism Core 后可以用 `pnpm start` 运行。
- 不提交 Electron 完整打包产物（安装包、便携包）。

日常开发直接修改 `src/` / `electron/` 并通过 `pnpm run build:vite` 重新生成 `dist/`；如果只想运行或排查线上行为，使用仓库内的构建产物即可。

## Live2D 资源策略

仓库有意排除了以下内容：

- `.model3.json`、`.moc3`、`.motion3.json`、`.exp3.json` 等模型资源。
- 模型纹理、动作、表情、物理和 pose 文件。
- `dist/lib/live2dcubismcore.min.js` 与 `public/lib/live2dcubismcore.min.js`。
- 用户导入模型目录和本地缓存。
- `win-unpacked/`、`app.asar`、安装包、便携包和 `node_modules/`。

这样做是为了避免提交体积过大、授权不清或属于用户私有资产的 L2D 文件。第三方模型、付费模型和 `.lpk` 包请只在你拥有合法授权的前提下使用。

## 和原项目的关系

- 原项目：[lxfight/astrbot-live2d-desktop](https://github.com/lxfight/astrbot-live2d-desktop)
- 本仓库：基于原项目桌面端能力继续改造的 Pro 分支。
- 保留原项目 MIT 许可与来源说明。
- 不包含 Live2D Cubism SDK 本体；Cubism SDK 使用需遵守 Live2D 官方许可。

## 相关项目

- [AstrBot](https://github.com/AstrBotDevs/AstrBot)
- [lxfight/astrbot-live2d-desktop](https://github.com/lxfight/astrbot-live2d-desktop)
- [lxfight/astrbot_plugin_live2d_adapter](https://github.com/lxfight/astrbot_plugin_live2d_adapter)
- [Live2D Cubism SDK](https://www.live2d.com/download/cubism-sdk/)

## License

MIT。原项目版权与许可声明保留在 [LICENSE](./LICENSE) 和 [NOTICE.md](./NOTICE.md) 中。
