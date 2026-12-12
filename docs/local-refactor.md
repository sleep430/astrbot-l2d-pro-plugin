# 本地重构记录

以 98179ed 为起点，客户端更新到 2.0.0，沿用 Bridge 协议 1.0.0 和已有配置格式。保留原来的多窗口、媒体消息、历史记录、语音和桌面感知入口。

## 代码入口

| 功能 | 位置 | 改动 |
| --- | --- | --- |
| 模型管理 | electron/services/models | 分离目录遍历、导入、LPK 解包和表情配置。资源校验通过后再复制，阻止把模型库递归复制进自身。 |
| 模型交互 | src/shared/modelClick.ts、src/utils/cubism/expressionResolver.ts | 统一点击区域、命中与冷却判定，提取表情解析、权重和回归配置。 |
| 桌面播放 | src/windows/composables | 拆分模型待机、表演序列、输入和媒体控制。 |
| 连接管理 | electron/protocol/client.ts、electron/bridge/BridgeConnectionController.ts | 忽略过期连接的回调，复用已连接会话，恢复服务器断开后的自动重试。 |
| 窗口和设置 | src/windows、src/components/StarCompanion.vue | 欢迎页、模型库和标题栏共用角色立绘。优化窄窗口、搜索、保存反馈和参数修改。 |
| 本地运行 | electron/windows/rendererEntry.ts、vite.config.ts | 直接运行时读取本地构建，开发服务器模式仍支持热更新。 |

## 点击交互与发布

- 在模型侧栏单列「点击交互与测试」。读写旧版 live2d_click_interaction_settings，支持按区域 ID 或名称查找绑定。可按 HitArea 排序、推断动作组、匹配表情，也可按头身比例划分。各区域可以覆盖全局优先级、冷却、淡入和回归表情。
- 主窗口接收测试请求后返回实际播放结果和错误。测试管线支持动作、表情、追踪和组合播放。桌面点击与区域测试共用解析和播放逻辑。
- Windows 发布工作流和 package 系列命令从源码构建。scripts/check-bundles.mjs 从 HTML 和主进程入口检查实际引用的模块，避免旧文件掩盖功能遗漏。

## Windows 验证

- 将 ZIP 解压到项目外的临时目录，以新的用户目录启动独立 exe。通过模型导入接口载入 Haru 样例，实测点击头部触发 F05。ParamEyeLSmile 从 0 变成 1，重复点击后仍为 1。回归到 F02 后，该参数恢复为 0，ParamBrowLY 变成 -1。身体测试播放 TapBody[0]。关闭全局点击后再次点击，表情未变化。


- 构建、vue-tsc、改动文件的 ESLint 和 Prettier 检查通过。Vitest 共 38 个测试文件通过，227 项通过，14 项沿用原有跳过设置。这 14 项依赖在 Electron 中加载的 Cubism WASM。
- 在隔离的 Electron 用户目录中检查欢迎页、主窗口、14 个设置页面、设置搜索和窄窗口。用 Cubism 官方样例实际加载模型，读出 42 个参数，测试滑块、全部恢复、动作和表情。样例仅用于本地验证。
- 文件夹和合成 STD2_0 LPK 夹具覆盖导入、路径重写、资源缺失及损坏文件。夹具只含测试文本。
- 用本机模拟 Bridge 验证握手、消息气泡、历史记录和强制断线后的重连。真实 AstrBot 实例、麦克风录音和全屏游戏切换未做端到端测试。
- 本机 Alt+R 已占用。在「设置 → 快捷键」可改用已验证能注册的 Ctrl+Alt+Shift+F10。测试结束时已注销临时组合键。
- 当前工作区的 Windows 全屏检测在 node-window-manager 原生组件不可用时通过 active-win 读取活动窗口。

## 维护

本地启动脚本使用当前目录中的 Electron 和构建产物。拉取新副本后按 README 安装依赖并准备 SDK。修改源码后运行 `pnpm exec vue-tsc --noEmit`、`pnpm exec vitest run` 和 `pnpm run build:vite`。模型文件保存在本地，开发工作区使用 public/models，打包应用使用应用数据目录。
