var Hy = Object.defineProperty;
var jy = (e, t, n) => t in e ? Hy(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var be = (e, t, n) => jy(e, typeof t != "symbol" ? t + "" : t, n);
import Mn, { app as Pe, screen as ur, shell as Ns, BrowserWindow as Ve, safeStorage as dr, desktopCapturer as Zl, ipcMain as ie, nativeImage as hs, Tray as Gy, Menu as zy, globalShortcut as ir, protocol as Os, dialog as dt, net as Gc, powerMonitor as Mi } from "electron";
import * as _p from "path";
import z from "path";
import nn, { fileURLToPath as Ls, pathToFileURL as zc } from "url";
import ge from "fs";
import { createRequire as Vc } from "module";
import eu from "better-sqlite3";
import St, { createHash as Kc } from "crypto";
import je from "node:fs";
import xe from "node:path";
import Vy from "node:util";
import ks, { EventEmitter as bp } from "events";
import Yc from "https";
import wi from "http";
import Ky from "net";
import Yy from "tls";
import Wt from "stream";
import Fs from "zlib";
import Xy from "buffer";
import Jt from "node:fs/promises";
import Jy from "constants";
import Xc from "util";
import Sp from "assert";
import Us from "child_process";
import Cp from "tty";
import Ei from "os";
import { spawn as Qy } from "node:child_process";
import * as kc from "fs/promises";
import Yt, { unlink as Zy } from "fs/promises";
const ev = "sleep430", tv = { protocol: { version: "1.0.0" }, storage: { userConfig: { userId: "user_id", userName: "user_name", autoUpdateEnabled: "app_auto_update_enabled", screenshotDefaultTarget: "desktop_capture_default_target", screenshotQuality: "desktop_capture_quality", screenshotMaxWidth: "desktop_capture_max_width", connectionSettingsV3: "connection_settings_v3", connectionBehaviorSettingsV1: "connection_behavior_settings_v1", alwaysOnTop: "tray_always_on_top", fullPassThrough: "tray_pass_through_mode", dynamicPassThrough: "desktop_dynamic_pass_through", autoDetectFullscreen: "tray_game_mode" } } }, nv = { appId: "com.astrbot.live2d.desktop" }, Es = {
  author: ev,
  desktopMetadata: tv,
  build: nv
};
function rv(e) {
  const [t] = e.split("<");
  return t.trim();
}
const iv = {
  appId: Es.build.appId,
  authorName: rv(Es.author)
}, tu = Es.desktopMetadata.protocol.version, Pt = Es.desktopMetadata.storage.userConfig;
function sv() {
  return process.platform === "win32" ? ["icon.ico", "icon.png"] : process.platform === "darwin" ? ["icon.icns", "icon.png"] : ["icon.png", "icon.ico"];
}
function uo(e, t) {
  for (const n of t) {
    const r = z.join(e, n);
    if (ge.existsSync(r)) return r;
  }
  return null;
}
function Ms() {
  const e = sv();
  if (Pe.isPackaged) {
    const r = process.resourcesPath, i = uo(r, e);
    if (i) return i;
    const o = z.join(Pe.getAppPath(), "resources"), s = uo(o, e);
    return s || z.join(r, e[0]);
  }
  const t = z.join(process.cwd(), "resources"), n = uo(t, e);
  return n || z.join(t, e[0]);
}
function ov() {
  if (process.platform !== "linux") return "n/a";
  const e = String(process.env.XDG_SESSION_TYPE || "").trim().toLowerCase();
  return e === "x11" || e === "wayland" ? e : process.env.WAYLAND_DISPLAY ? "wayland" : process.env.DISPLAY ? "x11" : "unknown";
}
function av(e, t) {
  return e === "win32" ? process.arch === "arm64" ? {
    supported: !1,
    mode: "disabled",
    reason: "Windows ARM64 暂不支持稳定的原生全屏窗口检测"
  } : {
    supported: !0,
    mode: "native-window-manager"
  } : e === "darwin" ? {
    supported: !0,
    mode: "active-window-heuristic"
  } : e === "linux" ? t === "wayland" ? {
    supported: !1,
    mode: "disabled",
    reason: "Wayland 会话下无法稳定获取活跃窗口边界"
  } : {
    supported: !0,
    mode: "active-window-heuristic"
  } : {
    supported: !1,
    mode: "disabled",
    reason: "当前平台未实现自动检测全屏应用"
  };
}
const nu = ov(), Bi = process.platform, cv = {
  platform: Bi,
  linuxSessionType: nu,
  mousePassthroughForward: Bi !== "linux",
  alwaysOnTopLevel: Bi === "darwin" ? "screen-saver" : "default",
  gameMode: av(Bi, nu)
};
function Jc() {
  return cv;
}
const lv = Vc(import.meta.url);
let fo = null, ru = !1;
function uv() {
  const e = process.platform, t = process.arch, n = "node-active-win.node", r = Pe.getAppPath(), i = r.replace("app.asar", "app.asar.unpacked"), o = [9, 6].flatMap(
    (s) => [.../* @__PURE__ */ new Set([i, r])].map(
      (a) => z.join(
        a,
        "node_modules",
        "active-win",
        "lib",
        "binding",
        `napi-${s}-${e}-unknown-${t}`,
        n
      )
    )
  );
  for (const s of o)
    try {
      if (ge.existsSync(s)) return s;
    } catch {
    }
  return null;
}
function dv() {
  if (ru) return fo;
  ru = !0;
  const e = uv();
  if (!e)
    return console.warn("[active-win] native binding 未找到，窗口检测不可用"), null;
  try {
    fo = lv(e), console.log("[active-win] native binding 加载成功:", e);
  } catch (t) {
    console.warn("[active-win] native binding 加载失败:", t);
  }
  return fo;
}
async function fv() {
  const e = dv();
  if (e != null && e.getActiveWindow)
    try {
      return e.getActiveWindow();
    } catch {
      return;
    }
}
async function Tp() {
  try {
    return await fv() ?? null;
  } catch {
    return null;
  }
}
const hv = Vc(import.meta.url), Ln = Jc();
let pi = !1, ps = null, rr = !1, ho = null, iu = !1, su = !1, Mt = null;
const pv = /* @__PURE__ */ new Set(["qq", "腾讯qq", "wechat", "weixin", "微信", "tim"]), mv = ["qq.exe", "wechat.exe", "weixin.exe", "tim.exe"], gv = [
  "截图工具覆盖",
  "Snipping Tool",
  "Snip & Sketch",
  "Screenshot",
  "QQ Screenshot",
  "Xbox Game Bar",
  "NVIDIA GeForce Overlay",
  "GameViewer",
  "Windows 默认锁屏界面",
  "锁屏",
  "Lock Screen",
  "LockApp",
  "ScreenClippingHost",
  "screen clipping"
];
function _s(e) {
  return String(e || "").trim().toLowerCase();
}
function Rp(e, t, n, r, i) {
  const o = _s(e).replace(/\s+/g, "");
  if (!pv.has(o))
    return !1;
  const s = _s(t);
  if (s && !mv.some((d) => s.includes(d)))
    return !1;
  const a = Math.abs(n.x) <= 2 && Math.abs(n.y) <= 2, c = Math.abs(n.width - r) <= 2 && Math.abs(n.height - i) <= 2;
  return a && c;
}
function Ap(e) {
  const t = _s(e);
  return gv.some((n) => {
    const r = _s(n);
    return t === r || t.includes(r);
  });
}
function Qc() {
  if (Ln.platform !== "win32") return null;
  if (iu) return ho;
  iu = !0;
  try {
    const { windowManager: e } = hv("node-window-manager");
    return ho = e, ho;
  } catch (e) {
    return console.warn(
      "[自动检测全屏] 使用活动窗口检测:",
      e instanceof Error ? e.message : String(e)
    ), null;
  }
}
function yv() {
  try {
    const e = bt();
    if (!e) return !1;
    const t = Qc();
    if (!t) return !1;
    const n = ur.getPrimaryDisplay(), r = n.bounds.width, i = n.bounds.height, o = t.getActiveWindow();
    if (!o)
      return !1;
    const s = o.getTitle(), a = String(o.path || "");
    if (s === "Program Manager" || s === "" || s === "Windows Shell Experience Host" || Ap(s))
      return !1;
    const c = e.getTitle();
    if (c && s.includes(c) || s.includes("DevTools"))
      return !1;
    const d = o.getBounds(), l = d.width >= r - 20 && d.height >= i - 20 && d.x <= 10 && d.y <= 10;
    return l && Rp(s, a, d, r, i) ? (console.log("[自动检测全屏] 忽略聊天软件截图覆盖层:", {
      title: s,
      processPath: a,
      bounds: d
    }), !1) : l ? (console.log("[自动检测全屏] 检测到全屏应用:", {
      title: s,
      bounds: d,
      screen: { width: r, height: i }
    }), !0) : !1;
  } catch (e) {
    return console.error("[自动检测全屏] 检测失败:", e), !1;
  }
}
async function vv() {
  var e;
  try {
    const t = bt();
    if (!t) return !1;
    const n = await Tp();
    if (!(n != null && n.bounds)) return !1;
    const r = String(n.title || "").trim();
    if (!r || Ap(r)) return !1;
    const i = t.getTitle();
    if (i && r.includes(i) || r.includes("DevTools"))
      return !1;
    const o = n.bounds, s = {
      x: Math.round(o.x + o.width / 2),
      y: Math.round(o.y + o.height / 2)
    }, c = ur.getDisplayNearestPoint(s).bounds;
    if (Rp(
      r,
      String(((e = n.owner) == null ? void 0 : e.path) || ""),
      o,
      c.width,
      c.height
    ))
      return !1;
    const d = Math.abs(o.x - c.x) <= 16 && Math.abs(o.y - c.y) <= 16, l = Math.abs(o.width - c.width) <= 32 && Math.abs(o.height - c.height) <= 32;
    return d && l;
  } catch (t) {
    return console.error("[自动检测全屏] 活跃窗口检测失败:", t), !1;
  }
}
async function wv() {
  return Ln.gameMode.supported ? Ln.gameMode.mode === "native-window-manager" && Qc() ? yv() : vv() : (!su && Ln.gameMode.reason && (console.warn(`[自动检测全屏] 当前平台不支持: ${Ln.gameMode.reason}`), su = !0), !1);
}
async function ou() {
  if (!pi || !bt()) return;
  const t = await wv();
  t && !rr ? (console.log("[自动检测全屏] 检测到全屏应用，隐藏模型"), rr = !0, Mt == null || Mt(!0)) : !t && rr && (console.log("[自动检测全屏] 全屏应用已退出，显示模型"), rr = !1, Mt == null || Mt(!1));
}
function Ev() {
  pi || Ln.gameMode.supported && (console.log("[自动检测全屏] 已启用"), pi = !0, Ln.gameMode.mode === "native-window-manager" && Qc(), ou(), ps = setInterval(() => {
    ou();
  }, 2e3));
}
function au() {
  pi && (console.log("[自动检测全屏] 已禁用"), pi = !1, ps && (clearInterval(ps), ps = null), rr && (rr = !1, Mt == null || Mt(!1)));
}
function _v(e) {
  Mt = e;
}
function Pp(e) {
  switch (String(e || "").trim().toLowerCase()) {
    case "incoming":
    case "output":
      return "incoming";
    case "outgoing":
    case "input":
      return "outgoing";
    default:
      return null;
  }
}
const bv = 3;
function Sv(e) {
  return String(e || "").trim().replace(/\s+/g, " ");
}
function Cv(e) {
  return e.replace(/"/g, '""');
}
function Tv(e) {
  const t = Sv(e);
  return t ? t.length >= bv ? {
    clause: " AND id IN (SELECT rowid FROM messages_fts WHERE messages_fts MATCH ?)",
    params: [`"${Cv(t)}"`]
  } : {
    clause: " AND raw_text LIKE ?",
    params: [`%${t}%`]
  } : { clause: "", params: [] };
}
function Rv(e) {
  const t = z.dirname(e);
  return z.join(t, "build", "Release", "better_sqlite3.node").replace(/([\\/])app\.asar([\\/])/, "$1app.asar.unpacked$2");
}
let po = null, $i = null, cu = !1;
function Av(e) {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  return t ? xe.resolve(t) : null;
}
function Pv() {
  return po || (po = xe.resolve(Pe.getPath("userData"))), po;
}
function Iv(e) {
  const t = xe.resolve(e.originalUserDataPath), n = Av(e.portableExecutableDir), r = e.isPackaged ? n || (e.hasPortableMarker ? xe.dirname(xe.resolve(e.exePath)) : null) : null, i = e.isPackaged ? r ? "portable" : "installed" : "development";
  return {
    mode: i,
    isPortable: i === "portable",
    portableBaseDir: r,
    originalUserDataPath: t,
    resolvedUserDataPath: i === "portable" ? xe.join(r, "data") : t
  };
}
function Bs() {
  if ($i)
    return $i;
  const e = Pe.getPath("exe"), t = xe.dirname(e);
  return $i = Iv({
    isPackaged: Pe.isPackaged,
    originalUserDataPath: Pv(),
    exePath: e,
    portableExecutableDir: process.env.PORTABLE_EXECUTABLE_DIR,
    hasPortableMarker: je.existsSync(xe.join(t, "portable.txt"))
  }), $i;
}
function Dv() {
  const e = Bs();
  return cu || !e.isPortable || (je.mkdirSync(e.resolvedUserDataPath, { recursive: !0 }), Pe.setPath("userData", e.resolvedUserDataPath), Pe.setPath("sessionData", e.resolvedUserDataPath), cu = !0), e;
}
function xv() {
  return Bs().resolvedUserDataPath;
}
function Bn() {
  return xv();
}
const Nv = {
  "params.refresh": "刷新",
  "params.resetAll": "全部恢复",
  "params.reset": "恢复",
  "params.search": "搜索参数 ID",
  "params.default": "默认",
  "params.active": "实时覆盖中",
  "params.writeFailed": "无法修改模型参数",
  "params.failed": "无法读取模型参数",
  "settings.menu.model.pipeline": "点击交互与测试",
  "settings.page.model.pipeline.desc": "配置部位、表情回归和动作，测试当前桌宠的实际响应。",
  "click.precise": "按模型区域 · HitArea",
  "click.zones": "按头部和身体划分",
  "click.fallbackZones": "未命中时按头部和身体划分",
  "click.noAreas": "模型没有声明 HitArea，可以直接配置头部和身体。",
  "click.return": "回归表情",
  "click.neutral": "模型默认",
  "click.inherit": "跟随全局",
  "click.overrides": "单独设置优先级、冷却和淡入",
  "click.useModel": "恢复自动识别",
  "click.suite": "测试管线",
  "click.tracking": "视线追踪",
  "click.perform": "组合表演",
  "click.runAll": "运行完整测试",
  "click.results": "测试结果",
  "click.clear": "清除记录",
  "click.summary": "{areas} 个区域 · {motions} 个动作 · {expressions} 个表情",
  "click.missingArea": "当前模型找不到这个点击区域",
  "click.invalidMotion": "动作不存在或未加载，{name}",
  "click.invalidExpression": "表情不存在或未加载，{name}",
  "click.noBinding": "区域已停用或没有可执行的动作和表情",
  "click.title": "桌面点击交互",
  "click.desc": "更改自动保存。关闭桌面点击时，仍可用测试按钮预览。",
  "click.head": "头部",
  "click.body": "身体",
  "click.triggered": "已触发{zone}互动",
  "click.enabled": "启用点击交互",
  "click.fallbackToFirst": "未配置时使用首个动作和表情",
  "click.showToast": "显示触发提示",
  "click.cooldownMs": "冷却时间",
  "click.fadeMs": "表情淡入",
  "click.priority": "动作优先级",
  "click.expressionAutoReturnEnabled": "表情自动回归",
  "click.expressionAutoReturnSeconds": "保持时间",
  "click.expressionReturnFadeMs": "回归淡出",
  "click.ratio": "头部占比",
  "click.motion": "动作组",
  "click.index": "动作序号",
  "click.expression": "表情",
  "click.preview": "测试{zone}",
  "click.empty": "请先选择动作或表情",
  "click.noMotion": "不触发动作",
  "click.noExpression": "不触发表情",
  "main.input.removeImage": "移除图片",
  "settings.connection.bridge.unsaved": "有未保存的更改",
  "settings.connection.bridge.saved": "配置已保存",
  "settings.connection.bridge.endpoint": "连接地址与认证",
  "settings.connection.bridge.resourceHelp": "只在媒体服务单独部署时填写，留空将沿用连接配置。",
  // Main window — empty state
  "main.empty.title": "欢迎使用 AstrBot Live2D",
  "main.empty.subtitle": "还没有导入模型，请先导入一个 Live2D 模型",
  "main.empty.import": "导入模型",
  "main.empty.settings": "或者在设置中管理模型",
  // Main window — status toasts
  "main.status.connected": "已连接到服务器",
  "main.status.disconnected": "已断开连接",
  "main.status.suspended": "系统挂起，连接已暂停",
  "main.status.modelLoaded": "模型加载成功",
  "main.status.modelImportSuccess": "模型导入成功",
  "main.status.modelLoadFailed": "模型加载失败: {message}",
  "main.status.modelImportFailed": "导入模型失败: {message}",
  "main.status.modelInfoParseFailed": "解析模型资源失败",
  "main.status.connectionError": "连接错误: {message}",
  // Main window — retry
  "main.retry.hint": "连接已断开，{seconds} 秒后自动重试（第 {attempt} 次）",
  "main.retry.waiting": "连接已断开，等待自动重试",
  // Main window — recording
  "main.recording.indicator": "正在录音... {duration}s",
  "main.recording.hintShortcut": "再次按下快捷键停止",
  "main.recording.hintManual": "点击麦克风按钮停止",
  "main.recording.short": "录音时间太短",
  "main.recording.notConnected": "未连接到服务器",
  "main.recording.failed": "录音失败: {message}",
  "main.recording.notSupported": "您的浏览器不支持录音功能",
  "main.recording.sendFailed": "发送失败: {message}",
  "main.recording.stopFailed": "停止录音失败: {message}",
  "main.recording.sending": "正在发送语音...",
  "main.recording.sent": "语音已发送",
  "main.recording.voiceMessage": "[语音消息]",
  // Main window — input
  "main.input.placeholder": "输入消息... (Ctrl+V 粘贴)",
  "main.input.send": "发送",
  "main.input.sendImage": "发送图片",
  "main.input.holdToRecord": "按住录音",
  "main.input.clickToRecord": "点击录音",
  "main.input.clickToStop": "点击停止",
  "main.input.sendingFailed": "发送失败: {message}",
  "main.input.sent": "消息已发送",
  "main.input.imageTooLarge": "图片大小不能超过 {max}MB",
  "main.input.processingImage": "正在处理图片...",
  "main.input.notConnected": "未连接到服务器",
  // Main window — model
  "main.model.folderFailed": "选择文件夹失败: {message}",
  "main.model.multiFileDetected": "检测到多个模型文件，已自动选择：{file}",
  "main.model.compatibilityWarning": "模型存在兼容或可降级资源告警：{warnings}",
  // Main window — platform
  "main.platform.waylandWarning": "当前为 Linux Wayland 会话：智能穿透与自动检测全屏应用不可用。",
  "main.platform.linuxWarning": "当前为 Linux 会话：智能穿透不可用，自动更新需手动下载。",
  // Main window — misc
  "main.defaultUserName": "桌面用户",
  "main.imageAlt": "AstrBot 消息图片",
  "main.performSequence": "[表演序列]",
  "main.serverUser": "服务器",
  // Radial menu
  "menu.history": "历史",
  "menu.settings": "设置",
  "menu.talk": "对话",
  "menu.resetPosition": "重置位置",
  // Settings menu
  "settings.menu.connection": "连接",
  "settings.menu.connection.bridge": "Bridge 连接",
  "settings.menu.connection.connectionBehavior": "连接行为",
  "settings.menu.connection.workspace": "工作区状态",
  "settings.menu.model": "模型",
  "settings.menu.model.current": "当前模型",
  "settings.menu.model.parameters": "模型参数",
  "settings.menu.model.library": "模型库",
  "settings.menu.model.config": "别名配置",
  "settings.menu.history": "历史",
  "settings.menu.history.messages": "消息列表",
  "settings.menu.history.statistics": "统计概览",
  "settings.menu.advanced": "高级",
  "settings.menu.advanced.behavior": "行为配置",
  "settings.menu.advanced.shortcut": "快捷键",
  "settings.menu.advanced.windowWatcher": "窗口监听",
  "settings.menu.advanced.data": "数据管理",
  "settings.menu.about": "关于",
  "settings.menu.about.info": "关于",
  "settings.menu.groupLabel.connection": "连接",
  "settings.menu.groupLabel.model": "模型",
  "settings.menu.groupLabel.history": "历史",
  "settings.menu.groupLabel.advanced": "高级",
  "settings.menu.groupLabel.about": "关于",
  "settings.sidebar.collapse": "收起侧栏",
  "settings.sidebar.expand": "展开侧栏",
  "settings.sidebar.connected": "已连接",
  "settings.sidebar.disconnected": "未连接",
  "settings.search.placeholder": "搜索设置",
  "settings.search.noResults": "没有匹配的设置项",
  "settings.quickMenu.title": "语言与外观",
  "settings.section.loadFailed": "分区加载失败",
  "settings.section.retry": "重试",
  "settings.page.connection.bridge.desc": "配置 WebSocket 与令牌，与 AstrBot 适配器保持实时通信。",
  "settings.page.connection.connectionBehavior.desc": "自动连接、重试与握手超时等行为。",
  "settings.page.connection.workspace.desc": "当前会话、用户与工作区运行状态一览。",
  "settings.page.model.current.desc": "当前加载模型、行为参数与主题色。",
  "settings.page.model.library.desc": "导入与管理本地模型库。",
  "settings.page.model.config.desc": "配置模型动作和表情的别名，用于 LLM 控制。",
  "settings.page.model.library.selectHint": "在左侧选择一个模型查看详情与操作。",
  "settings.model.library.previewLoading": "正在加载预览…",
  "settings.model.library.previewFailed": "预览加载失败",
  "settings.model.library.previewSelect": "选择左侧模型以预览 Live2D",
  "settings.page.history.messages.desc": "浏览与搜索本地消息历史。",
  "settings.page.history.statistics.desc": "消息趋势与活跃时段统计。",
  "settings.page.advanced.behavior.desc": "桌面交互、录制、气泡与截图等行为。",
  "settings.page.advanced.shortcut.desc": "全局录音快捷键与时长限制。",
  "settings.page.advanced.windowWatcher.desc": "窗口焦点与应用切换监听配置。",
  "settings.page.advanced.data.desc": "日志、缓存、配置导入导出与重置。",
  "settings.page.about.info.desc": "版本、语言、外观与相关链接。",
  "settings.connection.bridge.asideTitle": "说明",
  "settings.connection.bridge.copyUrl": "复制服务器地址",
  "settings.connection.bridge.copyUrlSuccess": "已复制到剪贴板",
  "settings.connection.bridge.copyUrlFailed": "复制失败",
  "settings.appearance.colorScheme": "外观",
  "settings.appearance.colorScheme.light": "浅色",
  "settings.appearance.colorScheme.dark": "深色",
  "settings.appearance.colorScheme.system": "跟随系统",
  "settings.about.heroSubtitle": "桌面 Live2D 客户端 · 与 AstrBot 生态协同",
  "settings.about.protocolVersion": "协议 {version}",
  // Settings titlebar
  "settings.titlebar.title": "设置",
  "settings.titlebar.minimize": "最小化",
  "settings.titlebar.maximize": "最大化",
  "settings.titlebar.restore": "还原",
  "settings.titlebar.close": "关闭",
  "settings.titlebar.pin": "固定窗口",
  "settings.titlebar.unpin": "取消固定",
  // Welcome window
  "welcome.greeting": "初次见面，请多关照～",
  "welcome.subtitle": "以后，我就在桌面上陪你啦。",
  "welcome.formTitle": "该怎么称呼你呢？",
  "welcome.formHint": "告诉我你的昵称，开启旅程 ✦",
  "welcome.placeholder": "输入昵称",
  "welcome.submit": "开始陪伴",
  "welcome.submitting": "正在为你准备小窝...",
  "welcome.error": "呜呜，设置失败了，请稍后再试～",
  "welcome.enterHint": "按 Enter 也可以继续",
  "welcome.close": "关闭",
  // Media player
  "media.close": "关闭",
  "media.imageAlt": "表演图片",
  "media.clickToClose": "点击空白区域也可关闭",
  "media.audioLoadFailed": "音频资源加载失败",
  "media.audioLoadAborted": "音频资源加载被中止",
  "media.audioLoadTimeout": "音频资源加载超时 ({ms}ms)",
  "media.audioUrlInvalid": "音频资源地址不可用",
  // Expression types
  "expression.group.basic": "基础",
  "expression.group.emotion": "情绪",
  "expression.group.state": "状态",
  "expression.group.effect": "效果",
  "expression.neutral": "中性",
  "expression.happy": "开心",
  "expression.sad": "难过",
  "expression.angry": "生气",
  "expression.surprised": "惊讶",
  "expression.thinking": "思考/困惑",
  "expression.tired": "疲惫/困倦",
  "expression.disgusted": "厌恶/嫌弃",
  "expression.playful": "俏皮",
  "expression.special": "特殊效果",
  "expression.anxious": "紧张/害怕",
  "expression.blush": "脸红/害羞",
  "expression.sweat": "流汗",
  "expression.speaking": "说话",
  // Bridge validation
  "validation.urlRequired": "服务器地址不能为空",
  "validation.urlInvalid": "服务器地址格式无效，请填写完整的 WebSocket 地址",
  "validation.urlProtocol": "服务器地址必须使用 ws 或 wss 协议",
  "validation.tokenRequired": "认证密钥不能为空，请在设置中填写后再连接",
  // Toasts — Connection
  "toast.connectionSaved": "连接配置已保存",
  "toast.connectionSaveFailed": "保存失败: {error}",
  "toast.connectRequested": "连接请求已提交",
  "toast.connectFailed": "连接失败: {error}",
  "toast.disconnected": "已断开连接",
  "toast.disconnectFailed": "断开失败: {error}",
  "toast.connectionConfigStale": "连接配置已被其他窗口更新，已自动同步最新配置",
  // Toasts — Model
  "toast.modelImported": "模型导入成功",
  "toast.modelDeleted": "模型已删除",
  "toast.modelLoadSent": "模型加载指令已发送，实际结果以主窗口提示为准",
  "toast.modelReloadSent": "模型已删除，当前模型已重新加载",
  "toast.modelDeleteFailed": "删除失败: {error}",
  "toast.modelListFailed": "加载模型列表失败",
  "toast.modelExpressionReadFailed": "读取表情类型失败",
  // Toasts — Expression
  "toast.expressionSaved": "表情类型已保存，正在重新加载当前模型",
  "toast.expressionSaveFailed": "保存表情类型失败: {error}",
  // Toasts — Shortcut
  "toast.shortcutRegistered": "快捷键注册成功",
  "toast.shortcutRegisterFailed": "注册失败: {error}",
  "toast.shortcutCleared": "快捷键已清除",
  "toast.shortcutNotSet": "请先设置快捷键",
  // Toasts — Watcher
  "toast.watcherConfigSaved": "窗口监听配置已保存",
  "toast.watcherConfigSaveFailed": "保存失败: {error}",
  "toast.watcherConfigReset": "窗口监听配置已重置",
  "toast.watcherConfigResetFailed": "重置失败: {error}",
  // Toasts — History
  "toast.historyCleared": "历史记录已清空",
  "toast.historyClearFailed": "清空失败: {error}",
  "toast.historyLoadedFailed": "加载历史记录失败",
  "toast.historyStatsFailed": "加载统计数据失败",
  "toast.fileResourceUnavailable": "文件资源不可用",
  "toast.fileOpenFailed": "打开文件失败: {error}",
  "toast.fileDownloadFailed": "下载文件失败: {error}",
  "toast.fileSaved": "文件已开始保存",
  "toast.historyRefreshed": "已刷新",
  // Toasts — Maintenance
  "toast.logDirOpened": "已打开日志目录: {path}",
  "toast.logDirOpenFailed": "打开日志目录失败: {error}",
  "toast.logExported": "已导出 {count} 个日志文件: {path}",
  "toast.logExportFailed": "导出日志失败: {error}",
  "toast.cacheCleared": "缓存已清除",
  "toast.settingsReset": "设置已重置",
  "toast.settingsResetFailed": "重置失败: {error}",
  "toast.cubismCoreDownloadSuccess": "Live2D SDK 下载成功",
  "toast.cubismCoreDownloadFailed": "Live2D SDK 下载失败: {error}",
  "toast.cubismCoreAlreadyExists": "Live2D SDK 已存在，无需下载",
  // Toasts — About/Update
  "toast.aboutSaveFailed": "保存失败: {error}",
  "toast.updateCheckFailed": "检查更新失败: {error}",
  "toast.updateInstallFailed": "安装更新失败: {error}",
  // Dialogs — generic
  "dialog.confirm": "确定",
  "dialog.cancel": "取消",
  "dialog.retry": "重试",
  // Settings — About
  "settings.about.title": "关于",
  "settings.about.appName": "应用名称",
  "settings.about.version": "版本",
  "settings.about.updateStatus": "更新状态",
  "settings.about.autoCheckUpdate": "自动检查更新",
  "settings.about.author": "作者",
  "settings.about.language": "语言",
  "settings.about.specialThanks": "特别鸣谢",
  "settings.about.sponsorDesc": "为本项目提供了大量的 AI Token 支持，助力开发进程",
  "settings.about.relatedProjects": "相关项目",
  "settings.about.projectRepo": "本项目仓库",
  "settings.about.adapterPlugin": "平台适配器插件",
  "settings.about.enabled": "已启用",
  "settings.about.disabled": "已关闭",
  "settings.about.autoCheckDesc": "启用后，每次启动时会自动检查是否有新版本。关闭后不会在启动时自动检查更新，但仍可手动检查。",
  "settings.about.checkUpdate": "检查更新",
  "settings.about.restartAndInstall": "重启并安装",
  "settings.about.poweredBy": "Powered by Live2D",
  // Settings — About (extra)
  "settings.about.updateStatusUnknown": "更新状态未知",
  // Settings — Connection bridge
  "settings.connection.bridge.serverUrl": "服务器地址",
  "settings.connection.bridge.token": "认证令牌",
  "settings.connection.bridge.tokenPlaceholder": "必填，需与 AstrBot 适配器 auth_token 一致",
  "settings.connection.bridge.saveConfig": "保存连接配置",
  "settings.connection.bridge.saveAndConnect": "保存并连接",
  "settings.connection.bridge.connect": "连接服务器",
  "settings.connection.bridge.connected": "已连接",
  "settings.connection.bridge.disconnect": "断开连接",
  "settings.connection.bridge.resourceService": "资源服务",
  "settings.connection.bridge.resourceServerUrl": "资源服务地址",
  "settings.connection.bridge.resourceServerUrlPlaceholder": "留空时自动跟随连接地址",
  "settings.connection.bridge.resourcePath": "资源路径",
  "settings.connection.bridge.resourcePathPlaceholder": "默认沿用握手路径或 /resources",
  "settings.connection.bridge.resourceToken": "资源访问令牌",
  "settings.connection.bridge.resourceTokenPlaceholder": "留空时复用 WebSocket 认证令牌",
  // Settings — Connection behavior
  "settings.connection.behavior.title": "连接行为",
  "settings.connection.behavior.autoConnectOnAppLaunch": "启动时自动连接",
  "settings.connection.behavior.autoConnectOnAppLaunchDesc": "应用启动时自动连接到服务器。关闭后需手动点击连接。",
  "settings.connection.behavior.resumeDesiredConnectionOnWake": "唤醒后恢复连接",
  "settings.connection.behavior.resumeDesiredConnectionOnWakeDesc": "系统从休眠唤醒后，自动恢复之前的连接状态。",
  "settings.connection.behavior.retryEnabled": "启用自动重试",
  "settings.connection.behavior.retryEnabledDesc": "连接失败或断开后，自动按指数退避策略重试连接。",
  "settings.connection.behavior.retryBaseDelayMs": "基础重试延迟",
  "settings.connection.behavior.retryBaseDelayMsDesc": "首次重试的延迟时间。后续重试会逐渐增加延迟（指数退避）。",
  "settings.connection.behavior.retryMaxDelayMs": "最大重试延迟",
  "settings.connection.behavior.retryMaxDelayMsDesc": "重试延迟的上限，防止延迟时间无限增长。",
  "settings.connection.behavior.retryMaxAttempts": "最大重试次数",
  "settings.connection.behavior.retryMaxAttemptsDesc": '达到此次数后停止重试。设为"不限"则一直重试直到成功或手动停止。',
  "settings.connection.behavior.handshakeTimeoutMs": "握手超时时间",
  "settings.connection.behavior.handshakeTimeoutMsDesc": "建立 WebSocket 连接后，等待握手完成的最长时间。",
  "settings.connection.behavior.unlimited": "不限",
  "settings.connection.behavior.limited": "限制",
  "settings.connection.behavior.reset": "重置",
  "settings.connection.behavior.save": "保存连接行为设置",
  "settings.connection.behavior.cancel": "取消更改",
  "settings.connection.behavior.saveSuccess": "连接行为设置已保存",
  "settings.connection.behavior.saveFailed": "保存失败: {error}",
  // Settings — Connection status
  "settings.connection.status.connecting": "正在建立连接",
  "settings.connection.status.handshaking": "正在握手",
  "settings.connection.status.online": "在线",
  "settings.connection.status.waitingRetry": "等待重试（第 {attempt} 次）",
  "settings.connection.status.waiting": "等待重试",
  "settings.connection.status.suspended": "系统挂起中",
  "settings.connection.status.connectionFailed": "连接失败",
  "settings.connection.status.offline": "离线",
  // Settings — Connection workspace
  "settings.connection.workspace.connectionStatus": "连接状态",
  "settings.connection.workspace.desiredState": "期望状态",
  "settings.connection.workspace.keepConnected": "保持连接",
  "settings.connection.workspace.keepDisconnected": "保持断开",
  "settings.connection.workspace.userId": "用户 ID",
  "settings.connection.workspace.notAssigned": "尚未分配",
  "settings.connection.workspace.sessionId": "会话 ID",
  "settings.connection.workspace.notEstablished": "尚未建立",
  "settings.connection.workspace.resourceBaseUrl": "资源地址",
  "settings.connection.workspace.autoFollow": "自动跟随",
  "settings.connection.workspace.resourcePath": "资源路径",
  // Settings — Connection misc
  "settings.connection.initFailed": "连接配置初始化失败",
  "settings.connection.settingsStaleWarning": "检测到其他窗口更新了连接配置，请先保存或放弃当前修改后再同步",
  "settings.connection.resetFailed": "连接配置重置失败: {error}",
  // Settings — Model
  "settings.model.status.inUse": "使用中",
  "settings.model.status.notLoaded": "未加载",
  "settings.model.currentModel": "当前模型",
  "settings.model.noModelLoaded": "尚未加载模型",
  "settings.model.notLoadedWarn": "当前未加载模型",
  "settings.model.expressionReloadFailed": "表情类型已保存，但重新加载模型失败: {error}",
  // Settings — Advanced / Platform
  "settings.advanced.platform.unknown": "未知",
  "settings.advanced.platform.gameModeUnavailable": "不可用（{reason}）",
  "settings.advanced.platform.gameModeNative": "可用（原生窗口管理器）",
  "settings.advanced.platform.gameModeHeuristic": "可用（活跃窗口启发式）",
  "settings.advanced.platform.passThroughSupported": "支持",
  "settings.advanced.platform.passThroughUnsupported": "不支持（当前平台无法稳定转发鼠标事件）",
  "settings.advanced.platform.waylandNotice": "Wayland 会话下智能穿透与自动检测全屏应用不可用；建议在支持 X11 的环境中使用以获得更完整体验。",
  "settings.advanced.platform.linuxNotice": "Linux 会话下智能穿透不可用，自动更新需通过 Releases 手动下载。",
  "settings.advanced.platform.win32GameModeDisabled": "当前 Windows 平台已关闭自动检测全屏应用：{reason}",
  // Settings — History
  "settings.history.direction.outgoing": "发送",
  "settings.history.direction.incoming": "接收",
  "settings.history.clearTitle": "清空历史记录",
  "settings.history.clearContent": "确定要清空所有历史记录吗？此操作不可恢复！",
  // Settings — Maintenance
  "settings.maintenance.clearCacheTitle": "清除缓存",
  "settings.maintenance.clearCacheContent": "确定要清除所有缓存数据吗？",
  "settings.maintenance.resetSettingsTitle": "重置设置",
  "settings.maintenance.resetSettingsContent": "确定要重置所有设置吗？此操作不可恢复！",
  // Tray
  "tray.showMain": "显示主窗口",
  "tray.settings": "设置",
  "tray.history": "历史记录",
  "tray.quit": "退出",
  "tray.status.connected": "已连接",
  "tray.status.connecting": "正在连接...",
  "tray.status.handshaking": "正在握手...",
  "tray.status.waiting": "等待重连",
  "tray.status.retrying": "重连中...{seconds}s（第{attempt}次）",
  "tray.status.suspended": "已挂起",
  "tray.status.error": "连接错误",
  "tray.status.offline": "离线",
  // Updater status
  "updater.notChecked": "未检查更新",
  "updater.checking": "正在检查更新...",
  "updater.manualChecking": "正在手动检查更新...",
  "updater.alreadyChecking": "正在检查更新，请稍候",
  "updater.autoUpdateEnabled": "自动更新已启用",
  "updater.autoCheckDisabled": "自动检查更新已关闭，可手动检查更新",
  "updater.upToDate": "当前已是最新版本",
  "updater.newVersionFound": "发现新版本 {version}，正在下载更新",
  "updater.newVersionManual": "发现新版本 {version}，可手动下载",
  "updater.downloading": "正在下载更新：{percent}%",
  "updater.downloadedWaitReplace": "新版本 {version} 已下载完成，等待替换",
  "updater.downloadedWaitInstall": "新版本 {version} 已下载完成，等待安装",
  "updater.downloadComplete": "新版本 {version} 已下载完成",
  "updater.error": "自动更新异常: {message}",
  "updater.checkFailed": "检查更新失败: {message}",
  // Updater dialog
  "updater.dialog.newVersionTitle": "发现新版本",
  "updater.dialog.updateFailedTitle": "更新失败",
  "updater.dialog.installPromptPortable": "是否现在关闭应用并替换便携版更新？",
  "updater.dialog.installPromptRegular": "是否现在重启并安装更新？",
  "updater.dialog.installNowPortable": "立即替换",
  "updater.dialog.installNowRegular": "立即安装",
  "updater.dialog.later": "稍后",
  "updater.checkInitiated": "已发起更新检查",
  "updater.noInstalledDownload": "当前没有可安装的已下载更新",
  "updater.restartInstall": "正在重启并安装更新",
  "updater.closingReplace": "正在关闭应用并替换便携版更新",
  "updater.portableReplaceFailed": "启动便携版更新失败: {message}",
  // Updater disabled reasons
  "updater.disabled.dev": "开发环境不启用自动更新",
  "updater.disabled.platform": "当前平台暂不支持自动更新",
  "updater.disabled.noConfig": "缺少自动更新配置文件（app-update.yml）",
  "updater.disabled.generic": "自动更新不可用",
  // Updater portable errors
  "updater.portable.exeNotFound": "未找到当前便携版可执行文件路径",
  "updater.portable.downloadNotFound": "未找到已下载的便携版更新文件",
  "updater.portable.exeNotExist": "当前便携版可执行文件不存在，无法替换更新",
  "updater.portable.pathAbnormal": "下载的更新文件路径异常，无法执行便携版替换更新",
  // Cubism download dialogs
  "cubism.download.title": "Live2D SDK 下载",
  "cubism.download.message": "首次使用需要下载 Live2D Cubism SDK",
  "cubism.download.detail": `应用需要下载 Live2D Cubism Core 文件才能正常运行。

当前基线：{baseline}
来源：{url}

点击"确定"开始下载（约 200KB）。`,
  "cubism.download.successTitle": "下载完成",
  "cubism.download.successMessage": "Live2D SDK 下载成功",
  "cubism.download.successDetail": "应用将继续启动。",
  "cubism.download.failedTitle": "下载失败",
  "cubism.download.failedMessage": "Live2D SDK 下载失败",
  "cubism.download.failedDetail": `错误信息: {error}

请检查网络连接后重试。`,
  "cubism.download.retryDetail": `错误信息: {error}

第 {attempt}/{max} 次尝试失败。是否重试？`,
  // Main process error dialogs
  "mainProcess.databaseInitFailed": "数据库初始化失败",
  "mainProcess.databaseInitFailedDetail": `无法创建或打开数据库文件，应用将退出。

错误详情: {error}`,
  "mainProcess.initFailed": "初始化失败",
  "mainProcess.initFailedDetail": `应用初始化过程中发生错误，将退出。

{error}`,
  // Settings — Advanced shortcut
  "settings.advanced.shortcut.recordingShortcut": "全局录音快捷键",
  "settings.advanced.shortcut.pressKeys": "按下快捷键...",
  "settings.advanced.shortcut.clear": "清除",
  "settings.advanced.shortcut.inactive": "此快捷键尚未生效。按下新的组合键后，点击「注册」。",
  "settings.advanced.shortcut.register": "注册",
  "settings.advanced.shortcut.registered": "已注册",
  "settings.advanced.shortcut.maxDuration": "最长录音时长",
  "settings.advanced.shortcut.maxDurationHint": "秒（上限 60 秒）",
  // Shortcut
  "shortcut.occupiedOrInvalid": "快捷键已被占用或无效",
  // Settings — Connection workspace
  "settings.connection.workspace.description": "当前连接和会话的运行状态信息。",
  "settings.connection.workspace.currentModel": "当前模型",
  "settings.connection.workspace.sourceColor": "主题色",
  // Settings — Model current
  "settings.model.current.description": "查看当前加载的 Live2D 模型信息，并确认当前主题色是否来自模型配色。",
  "settings.model.current.notLoaded": "当前未加载模型",
  "settings.model.current.behavior": "模型行为",
  "settings.model.current.behaviorDesc": "待机时模型由内置算法驱动轻微自然浮动，动作与表情由 AstrBot 演出指令触发。配置按模型独立保存，修改后立即生效。",
  "settings.model.current.idleActivity": "待机活跃度",
  "settings.model.current.idleActivityFeedback": "直接控制待机摆动幅度（0.4~4 倍）：越高动作越大越明显，越低越安静；呼吸起伏始终保留。",
  "settings.model.current.persistentExpressions": "常驻表情",
  "settings.model.current.persistentExpressionsPlaceholder": "选择需要持续生效的表情",
  "settings.model.current.persistentExpressionsFeedback": "所选表情的参数将持续生效（适合水印开关、服饰切换等），不会被表演表情覆盖。",
  "settings.model.current.expressions": "表情类型",
  "settings.model.current.saveExpression": "保存分配",
  "settings.model.current.expressionDesc": "为固定表情类型分配当前模型的 exp3 表情。一个类型可分配多个表情，执行时会随机选择一个。",
  "settings.model.current.expressionProfilePath": "配置随模型保存：{path}",
  "settings.model.current.unassigned": "未分配",
  "settings.model.current.noExpressions": "当前模型没有可分配的 exp3 表情",
  "settings.model.current.preferences": "模型偏好",
  "settings.model.current.preferencesDesc": "配置主题色跟随策略。切换后立即生效。",
  "settings.model.current.scale": "当前模型大小缩放",
  "settings.model.current.resetScale": "重置",
  "settings.model.current.themeFollowModel": "主题色跟随当前模型",
  "settings.model.current.themeFollowFeedback": "启用后，界面主题会跟随当前模型配色；关闭后将保留手动或已有主题设置。",
  "settings.model.current.currentThemeColor": "当前主题色",
  "settings.model.current.pickColor": "选择颜色",
  "settings.model.current.resetAutoColor": "恢复自动提取",
  "settings.model.current.syncStatus": "同步状态",
  "settings.model.current.followingModel": "跟随当前模型",
  "settings.model.current.waitingForModel": "等待模型加载",
  "settings.model.current.syncDisabled": "已关闭自动同步",
  // Settings — Model library
  "settings.model.library.importModel": "导入模型",
  "settings.model.library.description": "管理本地 Live2D 模型文件。共 {count} 个模型。",
  "settings.model.library.modelCount": "共 {count} 个模型",
  "settings.model.library.current": "当前",
  "settings.model.library.reload": "重新加载",
  "settings.model.library.load": "加载",
  "settings.model.library.delete": "删除",
  "settings.model.library.formats": "选择含 .model3.json 的模型文件夹，也可以直接导入 Live2DViewerEX 的 .lpk 文件。",
  "settings.model.library.filter": "搜索模型名称",
  "settings.model.library.empty": "导入你的第一个模型",
  // Settings — Advanced behavior
  "settings.advanced.behavior.description": "配置应用启动行为、通知策略和日志级别。切换后立即生效。",
  "settings.advanced.behavior.autoConnect": "启动时自动连接",
  "settings.advanced.behavior.resumeOnWake": "系统恢复后自动恢复连接",
  "settings.advanced.behavior.retryEnabled": "启用自动重试",
  "settings.advanced.behavior.retryBaseDelay": "重试基础延迟",
  "settings.advanced.behavior.retryMaxDelay": "重试最大延迟",
  "settings.advanced.behavior.retryMaxAttempts": "最大重试次数",
  "settings.advanced.behavior.retryUnlimited": "留空表示不限次数",
  "settings.advanced.behavior.handshakeTimeout": "握手超时",
  "settings.advanced.behavior.recordingMode": "录音模式",
  "settings.advanced.behavior.recordingModeHold": "按住说话",
  "settings.advanced.behavior.recordingModeToggle": "点击切换",
  "settings.advanced.behavior.recordingModeFeedback": "按住说话：按下按钮开始录音，松开结束。点击切换：点击一次开始录音，再次点击结束。",
  "settings.advanced.behavior.autoLoadLastModel": "启动时自动加载上次模型",
  "settings.advanced.behavior.silenceDetection": "录音时启用静音检测",
  "settings.advanced.behavior.silenceDetectionFeedback": "长时间未检测到声音时自动结束录音，减少空白语音片段。",
  "settings.advanced.behavior.baseEventNotifications": "基础事件弹窗提示",
  "settings.advanced.behavior.logLevel": "日志级别",
  "settings.advanced.behavior.bubbleStackMax": "最大气泡数量",
  "settings.advanced.behavior.bubbleFollowUpWindow": "气泡追加时间窗口",
  "settings.advanced.behavior.imageInlineThreshold": "图片内联阈值",
  "settings.advanced.behavior.imageMaxSize": "图片大小上限",
  "settings.advanced.behavior.screenshotTarget": "截图默认目标",
  "settings.advanced.behavior.screenshotActiveWindow": "当前窗口",
  "settings.advanced.behavior.screenshotDesktop": "整个桌面",
  "settings.advanced.behavior.screenshotQuality": "截图质量",
  "settings.advanced.behavior.screenshotMaxWidth": "截图最大宽度",
  "settings.advanced.behavior.desktopInteraction": "桌面交互",
  "settings.advanced.behavior.desktopInteractionDesc": "控制桌面窗口的置顶、鼠标穿透和全屏应用检测行为。此处开关会在切换后立即保存并生效。",
  "settings.advanced.behavior.alwaysOnTop": "始终置顶显示",
  "settings.advanced.behavior.alwaysOnTopFeedback": "保持桌面角色窗口位于普通应用之上，适合需要持续显示角色的场景。",
  "settings.advanced.behavior.passThroughMode": "鼠标穿透",
  "settings.advanced.behavior.passThroughNone": "不穿透",
  "settings.advanced.behavior.passThroughDynamic": "智能穿透",
  "settings.advanced.behavior.passThroughFull": "完全穿透",
  "settings.advanced.behavior.passThroughNoneFeedback": "鼠标事件在模型区域正常响应，不穿透到底层应用。",
  "settings.advanced.behavior.passThroughDynamicFeedback": "鼠标悬停模型或交互控件时可点击，其他区域穿透到底层应用。",
  "settings.advanced.behavior.passThroughFullFeedback": "主窗口完全忽略鼠标事件，仅可通过快捷键和托盘菜单操作。",
  "settings.advanced.behavior.autoDetectFullscreen": "自动检测全屏应用",
  "settings.advanced.behavior.autoDetectFullscreenFeedback": "检测到游戏或其他全屏应用时，自动配合桌面模式调整窗口行为；当前平台不支持时会禁用此选项。",
  "settings.advanced.behavior.platformCapabilities": "平台能力",
  "settings.advanced.behavior.platformCapabilitiesDesc": "当前系统平台支持的功能特性。",
  "settings.advanced.behavior.currentPlatform": "当前平台",
  "settings.advanced.behavior.gameModeLabel": "自动检测全屏应用",
  "settings.advanced.behavior.passThroughLabel": "智能穿透支持",
  "settings.advanced.behavior.alwaysOnTopLevelLabel": "置顶层级策略",
  // Units
  "settings.advanced.behavior.milliseconds": "毫秒",
  "settings.advanced.behavior.times": "次",
  "settings.advanced.behavior.bubbles": "条",
  "settings.advanced.behavior.kb": "KB",
  "settings.advanced.behavior.mb": "MB",
  "settings.advanced.behavior.percent": "%",
  "settings.advanced.behavior.pixels": "像素",
  // Settings — Advanced data
  "settings.advanced.data.description": "管理应用缓存、日志和设置数据。",
  "settings.advanced.data.openLogs": "打开日志目录",
  "settings.advanced.data.exportLogs": "导出最近日志",
  "settings.advanced.data.clearCache": "清除缓存",
  "settings.advanced.data.resetSettings": "重置所有设置",
  "settings.advanced.data.downloadCubismCore": "下载 Live2D SDK",
  "settings.advanced.data.exportConfig": "导出配置",
  "settings.advanced.data.importConfig": "导入配置",
  "settings.advanced.data.exportConfigSuccess": "配置已导出到: {path}",
  "settings.advanced.data.exportConfigFailed": "导出配置失败: {error}",
  "settings.advanced.data.importConfigTitle": "确认导入配置",
  "settings.advanced.data.importConfigPreview": `导出时间: {exportedAt}
连接设置: {connectionSettings}
连接行为: {behaviorSettings}
用户配置: {userConfigCount} 项
界面设置: {localStorageCount} 项

导入后将覆盖现有配置，是否继续？`,
  "settings.advanced.data.importConfigSuccess": "配置导入成功",
  "settings.advanced.data.importConfigFailed": "导入配置失败: {error}",
  "settings.advanced.data.restartRequired": "建议重启应用",
  "settings.advanced.data.restartRequiredDesc": "配置已导入，建议重启应用以确保所有更改生效。",
  "settings.advanced.data.storageTitle": "本地存储概览",
  "settings.advanced.data.actionsTitle": "维护操作",
  "settings.advanced.data.refreshStorage": "刷新统计",
  "settings.advanced.data.storageLoadFailed": "加载存储统计失败: {error}",
  "settings.advanced.data.appDataPath": "数据目录",
  "settings.advanced.data.storageMode.development": "开发模式",
  "settings.advanced.data.storageMode.installed": "已安装",
  "settings.advanced.data.storageMode.portable": "便携版",
  "settings.advanced.data.metricDatabaseFile": "数据库文件",
  "settings.advanced.data.metricDatabaseVersion": "Schema v{version}",
  "settings.advanced.data.metricResourceBlob": "消息内嵌媒体",
  "settings.advanced.data.metricResourceCount": "{count} 个文件",
  "settings.advanced.data.metricModelsDir": "模型库目录",
  "settings.advanced.data.metricModelCount": "{count} 个模型",
  "settings.advanced.data.metricLogs": "日志文件",
  "settings.advanced.data.metricLogFiles": "{count} 个文件",
  "settings.advanced.data.metricCubismCore": "Live2D Core",
  "settings.advanced.data.cubismNotInstalled": "未安装",
  "settings.advanced.data.metricSessions": "会话数",
  "settings.advanced.data.metricMessageRows": "消息行 {count}",
  "settings.advanced.data.metricPerformances": "表演记录",
  "settings.advanced.data.metricPerformancesInterrupted": "被打断 {count} 次",
  "settings.advanced.data.metricResourceDedup": "媒体去重指纹",
  "settings.advanced.data.resourceBreakdownTitle": "内嵌媒体按类型",
  "settings.advanced.data.dataSpan": "消息时间跨度",
  // Common
  "common.yes": "是",
  "common.no": "否",
  // Settings — Advanced watcher
  "settings.advanced.watcher.unsaved": "未保存",
  "settings.advanced.watcher.synced": "已同步",
  "settings.advanced.watcher.discardChanges": "放弃修改",
  "settings.advanced.watcher.saveChanges": "保存更改",
  "settings.advanced.watcher.resetDefault": "恢复默认",
  "settings.advanced.watcher.basicSwitches": "基础开关",
  "settings.advanced.watcher.basicSwitchesDesc": "监听窗口变化，让 AI 主动感知你的操作。这里的改动在保存前只会停留在本地草稿。",
  "settings.advanced.watcher.enableWatcher": "启用窗口监听",
  "settings.advanced.watcher.enableAppLaunch": "启用应用启动监听",
  "settings.advanced.watcher.appLaunchFeedback": "关闭后不会再因检测到新应用启动而主动发送桌面事件，但窗口监听的其他配置仍可保留。",
  "settings.advanced.watcher.monitorFrequency": "监控频率",
  "settings.advanced.watcher.monitorFrequencyDesc": "调整事件触发的频率限制，避免 AI 频繁响应。",
  "settings.advanced.watcher.globalInterval": "全局频率限制（毫秒）",
  "settings.advanced.watcher.globalIntervalFeedback": "两次事件之间的最小间隔。默认 1000ms（1秒）。",
  "settings.advanced.watcher.perWindowInterval": "单窗口频率限制（毫秒）",
  "settings.advanced.watcher.perWindowIntervalFeedback": "同一窗口两次事件之间的最小间隔。默认 3000ms（3秒）。",
  "settings.advanced.watcher.minInterval": "最小间隔（毫秒）",
  "settings.advanced.watcher.minIntervalFeedback": "防止过于频繁的触发。默认 100ms。",
  "settings.advanced.watcher.globalIntervalPlaceholder": "默认 1000ms",
  "settings.advanced.watcher.perWindowIntervalPlaceholder": "默认 3000ms",
  "settings.advanced.watcher.minIntervalPlaceholder": "默认 100ms",
  "settings.advanced.watcher.monitorEvents": "监控事件",
  "settings.advanced.watcher.monitorEventsDesc": "选择需要监控的窗口变化类型。",
  "settings.advanced.watcher.eventFocus": "窗口获得焦点（应用打开/切换）",
  "settings.advanced.watcher.eventBlur": "窗口失去焦点",
  "settings.advanced.watcher.eventCreate": "新窗口创建",
  "settings.advanced.watcher.eventDestroy": "窗口关闭",
  "settings.advanced.watcher.eventFullscreen": "窗口进入全屏",
  "settings.advanced.watcher.eventWindowed": "窗口退出全屏",
  "settings.advanced.watcher.eventResize": "窗口大小变化",
  "settings.advanced.watcher.eventMove": "窗口位置变化",
  "settings.advanced.watcher.eventMinimize": "窗口最小化",
  "settings.advanced.watcher.eventMaximize": "窗口最大化",
  "settings.advanced.watcher.eventRestore": "窗口恢复",
  "settings.advanced.watcher.aiResponseMode": "AI 响应模式",
  "settings.advanced.watcher.aiResponseModeDesc": "选择 AI 响应窗口事件的方式。",
  "settings.advanced.watcher.aiModeFirstOpen": "仅首次打开应用时响应",
  "settings.advanced.watcher.aiModeEverySwitch": "每次应用切换都响应",
  "settings.advanced.watcher.aiModeSpecificApps": "仅检测到特定应用时响应",
  "settings.advanced.watcher.specificAppsList": "特定应用列表（每行一个进程名）",
  "settings.advanced.watcher.ignoreRules": "忽略规则",
  "settings.advanced.watcher.ignoreRulesDesc": "配置额外需要忽略的进程和窗口。系统关键进程已内置过滤，此处添加的规则会与内置规则合并生效。",
  "settings.advanced.watcher.builtinRules": "内置忽略规则（始终生效）",
  "settings.advanced.watcher.builtinRulesContent": `进程：dwm.exe, csrss.exe, explorer.exe, SearchUI.exe 等系统进程
标题：Program Manager, 锁屏, Lock Screen, Task Switching 等系统窗口`,
  "settings.advanced.watcher.ignoreProcessNames": "额外忽略的进程名（每行一个）",
  "settings.advanced.watcher.ignoreProcessNamesPlaceholder": "输入额外要忽略的进程名...",
  "settings.advanced.watcher.ignoreProcessNamesFeedback": "这些进程名会与内置规则合并，用于过滤不需要触发 AI 响应的进程。",
  "settings.advanced.watcher.ignoreTitleKeywords": "额外忽略的窗口标题关键词（每行一个）",
  "settings.advanced.watcher.ignoreTitleKeywordsPlaceholder": "输入额外要忽略的标题关键词...",
  "settings.advanced.watcher.ignoreTitleKeywordsFeedback": "标题包含这些关键词的窗口会被忽略。",
  // Settings — History messages
  "settings.history.messages.searchPlaceholder": "搜索消息...",
  "settings.history.messages.direction": "方向",
  "settings.history.messages.clear": "清空",
  "settings.history.messages.refresh": "刷新",
  "settings.history.messages.total": "共 {count} 条消息",
  "settings.history.messages.me": "我",
  "settings.history.messages.unknownSource": "未知来源",
  // Settings — History statistics
  "settings.history.statistics.description": "消息趋势和内容分布统计。",
  "settings.history.statistics.messageTrend": "消息趋势",
  "settings.history.statistics.contentDistribution": "内容分布",
  "settings.history.statistics.activeHours": "活跃时段",
  "settings.history.statistics.messageCount": "消息数",
  "settings.history.statistics.usageCount": "使用量",
  "settings.history.statistics.text": "文字",
  "settings.history.statistics.image": "图片",
  "settings.history.statistics.audio": "音频",
  "settings.history.statistics.video": "视频",
  // Common error fallbacks
  "error.unknown": "未知错误",
  "error.platformNotSupported": "当前平台暂不支持",
  "error.capabilityUnavailable": "能力不可用",
  "error.resourceIdEmpty": "资源标识不能为空",
  "error.resourceIdIllegalPath": "资源标识包含非法路径片段",
  "error.resourceRequestFailed": "资源请求失败 ({status})",
  "error.resourceNotResolvable": "消息资源无法解析为可下载地址: {name}",
  "error.resourceMixedWrite": "消息同时包含已本地化资源和待离线化资源，拒绝混合写入",
  "error.databaseNotInitialized": "数据库未初始化",
  "error.notConnectedToServer": "未连接到服务器",
  "error.connectionSuperseded": "连接请求已被更新的生命周期操作取代",
  "error.connectionControllerNotInitialized": "连接控制器未初始化",
  "error.connectionControllerInitFailed": "连接控制器初始化失败",
  "error.modelPathEmpty": "模型路径不能为空",
  "error.unsupportedModelPathFormat": "不支持的模型路径格式: {path}",
  "error.modelNameEmpty": "模型名称不能为空",
  "error.modelNameIllegal": "模型名称非法",
  "error.selectValidModelFolder": "请选择有效的模型文件夹",
  "error.cubism2ModelUnsupported": "检测到 .model.json（Cubism 2）模型。当前版本已停用 Cubism 2，请改用 .model3.json 模型。",
  "error.model3NotFound": "该文件夹内未找到 .model3.json 模型文件",
  "error.modelResourceIncomplete": "模型资源不完整",
  "error.desktopSourceUnavailable": "无法获取桌面截图源",
  "error.screenshotSourceUnavailable": "截图源不可捕获，请稍后重试",
  "error.unknownTool": "未知工具: {name}",
  "error.localHistoryResourceMissing": "本地历史资源不存在",
  "error.onlyHttpMailtoProtocol": "仅支持打开 http/https/mailto 协议链接",
  "error.onlyResourceProtocol": "仅支持打开 http/https/data/history-resource 协议资源",
  "error.onlyResourceProtocolSave": "仅支持保存 http/https/data/history-resource 协议资源",
  "error.windowNotFound": "未找到当前窗口",
  "error.settingsWindowMismatch": "设置窗口状态不匹配",
  "error.cannotGetWindowInstance": "无法获取窗口实例",
  "error.cubismConfigMissing": "package.json 中缺少 cubism.core 配置: {path}",
  "error.targetNotDirectory": "目标路径的父级不是目录: {dir}",
  "error.redirectLimitExceeded": "重定向次数超过上限",
  "error.downloadFailed": "下载失败: {status}",
  "error.attachmentTooLarge": "附件大小超过内联限制 ({limit} bytes)，且服务端未提供资源上传能力",
  "error.resourceUploadFailed": "资源上传失败，无法发送大附件",
  "error.sdkDownloadFailed": "SDK 下载失败",
  "error.cubism3Only": "当前版本仅支持 Cubism 3/4 的 .model3.json 模型。",
  "error.modelFileNotSpecified": "模型配置文件中未指定模型文件名",
  "error.webglContextFailed": "无法获取 WebGL 上下文",
  "error.microphoneAccess": "无法访问麦克风，请检查权限设置",
  "error.recordingNotStarted": "录音未开始",
  "error.recordingAlreadyStopped": "录音已停止",
  "error.saveOfflineHistoryFailed": "保存离线历史消息失败",
  "error.createTextureFailed": "创建纹理失败",
  "error.loadTextureFailed": "无法加载纹理: {path}",
  "error.loadFileFailed": "无法加载文件: {path} ({status})",
  "error.expressionFallbackWarning": "表情文件未解析出可执行参数，已回退到原生表情运行时",
  "error.desktopBehaviorIllegalParam": "desktopBehavior:requestReveal 参数非法",
  "error.domainNotInjected": "{name} 未注入",
  "error.textureLoadAllFailed": "纹理加载失败: {textures}",
  "error.webglContextNotInitialized": "WebGL 上下文未初始化",
  // Settings — History media viewer
  "settings.history.mediaViewer.imageAlt": "历史消息图片放大预览",
  "settings.history.mediaViewer.closeHint": "按 ESC 键或点击空白区域关闭",
  // Settings — Model config
  "settings.modelConfig.noModel": "当前未加载模型，请先在主窗口加载模型",
  "settings.modelConfig.motions": "动作别名配置",
  "settings.modelConfig.motionsDesc": "为模型的动作定义易记的别名，便于协议调用",
  "settings.modelConfig.expressions": "表情别名配置",
  "settings.modelConfig.expressionsDesc": "为模型的表情定义易记的别名，便于协议调用",
  "settings.modelConfig.autoGenerate": "自动生成别名",
  "settings.modelConfig.enabled": "启用",
  "settings.modelConfig.motionId": "动作 ID",
  "settings.modelConfig.expressionId": "表情 ID",
  "settings.modelConfig.alias": "别名",
  "settings.modelConfig.category": "类别",
  "settings.modelConfig.idle": "待机",
  "settings.modelConfig.action": "动作",
  "settings.modelConfig.description": "描述",
  "settings.modelConfig.save": "保存配置",
  "settings.modelConfig.reload": "重新加载",
  "settings.modelConfig.saved": "配置已保存",
  "settings.modelConfig.saveFailed": "保存失败",
  "settings.modelConfig.generated": "别名已自动生成",
  "settings.modelConfig.motionCount": "共 {count} 个动作（与 model3.json / 扫描目录一致；同文件只保留一条）",
  "settings.modelConfig.preview": "预览",
  "settings.modelConfig.previewFailed": "预览失败（请确认主窗口已加载模型）",
  "settings.modelConfig.captureThumbnail": "捕获缩略图",
  "settings.modelConfig.thumbnailCaptured": "已捕获主窗口画面",
  "settings.modelConfig.thumbnailFailed": "捕获缩略图失败",
  "settings.model.parameters.title": "模型参数配置",
  "settings.page.model.parameters.desc": "实时查看并调整当前 Live2D 模型的全部 Cubism 参数。"
}, Ov = {
  "params.refresh": "Refresh",
  "params.resetAll": "Reset all",
  "params.reset": "Reset",
  "params.search": "Search parameter IDs",
  "params.default": "Default",
  "params.active": "Overridden",
  "params.writeFailed": "Could not change model parameters",
  "params.failed": "Could not read model parameters",
  "settings.menu.model.pipeline": "Interaction & tests",
  "settings.page.model.pipeline.desc": "Configure tap actions and test the loaded model.",
  "click.precise": "Model areas · HitArea",
  "click.zones": "Head and body",
  "click.fallbackZones": "Use zones when no area matches",
  "click.noAreas": "No HitAreas declared. Use head and body zones.",
  "click.return": "Return to",
  "click.neutral": "Model default",
  "click.inherit": "Inherit",
  "click.overrides": "Priority, cooldown and fade",
  "click.useModel": "Use model defaults",
  "click.suite": "Pipeline tests",
  "click.tracking": "Eye tracking",
  "click.perform": "Performance",
  "click.runAll": "Run all tests",
  "click.results": "Results",
  "click.clear": "Clear results",
  "click.summary": "{areas} areas · {motions} motions · {expressions} expressions",
  "click.missingArea": "Area missing from current model",
  "click.invalidMotion": "Missing or unavailable motion {name}",
  "click.invalidExpression": "Missing or unavailable expression {name}",
  "click.noBinding": "Disabled area or no playable action",
  "click.title": "Desktop interaction",
  "click.desc": "Changes are saved automatically. Test buttons play actions even when desktop taps are off.",
  "click.head": "Head",
  "click.body": "Body",
  "click.triggered": "{zone} interaction triggered",
  "click.enabled": "Enable interaction",
  "click.fallbackToFirst": "Use first motion and expression if empty",
  "click.showToast": "Show notification",
  "click.cooldownMs": "Cooldown",
  "click.fadeMs": "Fade in",
  "click.priority": "Motion priority",
  "click.expressionAutoReturnEnabled": "Auto reset",
  "click.expressionAutoReturnSeconds": "Hold time",
  "click.expressionReturnFadeMs": "Fade out",
  "click.ratio": "Head ratio",
  "click.motion": "Motion group",
  "click.index": "Motion index",
  "click.expression": "Expression",
  "click.preview": "Test {zone}",
  "click.empty": "Choose a motion or expression first",
  "click.noMotion": "No motion",
  "click.noExpression": "No expression",
  "main.input.removeImage": "Remove image",
  "settings.connection.bridge.unsaved": "Unsaved changes",
  "settings.connection.bridge.saved": "Configuration saved",
  "settings.connection.bridge.endpoint": "Endpoint & authentication",
  "settings.connection.bridge.resourceHelp": "Leave blank to reuse connection settings unless media is hosted separately.",
  // Main window — empty state
  "main.empty.title": "Welcome to AstrBot Live2D",
  "main.empty.subtitle": "No model imported yet. Please import a Live2D model first.",
  "main.empty.import": "Import Model",
  "main.empty.settings": "Or manage models in Settings",
  // Main window — status toasts
  "main.status.connected": "Connected to server",
  "main.status.disconnected": "Disconnected",
  "main.status.suspended": "System suspended, connection paused",
  "main.status.modelLoaded": "Model loaded successfully",
  "main.status.modelImportSuccess": "Model imported successfully",
  "main.status.modelLoadFailed": "Failed to load model: {message}",
  "main.status.modelImportFailed": "Failed to import model: {message}",
  "main.status.modelInfoParseFailed": "Failed to parse model resource",
  "main.status.connectionError": "Connection error: {message}",
  // Main window — retry
  "main.retry.hint": "Disconnected, retrying in {seconds}s (attempt {attempt})",
  "main.retry.waiting": "Disconnected, waiting for auto-retry",
  // Main window — recording
  "main.recording.indicator": "Recording... {duration}s",
  "main.recording.hintShortcut": "Press shortcut again to stop",
  "main.recording.hintManual": "Click microphone button to stop",
  "main.recording.short": "Recording too short",
  "main.recording.notConnected": "Not connected to server",
  "main.recording.failed": "Recording failed: {message}",
  "main.recording.notSupported": "Your browser does not support recording",
  "main.recording.sendFailed": "Send failed: {message}",
  "main.recording.stopFailed": "Failed to stop recording: {message}",
  "main.recording.sending": "Sending audio...",
  "main.recording.sent": "Audio sent",
  "main.recording.voiceMessage": "[Voice Message]",
  // Main window — input
  "main.input.placeholder": "Type a message... (Ctrl+V to paste)",
  "main.input.send": "Send",
  "main.input.sendImage": "Send Image",
  "main.input.holdToRecord": "Hold to record",
  "main.input.clickToRecord": "Click to record",
  "main.input.clickToStop": "Click to stop",
  "main.input.sendingFailed": "Send failed: {message}",
  "main.input.sent": "Message sent",
  "main.input.imageTooLarge": "Image size cannot exceed {max}MB",
  "main.input.processingImage": "Processing image...",
  "main.input.notConnected": "Not connected to server",
  // Main window — model
  "main.model.folderFailed": "Failed to select folder: {message}",
  "main.model.multiFileDetected": "Multiple model files detected, auto-selected: {file}",
  "main.model.compatibilityWarning": "Model has compatibility or fallback resource warnings: {warnings}",
  // Main window — platform
  "main.platform.waylandWarning": "Linux Wayland session detected: smart passthrough and fullscreen app detection are unavailable.",
  "main.platform.linuxWarning": "Linux session detected: smart passthrough is unavailable, auto-update requires manual download.",
  // Main window — misc
  "main.defaultUserName": "Desktop User",
  "main.imageAlt": "AstrBot message image",
  "main.performSequence": "[Performance Sequence]",
  "main.serverUser": "Server",
  // Radial menu
  "menu.history": "History",
  "menu.settings": "Settings",
  "menu.talk": "Chat",
  "menu.resetPosition": "Reset Position",
  // Settings menu
  "settings.menu.connection": "Connection",
  "settings.menu.connection.bridge": "Bridge Connection",
  "settings.menu.connection.connectionBehavior": "Connection Behavior",
  "settings.menu.connection.workspace": "Workspace Status",
  "settings.menu.model": "Model",
  "settings.menu.model.current": "Current Model",
  "settings.menu.model.parameters": "Model Parameters",
  "settings.menu.model.library": "Model Library",
  "settings.menu.model.config": "Alias Config",
  "settings.menu.history": "History",
  "settings.menu.history.messages": "Messages",
  "settings.menu.history.statistics": "Statistics",
  "settings.menu.advanced": "Advanced",
  "settings.menu.advanced.behavior": "Behavior",
  "settings.menu.advanced.shortcut": "Shortcuts",
  "settings.menu.advanced.windowWatcher": "Window Watcher",
  "settings.menu.advanced.data": "Data Management",
  "settings.menu.about": "About",
  "settings.menu.about.info": "About",
  "settings.menu.groupLabel.connection": "Connection",
  "settings.menu.groupLabel.model": "Model",
  "settings.menu.groupLabel.history": "History",
  "settings.menu.groupLabel.advanced": "Advanced",
  "settings.menu.groupLabel.about": "About",
  "settings.sidebar.collapse": "Collapse sidebar",
  "settings.sidebar.expand": "Expand sidebar",
  "settings.sidebar.connected": "Connected",
  "settings.sidebar.disconnected": "Disconnected",
  "settings.search.placeholder": "Search settings",
  "settings.search.noResults": "No matching settings",
  "settings.quickMenu.title": "Language & appearance",
  "settings.section.loadFailed": "Failed to load section",
  "settings.section.retry": "Retry",
  "settings.page.connection.bridge.desc": "Configure WebSocket URL and token for the AstrBot adapter.",
  "settings.page.connection.connectionBehavior.desc": "Auto-connect, retry, and handshake timeout behavior.",
  "settings.page.connection.workspace.desc": "Session, user, and workspace runtime status.",
  "settings.page.model.current.desc": "Loaded model, behavior, and theme color.",
  "settings.page.model.library.desc": "Import and manage your local model library.",
  "settings.page.model.config.desc": "Configure motion and expression aliases for LLM control.",
  "settings.page.model.library.selectHint": "Select a model on the left to inspect and act.",
  "settings.model.library.previewLoading": "Loading preview…",
  "settings.model.library.previewFailed": "Preview failed to load",
  "settings.model.library.previewSelect": "Select a model to preview Live2D",
  "settings.page.history.messages.desc": "Browse and search local message history.",
  "settings.page.history.statistics.desc": "Message trends and active hours.",
  "settings.page.advanced.behavior.desc": "Desktop interaction, recording, bubbles, and screenshots.",
  "settings.page.advanced.shortcut.desc": "Global recording shortcut and duration limit.",
  "settings.page.advanced.windowWatcher.desc": "Window focus and app switch monitoring.",
  "settings.page.advanced.data.desc": "Logs, cache, config import/export, and reset.",
  "settings.page.about.info.desc": "Version, language, appearance, and links.",
  "settings.connection.bridge.asideTitle": "Notes",
  "settings.connection.bridge.copyUrl": "Copy server URL",
  "settings.connection.bridge.copyUrlSuccess": "Copied to clipboard",
  "settings.connection.bridge.copyUrlFailed": "Copy failed",
  "settings.appearance.colorScheme": "Appearance",
  "settings.appearance.colorScheme.light": "Light",
  "settings.appearance.colorScheme.dark": "Dark",
  "settings.appearance.colorScheme.system": "System",
  "settings.about.heroSubtitle": "Desktop Live2D client · Built for the AstrBot ecosystem",
  "settings.about.protocolVersion": "Protocol {version}",
  // Settings titlebar
  "settings.titlebar.title": "Settings",
  "settings.titlebar.minimize": "Minimize",
  "settings.titlebar.maximize": "Maximize",
  "settings.titlebar.restore": "Restore",
  "settings.titlebar.close": "Close",
  "settings.titlebar.pin": "Pin window",
  "settings.titlebar.unpin": "Unpin window",
  // Welcome window
  "welcome.greeting": "Nice to meet you, let's be friends~",
  "welcome.subtitle": "I'll be your personal desktop companion, always by your side...",
  "welcome.formTitle": "What should I call you?",
  "welcome.formHint": "Tell me your nickname, and let the journey begin ✦",
  "welcome.placeholder": "Enter your nickname...",
  "welcome.submit": "Let's get started",
  "welcome.submitting": "Preparing your cozy space...",
  "welcome.error": "Oops, setup failed. Please try again later~",
  "welcome.enterHint": "Press Enter to continue",
  "welcome.close": "Close",
  // Media player
  "media.close": "Close",
  "media.imageAlt": "Performance image",
  "media.clickToClose": "Click empty area to close",
  "media.audioLoadFailed": "Audio resource failed to load",
  "media.audioLoadAborted": "Audio resource loading aborted",
  "media.audioLoadTimeout": "Audio resource loading timed out ({ms}ms)",
  "media.audioUrlInvalid": "Audio resource URL is not available",
  // Expression types
  "expression.group.basic": "Basic",
  "expression.group.emotion": "Emotion",
  "expression.group.state": "State",
  "expression.group.effect": "Effect",
  "expression.neutral": "Neutral",
  "expression.happy": "Happy",
  "expression.sad": "Sad",
  "expression.angry": "Angry",
  "expression.surprised": "Surprised",
  "expression.thinking": "Thinking/Confused",
  "expression.tired": "Tired/Sleepy",
  "expression.disgusted": "Disgusted",
  "expression.playful": "Playful",
  "expression.special": "Special Effect",
  "expression.anxious": "Nervous/Fearful",
  "expression.blush": "Blushing/Shy",
  "expression.sweat": "Sweating",
  "expression.speaking": "Speaking",
  // Bridge validation
  "validation.urlRequired": "Server address is required",
  "validation.urlInvalid": "Invalid server address format, please enter a complete WebSocket address",
  "validation.urlProtocol": "Server address must use ws or wss protocol",
  "validation.tokenRequired": "Auth token is required, please fill in the settings before connecting",
  // Toasts — Connection
  "toast.connectionSaved": "Connection configuration saved",
  "toast.connectionSaveFailed": "Save failed: {error}",
  "toast.connectRequested": "Connection request submitted",
  "toast.connectFailed": "Connection failed: {error}",
  "toast.disconnected": "Disconnected",
  "toast.disconnectFailed": "Disconnect failed: {error}",
  "toast.connectionConfigStale": "Connection config was updated by another window, synced automatically",
  // Toasts — Model
  "toast.modelImported": "Model imported successfully",
  "toast.modelDeleted": "Model deleted",
  "toast.modelLoadSent": "Model load command sent, check main window for result",
  "toast.modelReloadSent": "Model deleted, current model reloaded",
  "toast.modelDeleteFailed": "Delete failed: {error}",
  "toast.modelListFailed": "Failed to load model list",
  "toast.modelExpressionReadFailed": "Failed to read expression types",
  // Toasts — Expression
  "toast.expressionSaved": "Expression types saved, reloading current model",
  "toast.expressionSaveFailed": "Failed to save expression types: {error}",
  // Toasts — Shortcut
  "toast.shortcutRegistered": "Shortcut registered successfully",
  "toast.shortcutRegisterFailed": "Registration failed: {error}",
  "toast.shortcutCleared": "Shortcut cleared",
  "toast.shortcutNotSet": "Please set a shortcut first",
  // Toasts — Watcher
  "toast.watcherConfigSaved": "Window watcher configuration saved",
  "toast.watcherConfigSaveFailed": "Save failed: {error}",
  "toast.watcherConfigReset": "Window watcher configuration reset",
  "toast.watcherConfigResetFailed": "Reset failed: {error}",
  // Toasts — History
  "toast.historyCleared": "History cleared",
  "toast.historyClearFailed": "Clear failed: {error}",
  "toast.historyLoadedFailed": "Failed to load history",
  "toast.historyStatsFailed": "Failed to load statistics",
  "toast.fileResourceUnavailable": "File resource unavailable",
  "toast.fileOpenFailed": "Failed to open file: {error}",
  "toast.fileDownloadFailed": "Failed to download file: {error}",
  "toast.fileSaved": "File save started",
  "toast.historyRefreshed": "Refreshed",
  // Toasts — Maintenance
  "toast.logDirOpened": "Log directory opened: {path}",
  "toast.logDirOpenFailed": "Failed to open log directory: {error}",
  "toast.logExported": "Exported {count} log file(s): {path}",
  "toast.logExportFailed": "Failed to export logs: {error}",
  "toast.cacheCleared": "Cache cleared",
  "toast.settingsReset": "Settings reset",
  "toast.settingsResetFailed": "Reset failed: {error}",
  "toast.cubismCoreDownloadSuccess": "Live2D SDK downloaded successfully",
  "toast.cubismCoreDownloadFailed": "Live2D SDK download failed: {error}",
  "toast.cubismCoreAlreadyExists": "Live2D SDK already exists",
  // Toasts — About/Update
  "toast.aboutSaveFailed": "Save failed: {error}",
  "toast.updateCheckFailed": "Update check failed: {error}",
  "toast.updateInstallFailed": "Failed to install update: {error}",
  // Dialogs — generic
  "dialog.confirm": "OK",
  "dialog.cancel": "Cancel",
  "dialog.retry": "Retry",
  // Settings — About
  "settings.about.title": "About",
  "settings.about.appName": "App Name",
  "settings.about.version": "Version",
  "settings.about.updateStatus": "Update Status",
  "settings.about.autoCheckUpdate": "Auto-check for updates",
  "settings.about.author": "Author",
  "settings.about.language": "Language",
  "settings.about.specialThanks": "Special Thanks",
  "settings.about.sponsorDesc": "Provided substantial AI Token support for this project, accelerating development",
  "settings.about.relatedProjects": "Related Projects",
  "settings.about.projectRepo": "Project Repository",
  "settings.about.adapterPlugin": "Platform Adapter Plugin",
  "settings.about.enabled": "Enabled",
  "settings.about.disabled": "Disabled",
  "settings.about.autoCheckDesc": "When enabled, the app will automatically check for updates on startup. When disabled, updates will not be checked at startup but can still be checked manually.",
  "settings.about.checkUpdate": "Check for Updates",
  "settings.about.restartAndInstall": "Restart and Install",
  "settings.about.poweredBy": "Powered by Live2D",
  // Settings — About (extra)
  "settings.about.updateStatusUnknown": "Update status unknown",
  // Settings — Connection bridge
  "settings.connection.bridge.serverUrl": "Server Address",
  "settings.connection.bridge.token": "Auth Token",
  "settings.connection.bridge.tokenPlaceholder": "Required, must match AstrBot adapter auth_token",
  "settings.connection.bridge.saveConfig": "Save Connection Config",
  "settings.connection.bridge.saveAndConnect": "Save and Connect",
  "settings.connection.bridge.connect": "Connect to Server",
  "settings.connection.bridge.connected": "Connected",
  "settings.connection.bridge.disconnect": "Disconnect",
  "settings.connection.bridge.resourceService": "Resource Service",
  "settings.connection.bridge.resourceServerUrl": "Resource Server URL",
  "settings.connection.bridge.resourceServerUrlPlaceholder": "Auto-follows connection address when empty",
  "settings.connection.bridge.resourcePath": "Resource Path",
  "settings.connection.bridge.resourcePathPlaceholder": "Defaults to handshake path or /resources",
  "settings.connection.bridge.resourceToken": "Resource Access Token",
  "settings.connection.bridge.resourceTokenPlaceholder": "Reuses WebSocket auth token when empty",
  // Settings — Connection behavior
  "settings.connection.behavior.title": "Connection Behavior",
  "settings.connection.behavior.autoConnectOnAppLaunch": "Auto-connect on App Launch",
  "settings.connection.behavior.autoConnectOnAppLaunchDesc": "Automatically connect to the server when the app starts. Requires manual connection when disabled.",
  "settings.connection.behavior.resumeDesiredConnectionOnWake": "Resume Connection on Wake",
  "settings.connection.behavior.resumeDesiredConnectionOnWakeDesc": "Automatically resume the previous connection state after system wakes from sleep.",
  "settings.connection.behavior.retryEnabled": "Enable Auto-retry",
  "settings.connection.behavior.retryEnabledDesc": "Automatically retry connection with exponential backoff strategy after failure or disconnect.",
  "settings.connection.behavior.retryBaseDelayMs": "Base Retry Delay",
  "settings.connection.behavior.retryBaseDelayMsDesc": "Initial retry delay. Subsequent retries will gradually increase (exponential backoff).",
  "settings.connection.behavior.retryMaxDelayMs": "Max Retry Delay",
  "settings.connection.behavior.retryMaxDelayMsDesc": "Upper limit for retry delay to prevent infinite growth.",
  "settings.connection.behavior.retryMaxAttempts": "Max Retry Attempts",
  "settings.connection.behavior.retryMaxAttemptsDesc": 'Stop retrying after reaching this number. Set to "Unlimited" to retry indefinitely until success or manual stop.',
  "settings.connection.behavior.handshakeTimeoutMs": "Handshake Timeout",
  "settings.connection.behavior.handshakeTimeoutMsDesc": "Maximum time to wait for handshake completion after WebSocket connection is established.",
  "settings.connection.behavior.unlimited": "Unlimited",
  "settings.connection.behavior.limited": "Limited",
  "settings.connection.behavior.reset": "Reset",
  "settings.connection.behavior.save": "Save Connection Behavior",
  "settings.connection.behavior.cancel": "Cancel Changes",
  "settings.connection.behavior.saveSuccess": "Connection behavior settings saved",
  "settings.connection.behavior.saveFailed": "Save failed: {error}",
  // Settings — Connection status
  "settings.connection.status.connecting": "Connecting",
  "settings.connection.status.handshaking": "Handshaking",
  "settings.connection.status.online": "Online",
  "settings.connection.status.waitingRetry": "Waiting retry (attempt {attempt})",
  "settings.connection.status.waiting": "Waiting retry",
  "settings.connection.status.suspended": "System suspended",
  "settings.connection.status.connectionFailed": "Connection failed",
  "settings.connection.status.offline": "Offline",
  // Settings — Connection workspace
  "settings.connection.workspace.connectionStatus": "Connection status",
  "settings.connection.workspace.desiredState": "Desired state",
  "settings.connection.workspace.keepConnected": "Keep connected",
  "settings.connection.workspace.keepDisconnected": "Keep disconnected",
  "settings.connection.workspace.userId": "User ID",
  "settings.connection.workspace.notAssigned": "Not assigned",
  "settings.connection.workspace.sessionId": "Session ID",
  "settings.connection.workspace.notEstablished": "Not established",
  "settings.connection.workspace.resourceBaseUrl": "Resource URL",
  "settings.connection.workspace.autoFollow": "Auto-follow",
  "settings.connection.workspace.resourcePath": "Resource path",
  // Settings — Connection misc
  "settings.connection.initFailed": "Connection configuration initialization failed",
  "settings.connection.settingsStaleWarning": "Connection configuration has been updated by another window. Please save or discard current changes before syncing.",
  "settings.connection.resetFailed": "Connection configuration reset failed: {error}",
  // Settings — Model
  "settings.model.status.inUse": "In use",
  "settings.model.status.notLoaded": "Not loaded",
  "settings.model.currentModel": "Current model",
  "settings.model.noModelLoaded": "No model loaded",
  "settings.model.notLoadedWarn": "No model currently loaded",
  "settings.model.expressionReloadFailed": "Expression types saved, but model reload failed: {error}",
  // Settings — Advanced / Platform
  "settings.advanced.platform.unknown": "Unknown",
  "settings.advanced.platform.gameModeUnavailable": "Unavailable ({reason})",
  "settings.advanced.platform.gameModeNative": "Available (native window manager)",
  "settings.advanced.platform.gameModeHeuristic": "Available (active window heuristic)",
  "settings.advanced.platform.passThroughSupported": "Supported",
  "settings.advanced.platform.passThroughUnsupported": "Unsupported (current platform cannot forward mouse events stably)",
  "settings.advanced.platform.waylandNotice": "Wayland session: smart passthrough and auto-detect fullscreen are unavailable. Use an X11 environment for a better experience.",
  "settings.advanced.platform.linuxNotice": "Linux session: smart passthrough is unavailable, auto-update requires manual download from Releases.",
  "settings.advanced.platform.win32GameModeDisabled": "Auto-detection of fullscreen applications is disabled on this Windows platform: {reason}",
  // Settings — History
  "settings.history.direction.outgoing": "Sent",
  "settings.history.direction.incoming": "Received",
  "settings.history.clearTitle": "Clear History",
  "settings.history.clearContent": "Are you sure you want to clear all history? This action cannot be undone!",
  // Settings — Maintenance
  "settings.maintenance.clearCacheTitle": "Clear Cache",
  "settings.maintenance.clearCacheContent": "Are you sure you want to clear all cached data?",
  "settings.maintenance.resetSettingsTitle": "Reset Settings",
  "settings.maintenance.resetSettingsContent": "Are you sure you want to reset all settings? This action cannot be undone!",
  // Tray
  "tray.showMain": "Show Main Window",
  "tray.settings": "Settings",
  "tray.history": "History",
  "tray.quit": "Quit",
  "tray.status.connected": "Connected",
  "tray.status.connecting": "Connecting...",
  "tray.status.handshaking": "Handshaking...",
  "tray.status.waiting": "Waiting to reconnect",
  "tray.status.retrying": "Reconnecting...{seconds}s (attempt {attempt})",
  "tray.status.suspended": "Suspended",
  "tray.status.error": "Connection error",
  "tray.status.offline": "Offline",
  // Updater status
  "updater.notChecked": "Not checked for updates",
  "updater.checking": "Checking for updates...",
  "updater.manualChecking": "Manually checking for updates...",
  "updater.alreadyChecking": "Update check in progress, please wait",
  "updater.autoUpdateEnabled": "Auto-update enabled",
  "updater.autoCheckDisabled": "Auto-check disabled, you can still check manually",
  "updater.upToDate": "Already up to date",
  "updater.newVersionFound": "New version {version} found, downloading...",
  "updater.newVersionManual": "New version {version} found, available for manual download",
  "updater.downloading": "Downloading update: {percent}%",
  "updater.downloadedWaitReplace": "New version {version} downloaded, waiting to replace",
  "updater.downloadedWaitInstall": "New version {version} downloaded, waiting to install",
  "updater.downloadComplete": "New version {version} downloaded",
  "updater.error": "Auto-update error: {message}",
  "updater.checkFailed": "Update check failed: {message}",
  // Updater dialog
  "updater.dialog.newVersionTitle": "New Version Found",
  "updater.dialog.updateFailedTitle": "Update Failed",
  "updater.dialog.installPromptPortable": "Close the app and replace the portable update now?",
  "updater.dialog.installPromptRegular": "Restart and install the update now?",
  "updater.dialog.installNowPortable": "Replace Now",
  "updater.dialog.installNowRegular": "Install Now",
  "updater.dialog.later": "Later",
  "updater.checkInitiated": "Update check initiated",
  "updater.noInstalledDownload": "No downloaded update available to install",
  "updater.restartInstall": "Restarting to install update",
  "updater.closingReplace": "Closing app to replace portable update",
  "updater.portableReplaceFailed": "Failed to start portable update: {message}",
  // Updater disabled reasons
  "updater.disabled.dev": "Auto-update disabled in dev environment",
  "updater.disabled.platform": "Auto-update not supported on this platform",
  "updater.disabled.noConfig": "Missing auto-update config file (app-update.yml)",
  "updater.disabled.generic": "Auto-update unavailable",
  // Updater portable errors
  "updater.portable.exeNotFound": "Current portable executable path not found",
  "updater.portable.downloadNotFound": "Downloaded portable update file not found",
  "updater.portable.exeNotExist": "Current portable executable does not exist, cannot replace",
  "updater.portable.pathAbnormal": "Downloaded update file path is abnormal, cannot perform portable replacement",
  // Cubism download dialogs
  "cubism.download.title": "Live2D SDK Download",
  "cubism.download.message": "First launch requires downloading Live2D Cubism SDK",
  "cubism.download.detail": `The app needs to download Live2D Cubism Core to run properly.

Baseline: {baseline}
Source: {url}

Click "OK" to start download (~200KB).`,
  "cubism.download.successTitle": "Download Complete",
  "cubism.download.successMessage": "Live2D SDK download successful",
  "cubism.download.successDetail": "The app will continue to launch.",
  "cubism.download.failedTitle": "Download Failed",
  "cubism.download.failedMessage": "Live2D SDK download failed",
  "cubism.download.failedDetail": `Error: {error}

Please check your network connection and try again.`,
  "cubism.download.retryDetail": `Error: {error}

Attempt {attempt}/{max} failed. Would you like to retry?`,
  // Main process error dialogs
  "mainProcess.databaseInitFailed": "Database Initialization Failed",
  "mainProcess.databaseInitFailedDetail": `Failed to create or open database file. The app will exit.

Error details: {error}`,
  "mainProcess.initFailed": "Initialization Failed",
  "mainProcess.initFailedDetail": `An error occurred during app initialization. The app will exit.

{error}`,
  // Settings — Advanced shortcut
  "settings.advanced.shortcut.recordingShortcut": "Global Recording Shortcut",
  "settings.advanced.shortcut.pressKeys": "Press keys...",
  "settings.advanced.shortcut.clear": "Clear",
  "settings.advanced.shortcut.inactive": "Shortcut inactive. Press a new combination and select Register.",
  "settings.advanced.shortcut.register": "Register",
  "settings.advanced.shortcut.registered": "Registered",
  "settings.advanced.shortcut.maxDuration": "Max Recording Duration",
  "settings.advanced.shortcut.maxDurationHint": "seconds (max 60s)",
  // Shortcut
  "shortcut.occupiedOrInvalid": "Shortcut is occupied or invalid",
  // Settings — Connection workspace
  "settings.connection.workspace.description": "Current connection and session status information.",
  "settings.connection.workspace.currentModel": "Current Model",
  "settings.connection.workspace.sourceColor": "Theme Color",
  // Settings — Model current
  "settings.model.current.description": "View the currently loaded Live2D model information and confirm whether the theme color comes from the model palette.",
  "settings.model.current.notLoaded": "No model loaded",
  "settings.model.current.behavior": "Model Behavior",
  "settings.model.current.behaviorDesc": "While idle the model drifts subtly via a built-in procedural animation; motions and expressions are triggered by AstrBot perform commands. Settings are saved per model and applied immediately.",
  "settings.model.current.idleActivity": "Idle activity",
  "settings.model.current.idleActivityFeedback": "Directly scales the idle sway amplitude (0.4x–4x): higher means larger, more visible movement; lower keeps the model calmer. Breathing always stays on.",
  "settings.model.current.persistentExpressions": "Persistent expressions",
  "settings.model.current.persistentExpressionsPlaceholder": "Select expressions to keep active",
  "settings.model.current.persistentExpressionsFeedback": "Parameters of the selected expressions stay applied (e.g. watermark or outfit toggles) and are not overridden by performances.",
  "settings.model.current.expressions": "Expression Types",
  "settings.model.current.saveExpression": "Save Assignment",
  "settings.model.current.expressionDesc": "Assign exp3 expressions from the current model to fixed expression types. Multiple expressions can be assigned per type and one will be selected randomly during execution.",
  "settings.model.current.expressionProfilePath": "Configuration saved with model: {path}",
  "settings.model.current.unassigned": "Unassigned",
  "settings.model.current.noExpressions": "Current model has no assignable exp3 expressions",
  "settings.model.current.preferences": "Model Preferences",
  "settings.model.current.preferencesDesc": "Configure theme color following strategy. Changes take effect immediately.",
  "settings.model.current.scale": "Current Model Scale",
  "settings.model.current.resetScale": "Reset",
  "settings.model.current.themeFollowModel": "Theme follows current model",
  "settings.model.current.themeFollowFeedback": "When enabled, the interface theme will follow the current model color scheme; when disabled, manual or existing theme settings will be preserved.",
  "settings.model.current.currentThemeColor": "Current Theme Color",
  "settings.model.current.pickColor": "Pick color",
  "settings.model.current.resetAutoColor": "Restore auto extraction",
  "settings.model.current.syncStatus": "Sync Status",
  "settings.model.current.followingModel": "Following current model",
  "settings.model.current.waitingForModel": "Waiting for model to load",
  "settings.model.current.syncDisabled": "Auto-sync disabled",
  // Settings — Model library
  "settings.model.library.importModel": "Import Model",
  "settings.model.library.description": "Manage local Live2D model files. {count} model(s) in total.",
  "settings.model.library.modelCount": "{count} model(s)",
  "settings.model.library.current": "Current",
  "settings.model.library.reload": "Reload",
  "settings.model.library.load": "Load",
  "settings.model.library.delete": "Delete",
  "settings.model.library.formats": "Choose a folder with .model3.json or import a Live2DViewerEX .lpk file.",
  "settings.model.library.filter": "Search models",
  "settings.model.library.empty": "No models yet, please import one first",
  // Settings — Advanced behavior
  "settings.advanced.behavior.description": "Configure app startup behavior, notification strategy, and log level. Changes take effect immediately.",
  "settings.advanced.behavior.autoConnect": "Auto-connect on launch",
  "settings.advanced.behavior.resumeOnWake": "Auto-resume connection after system wake",
  "settings.advanced.behavior.retryEnabled": "Enable auto-retry",
  "settings.advanced.behavior.retryBaseDelay": "Retry base delay",
  "settings.advanced.behavior.retryMaxDelay": "Retry max delay",
  "settings.advanced.behavior.retryMaxAttempts": "Max retry attempts",
  "settings.advanced.behavior.retryUnlimited": "Leave empty for unlimited",
  "settings.advanced.behavior.handshakeTimeout": "Handshake timeout",
  "settings.advanced.behavior.recordingMode": "Recording mode",
  "settings.advanced.behavior.recordingModeHold": "Hold to talk",
  "settings.advanced.behavior.recordingModeToggle": "Click to toggle",
  "settings.advanced.behavior.recordingModeFeedback": "Hold to talk: press and hold to record, release to stop. Click to toggle: click once to start, click again to stop.",
  "settings.advanced.behavior.autoLoadLastModel": "Auto-load last model on launch",
  "settings.advanced.behavior.silenceDetection": "Enable silence detection during recording",
  "settings.advanced.behavior.silenceDetectionFeedback": "Automatically stop recording when no sound is detected for a period, reducing silent audio segments.",
  "settings.advanced.behavior.baseEventNotifications": "Basic event notification toasts",
  "settings.advanced.behavior.logLevel": "Log level",
  "settings.advanced.behavior.bubbleStackMax": "Max bubble count",
  "settings.advanced.behavior.bubbleFollowUpWindow": "Bubble follow-up window",
  "settings.advanced.behavior.imageInlineThreshold": "Image inline threshold",
  "settings.advanced.behavior.imageMaxSize": "Image max size",
  "settings.advanced.behavior.screenshotTarget": "Screenshot default target",
  "settings.advanced.behavior.screenshotActiveWindow": "Active window",
  "settings.advanced.behavior.screenshotDesktop": "Entire desktop",
  "settings.advanced.behavior.screenshotQuality": "Screenshot quality",
  "settings.advanced.behavior.screenshotMaxWidth": "Screenshot max width",
  "settings.advanced.behavior.desktopInteraction": "Desktop Interaction",
  "settings.advanced.behavior.desktopInteractionDesc": "Control desktop window always-on-top, mouse passthrough, and fullscreen app detection behavior. Changes are saved and take effect immediately.",
  "settings.advanced.behavior.alwaysOnTop": "Always on top",
  "settings.advanced.behavior.alwaysOnTopFeedback": "Keep the desktop character window above normal applications, suitable for scenarios requiring continuous character display.",
  "settings.advanced.behavior.passThroughMode": "Mouse pass-through",
  "settings.advanced.behavior.passThroughNone": "No pass-through",
  "settings.advanced.behavior.passThroughDynamic": "Smart pass-through",
  "settings.advanced.behavior.passThroughFull": "Full pass-through",
  "settings.advanced.behavior.passThroughNoneFeedback": "Mouse events respond normally in the model area without passing through to underlying apps.",
  "settings.advanced.behavior.passThroughDynamicFeedback": "Clickable only when hovering over the model or interactive controls; other areas pass through.",
  "settings.advanced.behavior.passThroughFullFeedback": "The main window ignores all mouse events, only operable via shortcuts and tray menu.",
  "settings.advanced.behavior.autoDetectFullscreen": "Auto-detect fullscreen apps",
  "settings.advanced.behavior.autoDetectFullscreenFeedback": "When a game or other fullscreen application is detected, automatically adjust window behavior with desktop mode; this option is disabled when unsupported by the current platform.",
  "settings.advanced.behavior.platformCapabilities": "Platform Capabilities",
  "settings.advanced.behavior.platformCapabilitiesDesc": "Features supported by the current system platform.",
  "settings.advanced.behavior.currentPlatform": "Current platform",
  "settings.advanced.behavior.gameModeLabel": "Auto-detect fullscreen apps",
  "settings.advanced.behavior.passThroughLabel": "Smart passthrough support",
  "settings.advanced.behavior.alwaysOnTopLevelLabel": "Always-on-top level strategy",
  // Units
  "settings.advanced.behavior.milliseconds": "ms",
  "settings.advanced.behavior.times": "times",
  "settings.advanced.behavior.bubbles": "bubbles",
  "settings.advanced.behavior.kb": "KB",
  "settings.advanced.behavior.mb": "MB",
  "settings.advanced.behavior.percent": "%",
  "settings.advanced.behavior.pixels": "px",
  // Settings — Advanced data
  "settings.advanced.data.description": "Manage app cache, logs, and settings data.",
  "settings.advanced.data.openLogs": "Open Logs Directory",
  "settings.advanced.data.exportLogs": "Export Recent Logs",
  "settings.advanced.data.clearCache": "Clear Cache",
  "settings.advanced.data.resetSettings": "Reset All Settings",
  "settings.advanced.data.downloadCubismCore": "Download Live2D SDK",
  "settings.advanced.data.exportConfig": "Export Config",
  "settings.advanced.data.importConfig": "Import Config",
  "settings.advanced.data.exportConfigSuccess": "Config exported to: {path}",
  "settings.advanced.data.exportConfigFailed": "Export failed: {error}",
  "settings.advanced.data.importConfigTitle": "Confirm Import Config",
  "settings.advanced.data.importConfigPreview": `Exported at: {exportedAt}
Connection settings: {connectionSettings}
Connection behavior: {behaviorSettings}
User config: {userConfigCount} items
UI settings: {localStorageCount} items

This will overwrite existing config. Continue?`,
  "settings.advanced.data.importConfigSuccess": "Config imported successfully",
  "settings.advanced.data.importConfigFailed": "Import failed: {error}",
  "settings.advanced.data.restartRequired": "Restart Recommended",
  "settings.advanced.data.restartRequiredDesc": "Config imported successfully. Restart the app to ensure all changes take effect.",
  "settings.advanced.data.storageTitle": "Local storage overview",
  "settings.advanced.data.actionsTitle": "Maintenance",
  "settings.advanced.data.refreshStorage": "Refresh stats",
  "settings.advanced.data.storageLoadFailed": "Failed to load storage stats: {error}",
  "settings.advanced.data.appDataPath": "Data directory",
  "settings.advanced.data.storageMode.development": "Development",
  "settings.advanced.data.storageMode.installed": "Installed",
  "settings.advanced.data.storageMode.portable": "Portable",
  "settings.advanced.data.metricDatabaseFile": "Database file",
  "settings.advanced.data.metricDatabaseVersion": "Schema v{version}",
  "settings.advanced.data.metricResourceBlob": "Embedded message media",
  "settings.advanced.data.metricResourceCount": "{count} files",
  "settings.advanced.data.metricModelsDir": "Model library",
  "settings.advanced.data.metricModelCount": "{count} models",
  "settings.advanced.data.metricLogs": "Log files",
  "settings.advanced.data.metricLogFiles": "{count} files",
  "settings.advanced.data.metricCubismCore": "Live2D Core",
  "settings.advanced.data.cubismNotInstalled": "Not installed",
  "settings.advanced.data.metricSessions": "Sessions",
  "settings.advanced.data.metricMessageRows": "{count} message rows",
  "settings.advanced.data.metricPerformances": "Performances",
  "settings.advanced.data.metricPerformancesInterrupted": "{count} interrupted",
  "settings.advanced.data.metricResourceDedup": "Media fingerprints",
  "settings.advanced.data.resourceBreakdownTitle": "Embedded media by type",
  "settings.advanced.data.dataSpan": "Message time span",
  // Common
  "common.yes": "Yes",
  "common.no": "No",
  // Settings — Advanced watcher
  "settings.advanced.watcher.unsaved": "Unsaved",
  "settings.advanced.watcher.synced": "Synced",
  "settings.advanced.watcher.discardChanges": "Discard Changes",
  "settings.advanced.watcher.saveChanges": "Save Changes",
  "settings.advanced.watcher.resetDefault": "Reset to Default",
  "settings.advanced.watcher.basicSwitches": "Basic Switches",
  "settings.advanced.watcher.basicSwitchesDesc": "Monitor window changes to let AI proactively perceive your actions. Changes here remain as local drafts until saved.",
  "settings.advanced.watcher.enableWatcher": "Enable window watcher",
  "settings.advanced.watcher.enableAppLaunch": "Enable app launch detection",
  "settings.advanced.watcher.appLaunchFeedback": "When disabled, new app launches will no longer trigger proactive desktop events, but other watcher configurations are preserved.",
  "settings.advanced.watcher.monitorFrequency": "Monitoring Frequency",
  "settings.advanced.watcher.monitorFrequencyDesc": "Adjust event trigger rate limiting to prevent AI from responding too frequently.",
  "settings.advanced.watcher.globalInterval": "Global rate limit (ms)",
  "settings.advanced.watcher.globalIntervalFeedback": "Minimum interval between any two events. Default: 1000ms (1 second).",
  "settings.advanced.watcher.perWindowInterval": "Per-window rate limit (ms)",
  "settings.advanced.watcher.perWindowIntervalFeedback": "Minimum interval between two events from the same window. Default: 3000ms (3 seconds).",
  "settings.advanced.watcher.minInterval": "Minimum interval (ms)",
  "settings.advanced.watcher.minIntervalFeedback": "Prevents excessively frequent triggers. Default: 100ms.",
  "settings.advanced.watcher.globalIntervalPlaceholder": "Default 1000ms",
  "settings.advanced.watcher.perWindowIntervalPlaceholder": "Default 3000ms",
  "settings.advanced.watcher.minIntervalPlaceholder": "Default 100ms",
  "settings.advanced.watcher.monitorEvents": "Monitor Events",
  "settings.advanced.watcher.monitorEventsDesc": "Select the window change types to monitor.",
  "settings.advanced.watcher.eventFocus": "Window focus (app open/switch)",
  "settings.advanced.watcher.eventBlur": "Window blur",
  "settings.advanced.watcher.eventCreate": "Window create",
  "settings.advanced.watcher.eventDestroy": "Window close",
  "settings.advanced.watcher.eventFullscreen": "Window enter fullscreen",
  "settings.advanced.watcher.eventWindowed": "Window exit fullscreen",
  "settings.advanced.watcher.eventResize": "Window resize",
  "settings.advanced.watcher.eventMove": "Window move",
  "settings.advanced.watcher.eventMinimize": "Window minimize",
  "settings.advanced.watcher.eventMaximize": "Window maximize",
  "settings.advanced.watcher.eventRestore": "Window restore",
  "settings.advanced.watcher.aiResponseMode": "AI Response Mode",
  "settings.advanced.watcher.aiResponseModeDesc": "Choose how AI responds to window events.",
  "settings.advanced.watcher.aiModeFirstOpen": "Respond only on first app open",
  "settings.advanced.watcher.aiModeEverySwitch": "Respond on every app switch",
  "settings.advanced.watcher.aiModeSpecificApps": "Respond only for specific apps",
  "settings.advanced.watcher.specificAppsList": "Specific app list (one process name per line)",
  "settings.advanced.watcher.ignoreRules": "Ignore Rules",
  "settings.advanced.watcher.ignoreRulesDesc": "Configure additional processes and windows to ignore. System-critical processes are already built-in; rules added here merge with built-in rules.",
  "settings.advanced.watcher.builtinRules": "Built-in ignore rules (always active)",
  "settings.advanced.watcher.builtinRulesContent": `Processes: dwm.exe, csrss.exe, explorer.exe, SearchUI.exe and other system processes
Titles: Program Manager, Lock Screen, Task Switching and other system windows`,
  "settings.advanced.watcher.ignoreProcessNames": "Additional ignored process names (one per line)",
  "settings.advanced.watcher.ignoreProcessNamesPlaceholder": "Enter additional process names to ignore...",
  "settings.advanced.watcher.ignoreProcessNamesFeedback": "These process names merge with built-in rules to filter out processes that should not trigger AI responses.",
  "settings.advanced.watcher.ignoreTitleKeywords": "Additional ignored window title keywords (one per line)",
  "settings.advanced.watcher.ignoreTitleKeywordsPlaceholder": "Enter additional title keywords to ignore...",
  "settings.advanced.watcher.ignoreTitleKeywordsFeedback": "Windows with titles containing these keywords will be ignored.",
  // Settings — History messages
  "settings.history.messages.searchPlaceholder": "Search messages...",
  "settings.history.messages.direction": "Direction",
  "settings.history.messages.clear": "Clear",
  "settings.history.messages.refresh": "Refresh",
  "settings.history.messages.total": "{count} message(s) in total",
  "settings.history.messages.me": "Me",
  "settings.history.messages.unknownSource": "Unknown source",
  // Settings — History statistics
  "settings.history.statistics.description": "Message trends and content distribution statistics.",
  "settings.history.statistics.messageTrend": "Message Trends",
  "settings.history.statistics.contentDistribution": "Content Distribution",
  "settings.history.statistics.activeHours": "Active Hours",
  "settings.history.statistics.messageCount": "Messages",
  "settings.history.statistics.usageCount": "Usage",
  "settings.history.statistics.text": "Text",
  "settings.history.statistics.image": "Images",
  "settings.history.statistics.audio": "Audio",
  "settings.history.statistics.video": "Video",
  // Common error fallbacks
  "error.unknown": "Unknown error",
  "error.platformNotSupported": "Current platform not supported",
  "error.capabilityUnavailable": "Capability unavailable",
  "error.resourceIdEmpty": "Resource identifier cannot be empty",
  "error.resourceIdIllegalPath": "Resource identifier contains illegal path segments",
  "error.resourceRequestFailed": "Resource request failed ({status})",
  "error.resourceNotResolvable": "Message resource cannot be resolved to downloadable URL: {name}",
  "error.resourceMixedWrite": "Message contains both localized and unlocalized resources, rejecting mixed write",
  "error.databaseNotInitialized": "Database not initialized",
  "error.notConnectedToServer": "Not connected to server",
  "error.connectionSuperseded": "Connection request superseded by a newer lifecycle operation",
  "error.connectionControllerNotInitialized": "Connection controller not initialized",
  "error.connectionControllerInitFailed": "Connection controller initialization failed",
  "error.modelPathEmpty": "Model path cannot be empty",
  "error.unsupportedModelPathFormat": "Unsupported model path format: {path}",
  "error.modelNameEmpty": "Model name cannot be empty",
  "error.modelNameIllegal": "Model name is invalid",
  "error.selectValidModelFolder": "Please select a valid model folder",
  "error.cubism2ModelUnsupported": "Detected .model.json (Cubism 2) model. Cubism 2 has been deprecated, please use a .model3.json model instead.",
  "error.model3NotFound": "No .model3.json model file found in this folder",
  "error.modelResourceIncomplete": "Model resources incomplete",
  "error.desktopSourceUnavailable": "Unable to get desktop capture source",
  "error.screenshotSourceUnavailable": "Screenshot source unavailable, please try again later",
  "error.unknownTool": "Unknown tool: {name}",
  "error.localHistoryResourceMissing": "Local history resource does not exist",
  "error.onlyHttpMailtoProtocol": "Only http/https/mailto protocol links are supported",
  "error.onlyResourceProtocol": "Only http/https/data/history-resource protocol resources are supported",
  "error.onlyResourceProtocolSave": "Only http/https/data/history-resource protocol resources can be saved",
  "error.windowNotFound": "Current window not found",
  "error.settingsWindowMismatch": "Settings window state mismatch",
  "error.cannotGetWindowInstance": "Cannot get window instance",
  "error.cubismConfigMissing": "Missing cubism.core config in package.json: {path}",
  "error.targetNotDirectory": "Parent of target path is not a directory: {dir}",
  "error.redirectLimitExceeded": "Redirect limit exceeded",
  "error.downloadFailed": "Download failed: {status}",
  "error.attachmentTooLarge": "Attachment size exceeds inline limit ({limit} bytes) and server does not support resource upload",
  "error.resourceUploadFailed": "Resource upload failed, cannot send large attachment",
  "error.sdkDownloadFailed": "SDK download failed",
  "error.cubism3Only": "This version only supports Cubism 3/4 .model3.json models.",
  "error.modelFileNotSpecified": "Model file name not specified in model configuration",
  "error.webglContextFailed": "Cannot get WebGL context",
  "error.microphoneAccess": "Cannot access microphone, please check permissions",
  "error.recordingNotStarted": "Recording not started",
  "error.recordingAlreadyStopped": "Recording already stopped",
  "error.saveOfflineHistoryFailed": "Failed to save offline history messages",
  "error.createTextureFailed": "Failed to create texture",
  "error.loadTextureFailed": "Failed to load texture: {path}",
  "error.loadFileFailed": "Failed to load file: {path} ({status})",
  "error.expressionFallbackWarning": "Expression file had no executable parameters, fell back to native expression runtime",
  "error.desktopBehaviorIllegalParam": "desktopBehavior:requestReveal parameter is invalid",
  "error.domainNotInjected": "{name} not injected",
  "error.textureLoadAllFailed": "Texture loading failed: {textures}",
  "error.webglContextNotInitialized": "WebGL context not initialized",
  // Settings — History media viewer
  "settings.history.mediaViewer.imageAlt": "History message image enlarged preview",
  "settings.history.mediaViewer.closeHint": "Press ESC or click empty area to close",
  // Settings — Model config
  "settings.modelConfig.noModel": "No model loaded, please load a model in the main window first",
  "settings.modelConfig.motions": "Motion Alias Configuration",
  "settings.modelConfig.motionsDesc": "Define memorable aliases for model motions for protocol calls",
  "settings.modelConfig.expressions": "Expression Alias Configuration",
  "settings.modelConfig.expressionsDesc": "Define memorable aliases for model expressions for protocol calls",
  "settings.modelConfig.autoGenerate": "Auto-generate Aliases",
  "settings.modelConfig.enabled": "Enabled",
  "settings.modelConfig.motionId": "Motion ID",
  "settings.modelConfig.expressionId": "Expression ID",
  "settings.modelConfig.alias": "Alias",
  "settings.modelConfig.category": "Category",
  "settings.modelConfig.idle": "Idle",
  "settings.modelConfig.action": "Action",
  "settings.modelConfig.description": "Description",
  "settings.modelConfig.save": "Save Config",
  "settings.modelConfig.reload": "Reload",
  "settings.modelConfig.saved": "Configuration saved",
  "settings.modelConfig.saveFailed": "Save failed",
  "settings.modelConfig.generated": "Aliases auto-generated",
  "settings.modelConfig.motionCount": "{count} motion(s) (from model3.json / scan; duplicate files deduped)",
  "settings.modelConfig.preview": "Preview",
  "settings.modelConfig.previewFailed": "Preview failed (load the model in the main window first)",
  "settings.modelConfig.captureThumbnail": "Capture thumbnail",
  "settings.modelConfig.thumbnailCaptured": "Main window captured",
  "settings.modelConfig.thumbnailFailed": "Failed to capture thumbnail",
  "settings.model.parameters.title": "Model Parameters",
  "settings.page.model.parameters.desc": "Inspect and adjust all Cubism parameters of the current Live2D model in real time."
}, lu = {
  "zh-CN": Nv,
  en: Ov
};
let Ip = "zh-CN";
function Lv(e) {
  Ip = e;
}
function Q(e, t) {
  var r;
  let n = ((r = lu[Ip]) == null ? void 0 : r[e]) ?? lu["zh-CN"][e] ?? String(e);
  if (t)
    for (const [i, o] of Object.entries(t))
      n = n.replace(new RegExp(`\\{${i}\\}`, "g"), String(o));
  return n;
}
let _t = null;
const kv = Vc(import.meta.url), uu = 2, bs = {
  userId: Pt.userId,
  userName: Pt.userName
};
function Zc(e, t) {
  e.pragma(`user_version = ${Math.max(0, Math.floor(t))}`);
}
function Fv(e) {
  const t = e.pragma("user_version", { simple: !0 });
  return Number.isFinite(t) ? Math.max(0, Math.floor(Number(t))) : 0;
}
function Uv(e) {
  e.exec(`
    CREATE TABLE IF NOT EXISTS user_config (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      message_id TEXT UNIQUE NOT NULL,
      session_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      user_name TEXT,
      message_type TEXT NOT NULL,
      direction TEXT NOT NULL,
      content TEXT NOT NULL,
      raw_text TEXT,
      timestamp INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_messages_timestamp ON messages(timestamp DESC);
    CREATE INDEX IF NOT EXISTS idx_messages_session ON messages(session_id);
    CREATE INDEX IF NOT EXISTS idx_messages_type ON messages(message_type);
    CREATE INDEX IF NOT EXISTS idx_messages_session_direction_timestamp ON messages(session_id, direction, timestamp DESC);

    CREATE TABLE IF NOT EXISTS performances (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      message_id TEXT NOT NULL,
      sequence TEXT NOT NULL,
      duration INTEGER,
      interrupted INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (message_id) REFERENCES messages(message_id)
    );

    CREATE INDEX IF NOT EXISTS idx_performances_message ON performances(message_id);

    CREATE TABLE IF NOT EXISTS statistics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      hour INTEGER,
      message_count INTEGER DEFAULT 0,
      text_count INTEGER DEFAULT 0,
      image_count INTEGER DEFAULT 0,
      audio_count INTEGER DEFAULT 0,
      video_count INTEGER DEFAULT 0,
      motion_usage TEXT,
      expression_usage TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE UNIQUE INDEX IF NOT EXISTS idx_statistics_date_hour ON statistics(date, hour);
  `), Zc(e, 1);
}
function Mv(e) {
  e.exec(`
    CREATE TABLE IF NOT EXISTS message_resources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      message_id TEXT NOT NULL,
      content_index INTEGER NOT NULL,
      media_type TEXT NOT NULL,
      mime TEXT NOT NULL,
      file_name TEXT,
      size_bytes INTEGER NOT NULL,
      sha256 TEXT NOT NULL,
      source_kind TEXT,
      source_url TEXT,
      source_rid TEXT,
      data BLOB NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(message_id, content_index),
      FOREIGN KEY (message_id) REFERENCES messages(message_id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_message_resources_message_id ON message_resources(message_id);
    CREATE INDEX IF NOT EXISTS idx_message_resources_sha256 ON message_resources(sha256);
  `), Zc(e, 2);
}
function Bv(e) {
  let t = Fv(e);
  t < 1 && (Uv(e), t = 1), t < 2 && (Mv(e), t = 2), t !== uu && Zc(e, uu);
}
function $v(e) {
  var r, i;
  e.exec(`
    CREATE VIRTUAL TABLE IF NOT EXISTS messages_fts USING fts5(
      raw_text,
      content='messages',
      content_rowid='id',
      tokenize='trigram'
    );

    CREATE TRIGGER IF NOT EXISTS messages_fts_ai AFTER INSERT ON messages BEGIN
      INSERT INTO messages_fts(rowid, raw_text)
      VALUES (new.id, COALESCE(new.raw_text, ''));
    END;

    CREATE TRIGGER IF NOT EXISTS messages_fts_ad AFTER DELETE ON messages BEGIN
      INSERT INTO messages_fts(messages_fts, rowid, raw_text)
      VALUES ('delete', old.id, COALESCE(old.raw_text, ''));
    END;

    CREATE TRIGGER IF NOT EXISTS messages_fts_au AFTER UPDATE ON messages BEGIN
      INSERT INTO messages_fts(messages_fts, rowid, raw_text)
      VALUES ('delete', old.id, COALESCE(old.raw_text, ''));
      INSERT INTO messages_fts(rowid, raw_text)
      VALUES (new.id, COALESCE(new.raw_text, ''));
    END;
  `);
  const t = ((r = e.prepare("SELECT COUNT(*) AS count FROM messages").get()) == null ? void 0 : r.count) || 0;
  if (t === 0)
    return;
  (((i = e.prepare("SELECT COUNT(*) AS count FROM messages_fts").get()) == null ? void 0 : i.count) || 0) !== t && e.prepare("INSERT INTO messages_fts(messages_fts) VALUES ('rebuild')").run();
}
function qv() {
  if (_t) return _t;
  const e = z.join(Bn(), "history.db");
  console.log("[数据库] 使用路径:", e);
  const t = kv.resolve("better-sqlite3/package.json"), n = Rv(t);
  return _t = ge.existsSync(n) ? new eu(e, { nativeBinding: n }) : new eu(e), _t.pragma("journal_mode = WAL"), _t.pragma("foreign_keys = ON"), Bv(_t), $v(_t), console.log("[数据库] 初始化完成:", e), _t;
}
function st() {
  if (!_t)
    throw new Error(Q("error.databaseNotInitialized"));
  return _t;
}
function Wv() {
  _t && (_t.close(), _t = null, console.log("[数据库] 已关闭"));
}
function Hv(e) {
  const t = st(), n = Pp(e.direction);
  if (!n)
    throw new Error(`无效的消息方向: ${e.direction}`);
  t.prepare(`
    INSERT INTO messages (
      message_id, session_id, user_id, user_name,
      message_type, direction, content, raw_text, timestamp
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(message_id) DO UPDATE SET
      session_id = excluded.session_id,
      user_id = excluded.user_id,
      user_name = excluded.user_name,
      message_type = excluded.message_type,
      direction = excluded.direction,
      content = excluded.content,
      raw_text = excluded.raw_text,
      timestamp = excluded.timestamp
  `).run(
    e.messageId,
    e.sessionId,
    e.userId,
    e.userName || null,
    e.messageType,
    n,
    JSON.stringify(e.content),
    e.rawText || null,
    e.timestamp
  );
}
function jv(e) {
  st().prepare(`
    INSERT INTO performances (message_id, sequence, duration, interrupted)
    VALUES (?, ?, ?, ?)
  `).run(
    e.messageId,
    JSON.stringify(e.sequence),
    e.duration || null,
    e.interrupted ? 1 : 0
  );
}
function Dp(e, t) {
  st().prepare(
    `
    UPDATE messages
    SET content = ?
    WHERE message_id = ?
  `
  ).run(JSON.stringify(t), e);
}
function Gv(e, t) {
  st().prepare(
    `
    UPDATE performances
    SET sequence = ?
    WHERE message_id = ?
  `
  ).run(JSON.stringify(t), e);
}
function zv(e) {
  const t = st();
  t.transaction(() => {
    t.prepare("DELETE FROM performances WHERE message_id = ?").run(e), t.prepare("DELETE FROM message_resources WHERE message_id = ?").run(e), t.prepare("DELETE FROM messages WHERE message_id = ?").run(e);
  })();
}
function xp(e) {
  let t = " WHERE 1=1";
  const n = [];
  if (e.startDate && (t += " AND timestamp >= ?", n.push(e.startDate)), e.endDate && (t += " AND timestamp <= ?", n.push(e.endDate)), e.messageType && (t += " AND message_type = ?", n.push(e.messageType)), e.direction) {
    const r = Pp(e.direction);
    if (!r)
      return { clause: "__INVALID__", params: [] };
    t += " AND direction = ?", n.push(r);
  }
  if (e.keyword) {
    const r = Tv(e.keyword);
    t += r.clause, n.push(...r.params);
  }
  return { clause: t, params: n };
}
function Vv(e) {
  const t = st(), { clause: n, params: r } = xp(e);
  if (n === "__INVALID__") return [];
  let i = `SELECT * FROM messages${n}`;
  return i += " ORDER BY timestamp ASC", e.limit && (i += " LIMIT ?", r.push(e.limit)), e.offset && (i += " OFFSET ?", r.push(e.offset)), t.prepare(i).all(...r);
}
function Kv(e) {
  st().prepare(`
    INSERT INTO statistics (
      date, hour, message_count, text_count, image_count,
      audio_count, video_count, motion_usage, expression_usage
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(date, hour) DO UPDATE SET
      message_count = message_count + excluded.message_count,
      text_count = text_count + excluded.text_count,
      image_count = image_count + excluded.image_count,
      audio_count = audio_count + excluded.audio_count,
      video_count = video_count + excluded.video_count,
      motion_usage = excluded.motion_usage,
      expression_usage = excluded.expression_usage,
      updated_at = CURRENT_TIMESTAMP
  `).run(
    e.date,
    e.hour,
    e.messageCount,
    e.textCount,
    e.imageCount,
    e.audioCount,
    e.videoCount,
    JSON.stringify(e.motionUsage),
    JSON.stringify(e.expressionUsage)
  );
}
function Yv(e, t) {
  return st().prepare(`
    SELECT * FROM statistics
    WHERE date BETWEEN ? AND ?
    ORDER BY date, hour
  `).all(e, t);
}
function Xv(e, t) {
  const i = st().prepare(`
    SELECT AVG(
      incoming.timestamp - (
        SELECT MAX(outgoing.timestamp)
        FROM messages outgoing
        WHERE outgoing.session_id = incoming.session_id
          AND outgoing.direction = 'outgoing'
          AND outgoing.timestamp <= incoming.timestamp
      )
    ) AS avg_response_time
    FROM messages incoming
    WHERE incoming.direction = 'incoming'
      AND incoming.timestamp BETWEEN ? AND ?
      AND EXISTS (
        SELECT 1
        FROM messages outgoing
        WHERE outgoing.session_id = incoming.session_id
          AND outgoing.direction = 'outgoing'
          AND outgoing.timestamp <= incoming.timestamp
      )
  `).get(e, t), o = i == null ? void 0 : i.avg_response_time;
  return Number.isFinite(o) ? Math.round(o) : 0;
}
function Np(e) {
  const t = st(), { clause: n, params: r } = xp(e);
  return n === "__INVALID__" ? 0 : t.prepare(`SELECT COUNT(*) as count FROM messages${n}`).get(...r).count;
}
function Jv() {
  st().exec(`
    DELETE FROM performances;
    DELETE FROM message_resources;
    DELETE FROM messages;
    DELETE FROM statistics;
    VACUUM;
  `), console.log("[数据库] 历史记录已清空");
}
function gt(e) {
  const r = st().prepare("SELECT value FROM user_config WHERE key = ?").get(e);
  return r ? r.value : null;
}
function yt(e, t) {
  st().prepare(`
    INSERT INTO user_config (key, value, updated_at)
    VALUES (?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(key) DO UPDATE SET
      value = excluded.value,
      updated_at = CURRENT_TIMESTAMP
  `).run(e, t);
}
function Op() {
  let e = gt(bs.userId);
  return e || (e = St.randomUUID(), yt(bs.userId, e)), e;
}
function el() {
  const e = gt(bs.userName);
  return !e || e.trim() === "" ? null : e;
}
function Qv(e) {
  yt(bs.userName, e);
}
const hn = {
  alwaysOnTop: !0,
  fullPassThrough: !1,
  dynamicPassThrough: !0,
  autoDetectFullscreen: !1
};
function du(e) {
  const t = e && typeof e == "object" ? e : {};
  return {
    alwaysOnTop: typeof t.alwaysOnTop == "boolean" ? t.alwaysOnTop : hn.alwaysOnTop,
    fullPassThrough: typeof t.fullPassThrough == "boolean" ? t.fullPassThrough : hn.fullPassThrough,
    dynamicPassThrough: typeof t.dynamicPassThrough == "boolean" ? t.dynamicPassThrough : hn.dynamicPassThrough,
    autoDetectFullscreen: typeof t.autoDetectFullscreen == "boolean" ? t.autoDetectFullscreen : hn.autoDetectFullscreen
  };
}
function Zv(e, t) {
  const n = du(e), r = du({
    ...n,
    ...t && typeof t == "object" ? t : {}
  });
  return {
    alwaysOnTop: r.alwaysOnTop,
    fullPassThrough: r.fullPassThrough,
    dynamicPassThrough: r.dynamicPassThrough,
    autoDetectFullscreen: r.autoDetectFullscreen
  };
}
const pn = {
  alwaysOnTop: Pt.alwaysOnTop,
  fullPassThrough: Pt.fullPassThrough,
  dynamicPassThrough: Pt.dynamicPassThrough,
  autoDetectFullscreen: Pt.autoDetectFullscreen
};
function qi(e, t) {
  return e === null ? t : e === "true";
}
function Lp() {
  return {
    alwaysOnTop: qi(
      gt(pn.alwaysOnTop),
      hn.alwaysOnTop
    ),
    fullPassThrough: qi(
      gt(pn.fullPassThrough),
      hn.fullPassThrough
    ),
    dynamicPassThrough: qi(
      gt(pn.dynamicPassThrough),
      hn.dynamicPassThrough
    ),
    autoDetectFullscreen: qi(
      gt(pn.autoDetectFullscreen),
      hn.autoDetectFullscreen
    )
  };
}
function ew(e) {
  const t = Zv(Lp(), e);
  return yt(pn.alwaysOnTop, String(t.alwaysOnTop)), yt(pn.fullPassThrough, String(t.fullPassThrough)), yt(
    pn.dynamicPassThrough,
    String(t.dynamicPassThrough)
  ), yt(
    pn.autoDetectFullscreen,
    String(t.autoDetectFullscreen)
  ), t;
}
function tw() {
  return {
    modelReady: !1,
    backgroundPaused: !1,
    gameModeHidden: !1
  };
}
function mo(e, t, n) {
  const r = t.modelReady && !t.backgroundPaused && !t.gameModeHidden;
  return {
    visible: r,
    alwaysOnTop: r && e.alwaysOnTop,
    zOrderLevel: n.alwaysOnTopLevel
  };
}
const kp = "astrbot-live2d", nw = "logs", $s = 14, rw = $s * 24 * 60 * 60 * 1e3, Fp = new RegExp(
  `^${kp}-(\\d{4}-\\d{2}-\\d{2})(?:\\.(\\d+))?\\.log$`
), ms = 20 * 1024 * 1024, iw = 2e3, sw = 5, ow = 20, go = 80, aw = /(token|password|secret|api[-_]?key|authorization|cookie)/i, cw = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40
}, lw = {
  debug: 10,
  info: 20
};
let Wi = null, gs = "", ys = "", li = 0, tr = 0, Bt = null, fu = !1, hu = !1, sr = "info", Fc = "";
const uw = {
  debug: console.debug.bind(console),
  log: console.log.bind(console),
  info: console.info.bind(console),
  warn: console.warn.bind(console),
  error: console.error.bind(console)
};
function or(e) {
  try {
    process.stderr.write(`${e}
`);
  } catch {
  }
}
function dw() {
  try {
    return Bn();
  } catch {
    return xe.join(process.cwd(), "userData");
  }
}
function Up(e) {
  je.mkdirSync(e, { recursive: !0 });
}
function Mp(e) {
  const t = e.getFullYear(), n = String(e.getMonth() + 1).padStart(2, "0"), r = String(e.getDate()).padStart(2, "0");
  return `${t}-${n}-${r}`;
}
function fw(e) {
  const t = e.match(Fp);
  if (!t)
    return null;
  const r = (/* @__PURE__ */ new Date(`${t[1]}T00:00:00`)).getTime();
  return Number.isFinite(r) ? r : null;
}
function hw(e) {
  return cw[e] >= lw[sr];
}
function pu(e, t) {
  const n = t > 0 ? `.${t}` : "";
  return xe.join(vn(), `${kp}-${e}${n}.log`);
}
function mu(e) {
  try {
    return je.statSync(e).size;
  } catch {
    return 0;
  }
}
function Bp() {
  if (Bt) {
    try {
      Bt.end();
    } catch {
    }
    Bt = null;
  }
}
function pw(e, t) {
  const n = Mp(e);
  if (Bt && gs === n && li + t <= ms)
    return Bt;
  const r = gs !== n;
  Bp(), r ? tr = 0 : li + t > ms && (tr += 1);
  let i = pu(n, tr), o = mu(i);
  for (; o > 0 && o + t > ms; )
    tr += 1, i = pu(n, tr), o = mu(i);
  return ys && ys !== i && !r && or(`[logger] rotated log file: ${xe.basename(i)}`), Bt = je.createWriteStream(i, { flags: "a", encoding: "utf8" }), gs = n, ys = i, li = o, Bt.on("error", (s) => {
    or(
      `[logger] stream error: ${s instanceof Error ? s.message : String(s)}`
    );
  }), Bt;
}
function nr(e, t = iw) {
  if (e.startsWith("data:")) {
    const n = e.indexOf(","), r = n >= 0 ? e.slice(0, n + 1) : e.slice(0, 120);
    return `${r}<省略 ${Math.max(0, e.length - r.length)} 字符>`;
  }
  return e.length <= t ? e : `${e.slice(0, t)}...(总长 ${e.length} 字符)`;
}
function $p(e) {
  if (e instanceof Error) {
    const t = typeof e.code == "string" ? e.code : void 0;
    return {
      name: e.name,
      message: nr(e.message),
      stack: e.stack ? nr(e.stack, 6e3) : void 0,
      code: t
    };
  }
  if (e && typeof e == "object") {
    const t = e;
    if (typeof t.message == "string" || typeof t.stack == "string")
      return {
        name: typeof t.name == "string" ? t.name : "UnknownError",
        message: typeof t.message == "string" ? nr(t.message) : String(e),
        stack: typeof t.stack == "string" ? nr(t.stack, 6e3) : void 0,
        code: typeof t.code == "string" || typeof t.code == "number" ? t.code : void 0
      };
  }
  return {
    message: nr(String(e))
  };
}
function Ss(e, t = /* @__PURE__ */ new WeakSet(), n = 0) {
  if (typeof e == "string")
    return nr(e);
  if (typeof e == "number" || typeof e == "boolean" || e === null || e === void 0)
    return e;
  if (typeof e == "bigint")
    return e.toString();
  if (typeof e == "function")
    return `[Function:${e.name || "anonymous"}]`;
  if (typeof e == "symbol")
    return e.toString();
  if (e instanceof Error)
    return $p(e);
  if (e instanceof Date)
    return Number.isNaN(e.getTime()) ? "Invalid Date" : e.toISOString();
  if (Buffer.isBuffer(e))
    return {
      __type: "buffer",
      length: e.length
    };
  if (!e || typeof e != "object")
    return String(e);
  if (t.has(e))
    return "[Circular]";
  if (n >= sw)
    return Array.isArray(e) ? `[Array:${e.length}]` : "[Object]";
  if (t.add(e), Array.isArray(e)) {
    const o = e.slice(0, ow).map((s) => Ss(s, t, n + 1));
    return t.delete(e), {
      __type: "array",
      length: e.length,
      preview: o
    };
  }
  const r = {}, i = Object.entries(e);
  for (const [o, s] of i.slice(0, go))
    r[o] = aw.test(o) ? "***" : Ss(s, t, n + 1);
  return i.length > go && (r.__truncatedKeys = i.length - go), t.delete(e), r;
}
function mw(e) {
  if (!e || Object.keys(e).length === 0)
    return "";
  try {
    return ` meta=${JSON.stringify(Ss(e))}`;
  } catch {
    return ` meta=${qp(Ss(e))}`;
  }
}
function gw(e) {
  const t = String(e || "main").trim().replace(/\s+/g, ":");
  return t ? t.slice(0, 120) : "main";
}
function yw(e) {
  const t = String(e || "event").trim();
  return t ? t.slice(0, 160) : "event";
}
function qp(e) {
  if (typeof e == "string")
    return e;
  if (e instanceof Error)
    return e.stack || `${e.name}: ${e.message}`;
  try {
    return Vy.inspect(e, {
      depth: 6,
      breakLength: 140,
      compact: !0,
      maxArrayLength: 100,
      maxStringLength: 1e4
    });
  } catch {
    try {
      return JSON.stringify(e);
    } catch {
      return String(e);
    }
  }
}
function vw(e, t, n, r) {
  const i = r.toISOString(), o = process.pid, s = n.map((a) => qp(a)).join(" ");
  return `[${i}] [${t}] [${e.toUpperCase()}] [pid:${o}] ${s}`;
}
function br(e, t) {
  const n = uw[e];
  console[e] = (...r) => {
    Xe(t, "main", ...r), n(...r);
  };
}
function ww(e) {
  switch ((e || "").toLowerCase()) {
    case "debug":
      return "debug";
    case "warn":
      return "warn";
    case "error":
      return "error";
    case "info":
    default:
      return "info";
  }
}
function Ew(e) {
  return (e || "").toLowerCase() === "debug" ? "debug" : "info";
}
function tl() {
  return $s;
}
function Wp() {
  return ms;
}
function Hp() {
  return sr;
}
function jp(e) {
  const t = Ew(e), n = sr !== t;
  return sr = t, n && Xe("info", "main", `日志级别已切换为: ${t}`), sr;
}
function Gp(e = /* @__PURE__ */ new Date()) {
  const t = Mp(e);
  if (Fc === t)
    return;
  Fc = t;
  const n = e.getTime() - rw, r = vn();
  let i = [];
  try {
    i = je.readdirSync(r, { withFileTypes: !0 });
  } catch (s) {
    or(
      `[logger] failed to read log directory for cleanup: ${s instanceof Error ? s.message : String(s)}`
    );
    return;
  }
  let o = 0;
  for (const s of i) {
    if (!s.isFile())
      continue;
    const a = s.name;
    if (!Fp.test(a))
      continue;
    const c = xe.join(r, a);
    let d = !1;
    try {
      d = je.statSync(c).mtimeMs < n;
    } catch {
      const l = fw(a);
      l !== null && (d = l < n);
    }
    if (d)
      try {
        je.unlinkSync(c), o += 1;
      } catch (l) {
        or(
          `[logger] failed to delete expired log file (${a}): ${l instanceof Error ? l.message : String(l)}`
        );
      }
  }
  o > 0 && or(
    `[logger] cleaned up ${o} expired log file(s), retention=${$s}d`
  );
}
function vn() {
  return Wi || (Wi = xe.join(dw(), nw), Up(Wi)), Wi;
}
function Xe(e, t, ...n) {
  if (!hw(e))
    return;
  const r = /* @__PURE__ */ new Date(), i = vw(e, t, n, r), o = Buffer.byteLength(`${i}
`, "utf8");
  try {
    Gp(r), pw(r, o).write(`${i}
`), li += o;
  } catch (s) {
    or(
      `[logger] write failed: ${s instanceof Error ? s.message : String(s)}`
    );
  }
}
function _i(e, t, n, r) {
  Xe(
    e,
    gw(t),
    `${yw(n)}${mw(r)}`
  );
}
function Uc(e, t, n) {
  _i("debug", e, t, n);
}
function nl(e, t, n) {
  _i("info", e, t, n);
}
function rl(e, t, n) {
  _i("warn", e, t, n);
}
function zp(e, t, n, r) {
  _i("error", e, t, {
    ...r,
    error: n === void 0 ? void 0 : $p(n)
  });
}
function _w(e, t, n) {
  const r = Date.now();
  return Uc(e, `${t}.start`, n), {
    done(i) {
      Uc(e, `${t}.success`, {
        ...n,
        ...i,
        durationMs: Date.now() - r
      });
    },
    fail(i, o) {
      zp(e, `${t}.failed`, i, {
        ...n,
        ...o,
        durationMs: Date.now() - r
      });
    }
  };
}
function et(e) {
  return {
    debug: (t, n) => Uc(e, t, n),
    info: (t, n) => nl(e, t, n),
    warn: (t, n) => rl(e, t, n),
    error: (t, n, r) => zp(e, t, n, r),
    timer: (t, n) => _w(e, t, n)
  };
}
function bw() {
  fu || (Up(vn()), Gp(), br("debug", "debug"), br("log", "info"), br("info", "info"), br("warn", "warn"), br("error", "error"), fu = !0, Xe(
    "info",
    "main",
    `日志系统已初始化，日志目录: ${vn()}，级别: ${sr}，保留天数: ${$s}`
  ));
}
function Sw() {
  hu || (hu = !0, process.on("uncaughtException", (e) => {
    Xe("error", "main", "捕获未处理异常:", e);
  }), process.on("unhandledRejection", (e) => {
    Xe("error", "main", "捕获未处理 Promise 拒绝:", e);
  }));
}
function Cw() {
  Bt && Bp(), Bt = null, gs = "", ys = "", li = 0, tr = 0, Fc = "";
}
const Ye = et("desktop.behavior");
function Sr(e) {
  return { ...e };
}
function zn(e) {
  return { ...e };
}
function Tw(e) {
  return { ...e };
}
function yo(e, t) {
  return Object.keys(e).every((r) => e[r] === t[r]);
}
function Rw(e) {
  const t = ur.getPrimaryDisplay(), { x: n, y: r, width: i, height: o } = t.workArea, [s, a] = e.getSize(), [c, d] = e.getPosition();
  (s !== i || a !== o) && e.setSize(i, o), (c !== n || d !== r) && e.setPosition(n, r);
}
function Aw(e, t) {
  if (t === "focus") {
    e.show(), e.focus(), e.moveTop();
    return;
  }
  if (t === "showInactive") {
    e.showInactive();
    return;
  }
  e.isVisible() || e.showInactive();
}
class Pw {
  constructor() {
    be(this, "capabilities", Jc());
    be(this, "listeners", /* @__PURE__ */ new Set());
    be(this, "mainWindow", null);
    be(this, "mousePassthroughEnabled", !1);
    be(this, "preferences", Lp());
    be(this, "runtime", tw());
    be(this, "effective", mo(
      this.preferences,
      this.runtime,
      this.capabilities
    ));
    Ye.info("coordinator.create", {
      capabilities: this.capabilities,
      preferences: this.preferences,
      runtime: this.runtime,
      effective: this.effective
    }), _v((t) => {
      this.setGameModeHidden(t);
    }), this.syncGameModePreference();
  }
  attachMainWindow(t) {
    Ye.info("main_window.attach", {
      windowId: t.id,
      effective: this.effective,
      mousePassthroughEnabled: this.mousePassthroughEnabled
    }), this.mainWindow = t, this.applyEffectiveState({
      previousEffective: null,
      nextEffective: this.effective,
      revealPolicy: "none",
      raiseToTop: this.effective.alwaysOnTop
    }), this.applyMousePassthrough(this.mousePassthroughEnabled, !0), t.on("closed", () => {
      this.mainWindow === t && (Ye.info("main_window.closed", { windowId: t.id }), this.mainWindow = null);
    });
  }
  reapplyMainWindowState(t) {
    Ye.debug("main_window.reapply", {
      raiseToTop: !!(t != null && t.raiseToTop),
      effective: this.effective
    }), this.applyEffectiveState({
      previousEffective: null,
      nextEffective: this.effective,
      revealPolicy: "none",
      raiseToTop: !!(t != null && t.raiseToTop && this.effective.alwaysOnTop)
    });
  }
  getPreferences() {
    return zn(this.preferences);
  }
  getSnapshot() {
    return {
      preferences: zn(this.preferences),
      runtime: Sr(this.runtime),
      effective: Tw(this.effective)
    };
  }
  onSnapshotChanged(t) {
    return this.listeners.add(t), () => {
      this.listeners.delete(t);
    };
  }
  setMousePassthrough(t) {
    return Ye.debug("mouse_passthrough.requested", {
      requested: !!t,
      current: this.mousePassthroughEnabled
    }), this.applyMousePassthrough(!!t), this.mousePassthroughEnabled;
  }
  updatePreferences(t) {
    const n = zn(this.preferences), r = Sr(this.runtime);
    return Ye.info("preferences.update", {
      patch: t,
      previousPreferences: n
    }), this.preferences = ew(t), this.syncGameModePreference(), this.recomputeAndApply(n, r, { revealPolicy: "none" }), this.getPreferences();
  }
  setModelReady(t) {
    if (this.runtime.modelReady === t)
      return Ye.debug("model_ready.unchanged", { ready: t }), this.getSnapshot();
    Ye.info("model_ready.update", {
      previous: this.runtime.modelReady,
      next: t
    });
    const n = zn(this.preferences), r = Sr(this.runtime);
    return this.runtime = {
      ...this.runtime,
      modelReady: t
    }, this.recomputeAndApply(n, r, {
      revealPolicy: t ? "showInactive" : "none"
    }), this.getSnapshot();
  }
  setBackgroundPaused(t) {
    if (this.runtime.backgroundPaused === t)
      return Ye.debug("background_paused.unchanged", { paused: t }), this.getSnapshot();
    Ye.info("background_paused.update", {
      previous: this.runtime.backgroundPaused,
      next: t
    });
    const n = t ? "none" : "showInactive", r = zn(this.preferences), i = Sr(this.runtime);
    return this.runtime = {
      ...this.runtime,
      backgroundPaused: t
    }, this.recomputeAndApply(r, i, { revealPolicy: n }), this.getSnapshot();
  }
  setGameModeHidden(t) {
    if (this.runtime.gameModeHidden === t)
      return Ye.debug("game_mode_hidden.unchanged", { hidden: t }), this.getSnapshot();
    Ye.info("game_mode_hidden.update", {
      previous: this.runtime.gameModeHidden,
      next: t
    });
    const n = t ? "none" : "showInactive", r = zn(this.preferences), i = Sr(this.runtime);
    return this.runtime = {
      ...this.runtime,
      gameModeHidden: t
    }, this.recomputeAndApply(r, i, { revealPolicy: n }), this.getSnapshot();
  }
  requestReveal(t) {
    const n = t === "tray" || t === "manual" ? "focus" : "showInactive";
    return Ye.info("reveal.requested", {
      reason: t,
      revealPolicy: n,
      effective: this.effective
    }), this.applyEffectiveState({
      previousEffective: null,
      nextEffective: this.effective,
      revealPolicy: n,
      raiseToTop: this.effective.alwaysOnTop
    }), this.getSnapshot();
  }
  syncGameModePreference() {
    if (!this.capabilities.gameMode.supported) {
      Ye.debug("game_mode.sync.unsupported", {
        reason: this.capabilities.gameMode.reason
      }), au(), this.runtime.gameModeHidden && (this.runtime = {
        ...this.runtime,
        gameModeHidden: !1
      });
      return;
    }
    if (this.preferences.autoDetectFullscreen) {
      Ye.info("game_mode.sync.enable"), Ev();
      return;
    }
    Ye.info("game_mode.sync.disable"), au(), this.runtime.gameModeHidden && (this.runtime = {
      ...this.runtime,
      gameModeHidden: !1
    });
  }
  recomputeAndApply(t, n, r) {
    const i = mo(
      t,
      n,
      this.capabilities
    ), o = mo(
      this.preferences,
      this.runtime,
      this.capabilities
    ), s = !yo(t, this.preferences), a = !yo(n, this.runtime), c = !yo(i, o);
    this.effective = o, c ? (Ye.info("effective.changed", {
      previousEffective: i,
      nextEffective: o,
      preferencesChanged: s,
      runtimeChanged: a,
      revealPolicy: (r == null ? void 0 : r.revealPolicy) ?? "none"
    }), this.applyEffectiveState({
      previousEffective: i,
      nextEffective: o,
      revealPolicy: (r == null ? void 0 : r.revealPolicy) ?? "none",
      raiseToTop: o.alwaysOnTop && (!i.alwaysOnTop || (r == null ? void 0 : r.revealPolicy) === "focus")
    })) : r != null && r.revealPolicy && r.revealPolicy !== "none" && (Ye.debug("effective.reveal_without_state_change", {
      nextEffective: o,
      revealPolicy: r.revealPolicy
    }), this.applyEffectiveState({
      previousEffective: null,
      nextEffective: o,
      revealPolicy: r.revealPolicy,
      raiseToTop: o.alwaysOnTop
    })), (s || a || c) && this.emitSnapshotChanged();
  }
  emitSnapshotChanged() {
    const t = this.getSnapshot();
    Ye.debug("snapshot.broadcast", { snapshot: t });
    for (const n of this.listeners)
      n(t);
  }
  applyEffectiveState(t) {
    if (!this.mainWindow || this.mainWindow.isDestroyed()) {
      Ye.debug("effective.apply.skipped", {
        reason: "main_window_unavailable",
        nextEffective: t.nextEffective
      });
      return;
    }
    const { previousEffective: n, nextEffective: r, revealPolicy: i, raiseToTop: o } = t, s = this.mainWindow;
    if (Rw(s), Ye.debug("effective.apply.start", {
      windowId: s.id,
      previousEffective: n,
      nextEffective: r,
      revealPolicy: i,
      raiseToTop: o,
      visibleBefore: s.isVisible()
    }), n != null && n.alwaysOnTop && !r.alwaysOnTop && s.setAlwaysOnTop(!1), r.visible ? Aw(s, i) : s.isVisible() && s.hide(), r.alwaysOnTop) {
      const a = r.zOrderLevel === "screen-saver" ? "screen-saver" : "normal";
      s.setAlwaysOnTop(!0, a), o && s.isVisible() && s.moveTop();
    }
    Ye.debug("effective.apply.done", {
      windowId: s.id,
      visibleAfter: s.isVisible(),
      alwaysOnTop: r.alwaysOnTop,
      zOrderLevel: r.zOrderLevel
    });
  }
  applyMousePassthrough(t, n = !1) {
    if (!n && this.mousePassthroughEnabled === t) {
      Ye.debug("mouse_passthrough.unchanged", { ignoreMouseEvents: t });
      return;
    }
    if (Ye.info("mouse_passthrough.apply", {
      previous: this.mousePassthroughEnabled,
      next: t,
      force: n,
      mousePassthroughForward: this.capabilities.mousePassthroughForward
    }), this.mousePassthroughEnabled = t, !this.mainWindow || this.mainWindow.isDestroyed()) {
      Ye.debug("mouse_passthrough.window_unavailable", { ignoreMouseEvents: t });
      return;
    }
    if (t) {
      this.capabilities.mousePassthroughForward ? this.mainWindow.setIgnoreMouseEvents(!0, { forward: !0 }) : this.mainWindow.setIgnoreMouseEvents(!0);
      return;
    }
    this.mainWindow.setIgnoreMouseEvents(!1);
  }
}
let vo = null;
function bi() {
  return vo || (vo = new Pw()), vo;
}
const Vp = process.env.VITE_DEV_SERVER_URL || "http://localhost:5173/", Iw = /* @__PURE__ */ new Set(["http:", "https:", "mailto:"]), gu = /* @__PURE__ */ new WeakSet();
function pr() {
  return !Pe.isPackaged && !!(process.env.VITE_DEV_SERVER_URL || process.env.NODE_ENV === "development");
}
function Dw(e) {
  try {
    const t = new URL(e);
    return t.protocol === "file:" ? !0 : !pr() || t.protocol !== "http:" && t.protocol !== "https:" ? !1 : t.origin === new URL(Vp).origin;
  } catch {
    return !1;
  }
}
function xw(e) {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  if (!t)
    return null;
  try {
    const n = new URL(t);
    return Iw.has(n.protocol) ? n.toString() : null;
  } catch {
    return null;
  }
}
function yu(e) {
  const t = xw(e);
  t && Ns.openExternal(t).catch((n) => {
    console.warn("[navigation] Failed to open external URL:", n);
  });
}
function Nw(e) {
  gu.has(e) || (gu.add(e), e.webContents.on("will-navigate", (t, n) => {
    Dw(n) || (t.preventDefault(), yu(n));
  }), e.webContents.setWindowOpenHandler(({ url: t }) => (yu(t), { action: "deny" })));
}
function il(e, t) {
  return Nw(e), pr() ? e.loadURL(new URL(`${t}.html`, Vp).toString()) : e.loadFile(z.join(Pe.getAppPath(), "dist", `${t}.html`));
}
const Ow = Ls(import.meta.url), Lw = z.dirname(Ow);
let pt = null;
function sl() {
  const e = ur.getPrimaryDisplay(), { x: t, y: n, width: r, height: i } = e.workArea;
  pt = new Ve({
    show: !1,
    width: r,
    height: i,
    x: t,
    y: n,
    title: "",
    icon: Ms(),
    frame: !1,
    transparent: !0,
    backgroundColor: "#00000000",
    alwaysOnTop: !1,
    skipTaskbar: !0,
    resizable: !1,
    hasShadow: !1,
    ...process.platform === "win32" ? {
      thickFrame: !1
    } : {},
    webPreferences: {
      nodeIntegration: !1,
      contextIsolation: !0,
      preload: z.join(Lw, "preload.js"),
      backgroundThrottling: !1
    }
  });
  const o = bi();
  o.attachMainWindow(pt);
  const s = pr();
  return il(pt, "main"), s && pt.webContents.openDevTools({ mode: "detach" }), pt.webContents.on("did-finish-load", () => {
    console.log("[主窗口] 页面加载完成"), pt && (pt.setBackgroundColor("#00000000"), o.reapplyMainWindowState({ raiseToTop: !0 }));
  }), pt.webContents.on(
    "did-fail-load",
    (a, c, d, l) => {
      console.error("[主窗口] 页面加载失败:", c, d, l);
    }
  ), pt.on("closed", () => {
    pt = null;
  }), process.platform === "win32" && (pt.removeMenu(), pt.setMenuBarVisibility(!1)), pt;
}
function bt() {
  return pt;
}
const kw = Ls(import.meta.url), Fw = z.dirname(kw);
let Kt = null;
function Uw() {
  return Kt = new Ve({
    width: 548,
    height: 660,
    center: !0,
    icon: Ms(),
    resizable: !1,
    frame: !1,
    transparent: !0,
    backgroundColor: "#00000000",
    alwaysOnTop: !0,
    skipTaskbar: !0,
    webPreferences: {
      nodeIntegration: !1,
      contextIsolation: !0,
      preload: z.join(Fw, "preload.js")
    }
  }), il(Kt, "welcome"), Kt.webContents.on(
    "did-fail-load",
    (e, t, n, r) => {
      console.error("[欢迎窗口] 页面加载失败:", t, n, r);
    }
  ), Kt.on("closed", () => {
    Kt = null;
  }), Kt;
}
function Kp() {
  Kt && (Kt.close(), Kt = null);
}
function qs() {
  return {
    status: "idle",
    desiredState: "disconnected",
    activeConfigRevision: 0,
    serverUrl: "",
    hasToken: !1,
    session: null,
    reconnectAttempt: 0,
    nextRetryAt: null,
    suspendReason: null,
    lastError: null,
    lastDisconnect: null,
    updatedAt: Date.now()
  };
}
function vu(e) {
  const t = (e.serverUrl || "").trim(), n = (e.token || "").trim();
  if (!t)
    return {
      valid: !1,
      code: "INVALID_URL",
      message: "服务器地址不能为空"
    };
  let r;
  try {
    r = new URL(t);
  } catch {
    return {
      valid: !1,
      code: "INVALID_URL",
      message: "服务器地址格式无效，请填写完整的 WebSocket 地址"
    };
  }
  return r.protocol !== "ws:" && r.protocol !== "wss:" ? {
    valid: !1,
    code: "INVALID_URL",
    message: "服务器地址必须使用 ws 或 wss 协议"
  } : n ? { valid: !0 } : {
    valid: !1,
    code: "TOKEN_REQUIRED",
    message: "认证密钥不能为空，请在设置中填写后再连接"
  };
}
const Yp = 3, Mw = "ws://127.0.0.1:9090/astrbot/live2d";
function Xp() {
  return {
    serverUrl: Mw,
    token: "",
    customResourceBaseUrl: "",
    customResourcePath: "",
    customResourceToken: ""
  };
}
function ol(e) {
  const t = Xp(), n = e || {};
  return {
    serverUrl: typeof n.serverUrl == "string" && n.serverUrl.trim() ? n.serverUrl.trim() : t.serverUrl,
    token: typeof n.token == "string" ? n.token.trim() : t.token,
    customResourceBaseUrl: typeof n.customResourceBaseUrl == "string" ? n.customResourceBaseUrl.trim() : t.customResourceBaseUrl,
    customResourcePath: typeof n.customResourcePath == "string" ? n.customResourcePath.trim() : t.customResourcePath,
    customResourceToken: typeof n.customResourceToken == "string" ? n.customResourceToken.trim() : t.customResourceToken
  };
}
const Jp = Pt.connectionSettingsV3, Bw = "data";
function gn(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function al(e) {
  return e instanceof Error ? e.message : typeof e == "string" ? e : String(e);
}
function $w(e, t = 0) {
  return typeof e == "number" && Number.isFinite(e) ? Math.max(0, Math.floor(e)) : t;
}
function qw(e) {
  return typeof e == "number" && Number.isFinite(e) && e > 0 ? Math.floor(e) : Date.now();
}
function wu(e) {
  const t = e.trim();
  if (!t)
    return { mode: "plain", value: "" };
  if (!dr.isEncryptionAvailable())
    return { mode: "plain", value: t };
  try {
    return { mode: "encrypted", value: dr.encryptString(t).toString("base64") };
  } catch (n) {
    return console.warn("[ConnectionSettingsService] 令牌加密失败，降级为明文存储:", n), { mode: "plain", value: t };
  }
}
function Eu(e) {
  if (typeof e == "string")
    return e.trim();
  if (!gn(e))
    return "";
  const t = e.mode, n = typeof e.value == "string" ? e.value.trim() : "";
  if (!n)
    return "";
  if (t !== "encrypted" || !dr.isEncryptionAvailable())
    return n;
  try {
    return dr.decryptString(Buffer.from(n, "base64")).trim();
  } catch {
    return n;
  }
}
function cl() {
  return {
    ...Xp(),
    revision: 0,
    updatedAt: Date.now()
  };
}
function Ww(e) {
  return {
    serverUrl: e.serverUrl,
    token: e.token,
    customResourceBaseUrl: e.customResourceBaseUrl,
    customResourcePath: e.customResourcePath,
    customResourceToken: e.customResourceToken
  };
}
function Hw(e) {
  return {
    serverUrl: e.serverUrl,
    token: wu(e.token),
    customResourceBaseUrl: e.customResourceBaseUrl,
    customResourcePath: e.customResourcePath,
    customResourceToken: wu(e.customResourceToken),
    revision: e.revision,
    updatedAt: e.updatedAt
  };
}
function jw(e) {
  return {
    ...ol({
      serverUrl: typeof e.serverUrl == "string" ? e.serverUrl : void 0,
      token: typeof e.token == "string" ? e.token : void 0,
      customResourceBaseUrl: typeof e.customResourceBaseUrl == "string" ? e.customResourceBaseUrl : void 0,
      customResourcePath: typeof e.customResourcePath == "string" ? e.customResourcePath : void 0,
      customResourceToken: typeof e.customResourceToken == "string" ? e.customResourceToken : void 0
    }),
    revision: $w(e.revision, 0),
    updatedAt: qw(e.updatedAt)
  };
}
function Gw(e) {
  if (!gn(e))
    return null;
  const t = e, n = t.version === Yp && gn(t.data) ? t.data : e;
  return gn(n) ? jw({
    serverUrl: n.serverUrl,
    token: Eu(n.token),
    customResourceBaseUrl: n.customResourceBaseUrl,
    customResourcePath: n.customResourcePath,
    customResourceToken: Eu(n.customResourceToken),
    revision: n.revision,
    updatedAt: n.updatedAt
  }) : null;
}
function ll() {
  const e = gt(Jp);
  if (!e)
    return null;
  try {
    const t = JSON.parse(e);
    return Gw(t);
  } catch (t) {
    return console.warn("[ConnectionSettingsService] 读取配置 JSON 失败，已忽略旧值:", t), null;
  }
}
function Qp(e) {
  const t = {
    version: Yp,
    data: Hw(e)
  };
  yt(Jp, JSON.stringify(t));
}
function zw(e) {
  return gn(e) ? gn(e.data) ? typeof e.expectedRevision != "number" || !Number.isFinite(e.expectedRevision) || e.expectedRevision < 0 ? "expectedRevision 必须是非负整数" : null : "data 字段必须是对象" : "请求体必须是对象";
}
function Vw(e) {
  if (!gn(e))
    return null;
  const t = e[Bw];
  return gn(t) ? t : e;
}
function Kw(e) {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  if (!t || !dr.isEncryptionAvailable())
    return null;
  try {
    return dr.decryptString(Buffer.from(t, "base64")).trim();
  } catch {
    return null;
  }
}
function _u(e, t) {
  const n = Kw(e);
  return n !== null ? n : typeof t == "string" ? t.trim() : "";
}
function Yw(e) {
  return ol({
    serverUrl: typeof e.serverUrl == "string" ? e.serverUrl : void 0,
    token: _u(e.encryptedToken, e.token),
    customResourceBaseUrl: typeof e.customResourceBaseUrl == "string" ? e.customResourceBaseUrl : typeof e.resourceOverrideBaseUrl == "string" ? e.resourceOverrideBaseUrl : "",
    customResourcePath: typeof e.customResourcePath == "string" ? e.customResourcePath : typeof e.resourceOverridePath == "string" ? e.resourceOverridePath : "",
    customResourceToken: _u(
      e.encryptedResourceToken,
      e.customResourceToken ?? e.resourceToken
    )
  });
}
function Ws() {
  try {
    return {
      success: !0,
      data: ll() ?? cl()
    };
  } catch (e) {
    return {
      success: !1,
      code: "PERSIST_FAILED",
      message: `读取连接配置失败: ${al(e)}`
    };
  }
}
function Zp(e) {
  const t = zw(e);
  if (t)
    return {
      success: !1,
      code: "INVALID_PAYLOAD",
      message: t
    };
  try {
    const n = ll() ?? cl();
    if (Math.floor(e.expectedRevision) !== n.revision)
      return {
        success: !1,
        code: "CONFLICT_REVISION",
        message: `配置已更新到 revision=${n.revision}，请刷新后重试`
      };
    const o = {
      ...ol(e.data),
      revision: n.revision + 1,
      updatedAt: Date.now()
    };
    return Qp(o), {
      success: !0,
      data: o
    };
  } catch (n) {
    return {
      success: !1,
      code: "PERSIST_FAILED",
      message: `保存连接配置失败: ${al(n)}`
    };
  }
}
function Xw(e) {
  if (typeof e != "string" || !e.trim())
    return {
      success: !1,
      code: "INVALID_PAYLOAD",
      message: "缺少旧版连接配置内容"
    };
  try {
    const t = ll();
    if (t)
      return {
        success: !0,
        data: t
      };
    const n = JSON.parse(e), r = Vw(n);
    if (!r)
      return {
        success: !1,
        code: "MIGRATION_FAILED",
        message: "旧版连接配置格式无效"
      };
    const o = {
      ...Yw(r),
      revision: 1,
      updatedAt: Date.now()
    };
    return Qp(o), {
      success: !0,
      data: o
    };
  } catch (t) {
    return {
      success: !1,
      code: "MIGRATION_FAILED",
      message: `迁移旧版连接配置失败: ${al(t)}`
    };
  }
}
function bu() {
  const e = cl();
  return {
    ...Ww(e),
    revision: e.revision,
    updatedAt: e.updatedAt
  };
}
const em = 1, Jw = 250, Qw = 3e5, Zw = 1, eE = 1e3, tE = 1e3, nE = 6e4;
function mn() {
  return {
    autoConnectOnAppLaunch: !0,
    resumeDesiredConnectionOnWake: !0,
    retryEnabled: !0,
    retryBaseDelayMs: 1e3,
    retryMaxDelayMs: 3e4,
    retryMaxAttempts: null,
    handshakeTimeoutMs: 8e3
  };
}
function wo(e, t) {
  return typeof e == "boolean" ? e : t;
}
function Su(e, t) {
  const n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? Math.max(Jw, Math.min(Qw, Math.round(n))) : t;
}
function rE(e, t) {
  if (e === null)
    return null;
  const n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? Math.max(Zw, Math.min(eE, Math.round(n))) : t;
}
function iE(e, t) {
  const n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? Math.max(tE, Math.min(nE, Math.round(n))) : t;
}
function Hs(e) {
  const t = mn(), n = e || {}, r = Su(n.retryBaseDelayMs, t.retryBaseDelayMs), i = Math.max(
    r,
    Su(n.retryMaxDelayMs, t.retryMaxDelayMs)
  );
  return {
    autoConnectOnAppLaunch: wo(
      n.autoConnectOnAppLaunch,
      t.autoConnectOnAppLaunch
    ),
    resumeDesiredConnectionOnWake: wo(
      n.resumeDesiredConnectionOnWake,
      t.resumeDesiredConnectionOnWake
    ),
    retryEnabled: wo(n.retryEnabled, t.retryEnabled),
    retryBaseDelayMs: r,
    retryMaxDelayMs: i,
    retryMaxAttempts: rE(n.retryMaxAttempts, t.retryMaxAttempts),
    handshakeTimeoutMs: iE(
      n.handshakeTimeoutMs,
      t.handshakeTimeoutMs
    )
  };
}
const tm = Pt.connectionBehaviorSettingsV1;
function mi(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function ul(e) {
  return e instanceof Error ? e.message : typeof e == "string" ? e : String(e);
}
function sE() {
  const e = gt(tm);
  if (!e)
    return null;
  const t = JSON.parse(e);
  return mi(t) ? t : null;
}
function dl() {
  try {
    const e = sE();
    return !e || e.version !== em || !mi(e.data) ? {
      exists: !1,
      settings: mn()
    } : {
      exists: !0,
      settings: Hs(e.data)
    };
  } catch (e) {
    return console.error("[ConnectionBehaviorSettingsService] 读取连接行为配置失败:", e), {
      exists: !1,
      settings: mn()
    };
  }
}
function nm(e) {
  const t = {
    version: em,
    data: Hs(e)
  };
  yt(tm, JSON.stringify(t));
}
function oE(e) {
  if (!e.trim())
    return mn().autoConnectOnAppLaunch;
  try {
    const t = JSON.parse(e);
    if (!mi(t))
      return mn().autoConnectOnAppLaunch;
    const n = t;
    return typeof n.autoConnect == "boolean" ? n.autoConnect : mn().autoConnectOnAppLaunch;
  } catch (t) {
    return console.error("[ConnectionBehaviorSettingsService] 解析旧版高级设置失败:", t), mn().autoConnectOnAppLaunch;
  }
}
function Cu() {
  return dl();
}
function rm() {
  try {
    return {
      success: !0,
      data: dl().settings
    };
  } catch (e) {
    return {
      success: !1,
      code: "PERSIST_FAILED",
      message: `读取连接行为配置失败: ${ul(e)}`
    };
  }
}
function im(e) {
  if (!mi(e) || !mi(e.data))
    return {
      success: !1,
      code: "INVALID_PAYLOAD",
      message: "连接行为配置请求体无效"
    };
  try {
    const t = Hs(e.data);
    return nm(t), {
      success: !0,
      data: t
    };
  } catch (t) {
    return {
      success: !1,
      code: "PERSIST_FAILED",
      message: `保存连接行为配置失败: ${ul(t)}`
    };
  }
}
function aE(e) {
  try {
    const t = dl();
    if (t.exists)
      return {
        success: !0,
        data: t.settings
      };
    const n = mn(), r = Hs({
      ...n,
      autoConnectOnAppLaunch: oE(e)
    });
    return nm(r), {
      success: !0,
      data: r
    };
  } catch (t) {
    return {
      success: !1,
      code: "MIGRATION_FAILED",
      message: `迁移旧版连接行为配置失败: ${ul(t)}`
    };
  }
}
var Lt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function sm(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Cr = { exports: {} }, Eo, Tu;
function wn() {
  if (Tu) return Eo;
  Tu = 1;
  const e = ["nodebuffer", "arraybuffer", "fragments"], t = typeof Blob < "u";
  return t && e.push("blob"), Eo = {
    BINARY_TYPES: e,
    CLOSE_TIMEOUT: 3e4,
    EMPTY_BUFFER: Buffer.alloc(0),
    GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
    hasBlob: t,
    kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
    kListener: Symbol("kListener"),
    kStatusCode: Symbol("status-code"),
    kWebSocket: Symbol("websocket"),
    NOOP: () => {
    }
  }, Eo;
}
var Ru;
function js() {
  if (Ru) return Cr.exports;
  Ru = 1;
  const { EMPTY_BUFFER: e } = wn(), t = Buffer[Symbol.species];
  function n(a, c) {
    if (a.length === 0) return e;
    if (a.length === 1) return a[0];
    const d = Buffer.allocUnsafe(c);
    let l = 0;
    for (let f = 0; f < a.length; f++) {
      const u = a[f];
      d.set(u, l), l += u.length;
    }
    return l < c ? new t(d.buffer, d.byteOffset, l) : d;
  }
  function r(a, c, d, l, f) {
    for (let u = 0; u < f; u++)
      d[l + u] = a[u] ^ c[u & 3];
  }
  function i(a, c) {
    for (let d = 0; d < a.length; d++)
      a[d] ^= c[d & 3];
  }
  function o(a) {
    return a.length === a.buffer.byteLength ? a.buffer : a.buffer.slice(a.byteOffset, a.byteOffset + a.length);
  }
  function s(a) {
    if (s.readOnly = !0, Buffer.isBuffer(a)) return a;
    let c;
    return a instanceof ArrayBuffer ? c = new t(a) : ArrayBuffer.isView(a) ? c = new t(a.buffer, a.byteOffset, a.byteLength) : (c = Buffer.from(a), s.readOnly = !1), c;
  }
  if (Cr.exports = {
    concat: n,
    mask: r,
    toArrayBuffer: o,
    toBuffer: s,
    unmask: i
  }, !process.env.WS_NO_BUFFER_UTIL)
    try {
      const a = require("bufferutil");
      Cr.exports.mask = function(c, d, l, f, u) {
        u < 48 ? r(c, d, l, f, u) : a.mask(c, d, l, f, u);
      }, Cr.exports.unmask = function(c, d) {
        c.length < 32 ? i(c, d) : a.unmask(c, d);
      };
    } catch {
    }
  return Cr.exports;
}
var _o, Au;
function cE() {
  if (Au) return _o;
  Au = 1;
  const e = Symbol("kDone"), t = Symbol("kRun");
  class n {
    /**
     * Creates a new `Limiter`.
     *
     * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
     *     to run concurrently
     */
    constructor(i) {
      this[e] = () => {
        this.pending--, this[t]();
      }, this.concurrency = i || 1 / 0, this.jobs = [], this.pending = 0;
    }
    /**
     * Adds a job to the queue.
     *
     * @param {Function} job The job to run
     * @public
     */
    add(i) {
      this.jobs.push(i), this[t]();
    }
    /**
     * Removes a job from the queue and runs it if possible.
     *
     * @private
     */
    [t]() {
      if (this.pending !== this.concurrency && this.jobs.length) {
        const i = this.jobs.shift();
        this.pending++, i(this[e]);
      }
    }
  }
  return _o = n, _o;
}
var bo, Pu;
function Si() {
  if (Pu) return bo;
  Pu = 1;
  const e = Fs, t = js(), n = cE(), { kStatusCode: r } = wn(), i = Buffer[Symbol.species], o = Buffer.from([0, 0, 255, 255]), s = Symbol("permessage-deflate"), a = Symbol("total-length"), c = Symbol("callback"), d = Symbol("buffers"), l = Symbol("error");
  let f;
  class u {
    /**
     * Creates a PerMessageDeflate instance.
     *
     * @param {Object} [options] Configuration options
     * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
     *     for, or request, a custom client window size
     * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
     *     acknowledge disabling of client context takeover
     * @param {Number} [options.concurrencyLimit=10] The number of concurrent
     *     calls to zlib
     * @param {Boolean} [options.isServer=false] Create the instance in either
     *     server or client mode
     * @param {Number} [options.maxPayload=0] The maximum allowed message length
     * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
     *     use of a custom server window size
     * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
     *     disabling of server context takeover
     * @param {Number} [options.threshold=1024] Size (in bytes) below which
     *     messages should not be compressed if context takeover is disabled
     * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
     *     deflate
     * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
     *     inflate
     */
    constructor(E) {
      if (this._options = E || {}, this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024, this._maxPayload = this._options.maxPayload | 0, this._isServer = !!this._options.isServer, this._deflate = null, this._inflate = null, this.params = null, !f) {
        const T = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
        f = new n(T);
      }
    }
    /**
     * @type {String}
     */
    static get extensionName() {
      return "permessage-deflate";
    }
    /**
     * Create an extension negotiation offer.
     *
     * @return {Object} Extension parameters
     * @public
     */
    offer() {
      const E = {};
      return this._options.serverNoContextTakeover && (E.server_no_context_takeover = !0), this._options.clientNoContextTakeover && (E.client_no_context_takeover = !0), this._options.serverMaxWindowBits && (E.server_max_window_bits = this._options.serverMaxWindowBits), this._options.clientMaxWindowBits ? E.client_max_window_bits = this._options.clientMaxWindowBits : this._options.clientMaxWindowBits == null && (E.client_max_window_bits = !0), E;
    }
    /**
     * Accept an extension negotiation offer/response.
     *
     * @param {Array} configurations The extension negotiation offers/reponse
     * @return {Object} Accepted configuration
     * @public
     */
    accept(E) {
      return E = this.normalizeParams(E), this.params = this._isServer ? this.acceptAsServer(E) : this.acceptAsClient(E), this.params;
    }
    /**
     * Releases all resources used by the extension.
     *
     * @public
     */
    cleanup() {
      if (this._inflate && (this._inflate.close(), this._inflate = null), this._deflate) {
        const E = this._deflate[c];
        this._deflate.close(), this._deflate = null, E && E(
          new Error(
            "The deflate stream was closed while data was being processed"
          )
        );
      }
    }
    /**
     *  Accept an extension negotiation offer.
     *
     * @param {Array} offers The extension negotiation offers
     * @return {Object} Accepted configuration
     * @private
     */
    acceptAsServer(E) {
      const T = this._options, A = E.find((D) => !(T.serverNoContextTakeover === !1 && D.server_no_context_takeover || D.server_max_window_bits && (T.serverMaxWindowBits === !1 || typeof T.serverMaxWindowBits == "number" && T.serverMaxWindowBits > D.server_max_window_bits) || typeof T.clientMaxWindowBits == "number" && !D.client_max_window_bits));
      if (!A)
        throw new Error("None of the extension offers can be accepted");
      return T.serverNoContextTakeover && (A.server_no_context_takeover = !0), T.clientNoContextTakeover && (A.client_no_context_takeover = !0), typeof T.serverMaxWindowBits == "number" && (A.server_max_window_bits = T.serverMaxWindowBits), typeof T.clientMaxWindowBits == "number" ? A.client_max_window_bits = T.clientMaxWindowBits : (A.client_max_window_bits === !0 || T.clientMaxWindowBits === !1) && delete A.client_max_window_bits, A;
    }
    /**
     * Accept the extension negotiation response.
     *
     * @param {Array} response The extension negotiation response
     * @return {Object} Accepted configuration
     * @private
     */
    acceptAsClient(E) {
      const T = E[0];
      if (this._options.clientNoContextTakeover === !1 && T.client_no_context_takeover)
        throw new Error('Unexpected parameter "client_no_context_takeover"');
      if (!T.client_max_window_bits)
        typeof this._options.clientMaxWindowBits == "number" && (T.client_max_window_bits = this._options.clientMaxWindowBits);
      else if (this._options.clientMaxWindowBits === !1 || typeof this._options.clientMaxWindowBits == "number" && T.client_max_window_bits > this._options.clientMaxWindowBits)
        throw new Error(
          'Unexpected or invalid parameter "client_max_window_bits"'
        );
      return T;
    }
    /**
     * Normalize parameters.
     *
     * @param {Array} configurations The extension negotiation offers/reponse
     * @return {Array} The offers/response with normalized parameters
     * @private
     */
    normalizeParams(E) {
      return E.forEach((T) => {
        Object.keys(T).forEach((A) => {
          let D = T[A];
          if (D.length > 1)
            throw new Error(`Parameter "${A}" must have only a single value`);
          if (D = D[0], A === "client_max_window_bits") {
            if (D !== !0) {
              const w = +D;
              if (!Number.isInteger(w) || w < 8 || w > 15)
                throw new TypeError(
                  `Invalid value for parameter "${A}": ${D}`
                );
              D = w;
            } else if (!this._isServer)
              throw new TypeError(
                `Invalid value for parameter "${A}": ${D}`
              );
          } else if (A === "server_max_window_bits") {
            const w = +D;
            if (!Number.isInteger(w) || w < 8 || w > 15)
              throw new TypeError(
                `Invalid value for parameter "${A}": ${D}`
              );
            D = w;
          } else if (A === "client_no_context_takeover" || A === "server_no_context_takeover") {
            if (D !== !0)
              throw new TypeError(
                `Invalid value for parameter "${A}": ${D}`
              );
          } else
            throw new Error(`Unknown parameter "${A}"`);
          T[A] = D;
        });
      }), E;
    }
    /**
     * Decompress data. Concurrency limited.
     *
     * @param {Buffer} data Compressed data
     * @param {Boolean} fin Specifies whether or not this is the last fragment
     * @param {Function} callback Callback
     * @public
     */
    decompress(E, T, A) {
      f.add((D) => {
        this._decompress(E, T, (w, b) => {
          D(), A(w, b);
        });
      });
    }
    /**
     * Compress data. Concurrency limited.
     *
     * @param {(Buffer|String)} data Data to compress
     * @param {Boolean} fin Specifies whether or not this is the last fragment
     * @param {Function} callback Callback
     * @public
     */
    compress(E, T, A) {
      f.add((D) => {
        this._compress(E, T, (w, b) => {
          D(), A(w, b);
        });
      });
    }
    /**
     * Decompress data.
     *
     * @param {Buffer} data Compressed data
     * @param {Boolean} fin Specifies whether or not this is the last fragment
     * @param {Function} callback Callback
     * @private
     */
    _decompress(E, T, A) {
      const D = this._isServer ? "client" : "server";
      if (!this._inflate) {
        const w = `${D}_max_window_bits`, b = typeof this.params[w] != "number" ? e.Z_DEFAULT_WINDOWBITS : this.params[w];
        this._inflate = e.createInflateRaw({
          ...this._options.zlibInflateOptions,
          windowBits: b
        }), this._inflate[s] = this, this._inflate[a] = 0, this._inflate[d] = [], this._inflate.on("error", y), this._inflate.on("data", g);
      }
      this._inflate[c] = A, this._inflate.write(E), T && this._inflate.write(o), this._inflate.flush(() => {
        const w = this._inflate[l];
        if (w) {
          this._inflate.close(), this._inflate = null, A(w);
          return;
        }
        const b = t.concat(
          this._inflate[d],
          this._inflate[a]
        );
        this._inflate._readableState.endEmitted ? (this._inflate.close(), this._inflate = null) : (this._inflate[a] = 0, this._inflate[d] = [], T && this.params[`${D}_no_context_takeover`] && this._inflate.reset()), A(null, b);
      });
    }
    /**
     * Compress data.
     *
     * @param {(Buffer|String)} data Data to compress
     * @param {Boolean} fin Specifies whether or not this is the last fragment
     * @param {Function} callback Callback
     * @private
     */
    _compress(E, T, A) {
      const D = this._isServer ? "server" : "client";
      if (!this._deflate) {
        const w = `${D}_max_window_bits`, b = typeof this.params[w] != "number" ? e.Z_DEFAULT_WINDOWBITS : this.params[w];
        this._deflate = e.createDeflateRaw({
          ...this._options.zlibDeflateOptions,
          windowBits: b
        }), this._deflate[a] = 0, this._deflate[d] = [], this._deflate.on("data", p);
      }
      this._deflate[c] = A, this._deflate.write(E), this._deflate.flush(e.Z_SYNC_FLUSH, () => {
        if (!this._deflate)
          return;
        let w = t.concat(
          this._deflate[d],
          this._deflate[a]
        );
        T && (w = new i(w.buffer, w.byteOffset, w.length - 4)), this._deflate[c] = null, this._deflate[a] = 0, this._deflate[d] = [], T && this.params[`${D}_no_context_takeover`] && this._deflate.reset(), A(null, w);
      });
    }
  }
  bo = u;
  function p(m) {
    this[d].push(m), this[a] += m.length;
  }
  function g(m) {
    if (this[a] += m.length, this[s]._maxPayload < 1 || this[a] <= this[s]._maxPayload) {
      this[d].push(m);
      return;
    }
    this[l] = new RangeError("Max payload size exceeded"), this[l].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH", this[l][r] = 1009, this.removeListener("data", g), this.reset();
  }
  function y(m) {
    if (this[s]._inflate = null, this[l]) {
      this[c](this[l]);
      return;
    }
    m[r] = 1007, this[c](m);
  }
  return bo;
}
var Tr = { exports: {} }, Iu;
function Ci() {
  if (Iu) return Tr.exports;
  Iu = 1;
  const { isUtf8: e } = Xy, { hasBlob: t } = wn(), n = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    // 0 - 15
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    // 16 - 31
    0,
    1,
    0,
    1,
    1,
    1,
    1,
    1,
    0,
    0,
    1,
    1,
    0,
    1,
    1,
    0,
    // 32 - 47
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    0,
    0,
    0,
    0,
    0,
    0,
    // 48 - 63
    0,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    // 64 - 79
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    0,
    0,
    0,
    1,
    1,
    // 80 - 95
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    // 96 - 111
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    0,
    1,
    0,
    1,
    0
    // 112 - 127
  ];
  function r(s) {
    return s >= 1e3 && s <= 1014 && s !== 1004 && s !== 1005 && s !== 1006 || s >= 3e3 && s <= 4999;
  }
  function i(s) {
    const a = s.length;
    let c = 0;
    for (; c < a; )
      if ((s[c] & 128) === 0)
        c++;
      else if ((s[c] & 224) === 192) {
        if (c + 1 === a || (s[c + 1] & 192) !== 128 || (s[c] & 254) === 192)
          return !1;
        c += 2;
      } else if ((s[c] & 240) === 224) {
        if (c + 2 >= a || (s[c + 1] & 192) !== 128 || (s[c + 2] & 192) !== 128 || s[c] === 224 && (s[c + 1] & 224) === 128 || // Overlong
        s[c] === 237 && (s[c + 1] & 224) === 160)
          return !1;
        c += 3;
      } else if ((s[c] & 248) === 240) {
        if (c + 3 >= a || (s[c + 1] & 192) !== 128 || (s[c + 2] & 192) !== 128 || (s[c + 3] & 192) !== 128 || s[c] === 240 && (s[c + 1] & 240) === 128 || // Overlong
        s[c] === 244 && s[c + 1] > 143 || s[c] > 244)
          return !1;
        c += 4;
      } else
        return !1;
    return !0;
  }
  function o(s) {
    return t && typeof s == "object" && typeof s.arrayBuffer == "function" && typeof s.type == "string" && typeof s.stream == "function" && (s[Symbol.toStringTag] === "Blob" || s[Symbol.toStringTag] === "File");
  }
  if (Tr.exports = {
    isBlob: o,
    isValidStatusCode: r,
    isValidUTF8: i,
    tokenChars: n
  }, e)
    Tr.exports.isValidUTF8 = function(s) {
      return s.length < 24 ? i(s) : e(s);
    };
  else if (!process.env.WS_NO_UTF_8_VALIDATE)
    try {
      const s = require("utf-8-validate");
      Tr.exports.isValidUTF8 = function(a) {
        return a.length < 32 ? i(a) : s(a);
      };
    } catch {
    }
  return Tr.exports;
}
var So, Du;
function om() {
  if (Du) return So;
  Du = 1;
  const { Writable: e } = Wt, t = Si(), {
    BINARY_TYPES: n,
    EMPTY_BUFFER: r,
    kStatusCode: i,
    kWebSocket: o
  } = wn(), { concat: s, toArrayBuffer: a, unmask: c } = js(), { isValidStatusCode: d, isValidUTF8: l } = Ci(), f = Buffer[Symbol.species], u = 0, p = 1, g = 2, y = 3, m = 4, E = 5, T = 6;
  class A extends e {
    /**
     * Creates a Receiver instance.
     *
     * @param {Object} [options] Options object
     * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
     *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
     *     multiple times in the same tick
     * @param {String} [options.binaryType=nodebuffer] The type for binary data
     * @param {Object} [options.extensions] An object containing the negotiated
     *     extensions
     * @param {Boolean} [options.isServer=false] Specifies whether to operate in
     *     client or server mode
     * @param {Number} [options.maxPayload=0] The maximum allowed message length
     * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
     *     not to skip UTF-8 validation for text and close messages
     */
    constructor(w = {}) {
      super(), this._allowSynchronousEvents = w.allowSynchronousEvents !== void 0 ? w.allowSynchronousEvents : !0, this._binaryType = w.binaryType || n[0], this._extensions = w.extensions || {}, this._isServer = !!w.isServer, this._maxPayload = w.maxPayload | 0, this._skipUTF8Validation = !!w.skipUTF8Validation, this[o] = void 0, this._bufferedBytes = 0, this._buffers = [], this._compressed = !1, this._payloadLength = 0, this._mask = void 0, this._fragmented = 0, this._masked = !1, this._fin = !1, this._opcode = 0, this._totalPayloadLength = 0, this._messageLength = 0, this._fragments = [], this._errored = !1, this._loop = !1, this._state = u;
    }
    /**
     * Implements `Writable.prototype._write()`.
     *
     * @param {Buffer} chunk The chunk of data to write
     * @param {String} encoding The character encoding of `chunk`
     * @param {Function} cb Callback
     * @private
     */
    _write(w, b, _) {
      if (this._opcode === 8 && this._state == u) return _();
      this._bufferedBytes += w.length, this._buffers.push(w), this.startLoop(_);
    }
    /**
     * Consumes `n` bytes from the buffered data.
     *
     * @param {Number} n The number of bytes to consume
     * @return {Buffer} The consumed bytes
     * @private
     */
    consume(w) {
      if (this._bufferedBytes -= w, w === this._buffers[0].length) return this._buffers.shift();
      if (w < this._buffers[0].length) {
        const _ = this._buffers[0];
        return this._buffers[0] = new f(
          _.buffer,
          _.byteOffset + w,
          _.length - w
        ), new f(_.buffer, _.byteOffset, w);
      }
      const b = Buffer.allocUnsafe(w);
      do {
        const _ = this._buffers[0], v = b.length - w;
        w >= _.length ? b.set(this._buffers.shift(), v) : (b.set(new Uint8Array(_.buffer, _.byteOffset, w), v), this._buffers[0] = new f(
          _.buffer,
          _.byteOffset + w,
          _.length - w
        )), w -= _.length;
      } while (w > 0);
      return b;
    }
    /**
     * Starts the parsing loop.
     *
     * @param {Function} cb Callback
     * @private
     */
    startLoop(w) {
      this._loop = !0;
      do
        switch (this._state) {
          case u:
            this.getInfo(w);
            break;
          case p:
            this.getPayloadLength16(w);
            break;
          case g:
            this.getPayloadLength64(w);
            break;
          case y:
            this.getMask();
            break;
          case m:
            this.getData(w);
            break;
          case E:
          case T:
            this._loop = !1;
            return;
        }
      while (this._loop);
      this._errored || w();
    }
    /**
     * Reads the first two bytes of a frame.
     *
     * @param {Function} cb Callback
     * @private
     */
    getInfo(w) {
      if (this._bufferedBytes < 2) {
        this._loop = !1;
        return;
      }
      const b = this.consume(2);
      if ((b[0] & 48) !== 0) {
        const v = this.createError(
          RangeError,
          "RSV2 and RSV3 must be clear",
          !0,
          1002,
          "WS_ERR_UNEXPECTED_RSV_2_3"
        );
        w(v);
        return;
      }
      const _ = (b[0] & 64) === 64;
      if (_ && !this._extensions[t.extensionName]) {
        const v = this.createError(
          RangeError,
          "RSV1 must be clear",
          !0,
          1002,
          "WS_ERR_UNEXPECTED_RSV_1"
        );
        w(v);
        return;
      }
      if (this._fin = (b[0] & 128) === 128, this._opcode = b[0] & 15, this._payloadLength = b[1] & 127, this._opcode === 0) {
        if (_) {
          const v = this.createError(
            RangeError,
            "RSV1 must be clear",
            !0,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          w(v);
          return;
        }
        if (!this._fragmented) {
          const v = this.createError(
            RangeError,
            "invalid opcode 0",
            !0,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          w(v);
          return;
        }
        this._opcode = this._fragmented;
      } else if (this._opcode === 1 || this._opcode === 2) {
        if (this._fragmented) {
          const v = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            !0,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          w(v);
          return;
        }
        this._compressed = _;
      } else if (this._opcode > 7 && this._opcode < 11) {
        if (!this._fin) {
          const v = this.createError(
            RangeError,
            "FIN must be set",
            !0,
            1002,
            "WS_ERR_EXPECTED_FIN"
          );
          w(v);
          return;
        }
        if (_) {
          const v = this.createError(
            RangeError,
            "RSV1 must be clear",
            !0,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          w(v);
          return;
        }
        if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
          const v = this.createError(
            RangeError,
            `invalid payload length ${this._payloadLength}`,
            !0,
            1002,
            "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
          );
          w(v);
          return;
        }
      } else {
        const v = this.createError(
          RangeError,
          `invalid opcode ${this._opcode}`,
          !0,
          1002,
          "WS_ERR_INVALID_OPCODE"
        );
        w(v);
        return;
      }
      if (!this._fin && !this._fragmented && (this._fragmented = this._opcode), this._masked = (b[1] & 128) === 128, this._isServer) {
        if (!this._masked) {
          const v = this.createError(
            RangeError,
            "MASK must be set",
            !0,
            1002,
            "WS_ERR_EXPECTED_MASK"
          );
          w(v);
          return;
        }
      } else if (this._masked) {
        const v = this.createError(
          RangeError,
          "MASK must be clear",
          !0,
          1002,
          "WS_ERR_UNEXPECTED_MASK"
        );
        w(v);
        return;
      }
      this._payloadLength === 126 ? this._state = p : this._payloadLength === 127 ? this._state = g : this.haveLength(w);
    }
    /**
     * Gets extended payload length (7+16).
     *
     * @param {Function} cb Callback
     * @private
     */
    getPayloadLength16(w) {
      if (this._bufferedBytes < 2) {
        this._loop = !1;
        return;
      }
      this._payloadLength = this.consume(2).readUInt16BE(0), this.haveLength(w);
    }
    /**
     * Gets extended payload length (7+64).
     *
     * @param {Function} cb Callback
     * @private
     */
    getPayloadLength64(w) {
      if (this._bufferedBytes < 8) {
        this._loop = !1;
        return;
      }
      const b = this.consume(8), _ = b.readUInt32BE(0);
      if (_ > Math.pow(2, 21) - 1) {
        const v = this.createError(
          RangeError,
          "Unsupported WebSocket frame: payload length > 2^53 - 1",
          !1,
          1009,
          "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
        );
        w(v);
        return;
      }
      this._payloadLength = _ * Math.pow(2, 32) + b.readUInt32BE(4), this.haveLength(w);
    }
    /**
     * Payload length has been read.
     *
     * @param {Function} cb Callback
     * @private
     */
    haveLength(w) {
      if (this._payloadLength && this._opcode < 8 && (this._totalPayloadLength += this._payloadLength, this._totalPayloadLength > this._maxPayload && this._maxPayload > 0)) {
        const b = this.createError(
          RangeError,
          "Max payload size exceeded",
          !1,
          1009,
          "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
        );
        w(b);
        return;
      }
      this._masked ? this._state = y : this._state = m;
    }
    /**
     * Reads mask bytes.
     *
     * @private
     */
    getMask() {
      if (this._bufferedBytes < 4) {
        this._loop = !1;
        return;
      }
      this._mask = this.consume(4), this._state = m;
    }
    /**
     * Reads data bytes.
     *
     * @param {Function} cb Callback
     * @private
     */
    getData(w) {
      let b = r;
      if (this._payloadLength) {
        if (this._bufferedBytes < this._payloadLength) {
          this._loop = !1;
          return;
        }
        b = this.consume(this._payloadLength), this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0 && c(b, this._mask);
      }
      if (this._opcode > 7) {
        this.controlMessage(b, w);
        return;
      }
      if (this._compressed) {
        this._state = E, this.decompress(b, w);
        return;
      }
      b.length && (this._messageLength = this._totalPayloadLength, this._fragments.push(b)), this.dataMessage(w);
    }
    /**
     * Decompresses data.
     *
     * @param {Buffer} data Compressed data
     * @param {Function} cb Callback
     * @private
     */
    decompress(w, b) {
      this._extensions[t.extensionName].decompress(w, this._fin, (v, P) => {
        if (v) return b(v);
        if (P.length) {
          if (this._messageLength += P.length, this._messageLength > this._maxPayload && this._maxPayload > 0) {
            const C = this.createError(
              RangeError,
              "Max payload size exceeded",
              !1,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            b(C);
            return;
          }
          this._fragments.push(P);
        }
        this.dataMessage(b), this._state === u && this.startLoop(b);
      });
    }
    /**
     * Handles a data message.
     *
     * @param {Function} cb Callback
     * @private
     */
    dataMessage(w) {
      if (!this._fin) {
        this._state = u;
        return;
      }
      const b = this._messageLength, _ = this._fragments;
      if (this._totalPayloadLength = 0, this._messageLength = 0, this._fragmented = 0, this._fragments = [], this._opcode === 2) {
        let v;
        this._binaryType === "nodebuffer" ? v = s(_, b) : this._binaryType === "arraybuffer" ? v = a(s(_, b)) : this._binaryType === "blob" ? v = new Blob(_) : v = _, this._allowSynchronousEvents ? (this.emit("message", v, !0), this._state = u) : (this._state = T, setImmediate(() => {
          this.emit("message", v, !0), this._state = u, this.startLoop(w);
        }));
      } else {
        const v = s(_, b);
        if (!this._skipUTF8Validation && !l(v)) {
          const P = this.createError(
            Error,
            "invalid UTF-8 sequence",
            !0,
            1007,
            "WS_ERR_INVALID_UTF8"
          );
          w(P);
          return;
        }
        this._state === E || this._allowSynchronousEvents ? (this.emit("message", v, !1), this._state = u) : (this._state = T, setImmediate(() => {
          this.emit("message", v, !1), this._state = u, this.startLoop(w);
        }));
      }
    }
    /**
     * Handles a control message.
     *
     * @param {Buffer} data Data to handle
     * @return {(Error|RangeError|undefined)} A possible error
     * @private
     */
    controlMessage(w, b) {
      if (this._opcode === 8) {
        if (w.length === 0)
          this._loop = !1, this.emit("conclude", 1005, r), this.end();
        else {
          const _ = w.readUInt16BE(0);
          if (!d(_)) {
            const P = this.createError(
              RangeError,
              `invalid status code ${_}`,
              !0,
              1002,
              "WS_ERR_INVALID_CLOSE_CODE"
            );
            b(P);
            return;
          }
          const v = new f(
            w.buffer,
            w.byteOffset + 2,
            w.length - 2
          );
          if (!this._skipUTF8Validation && !l(v)) {
            const P = this.createError(
              Error,
              "invalid UTF-8 sequence",
              !0,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            b(P);
            return;
          }
          this._loop = !1, this.emit("conclude", _, v), this.end();
        }
        this._state = u;
        return;
      }
      this._allowSynchronousEvents ? (this.emit(this._opcode === 9 ? "ping" : "pong", w), this._state = u) : (this._state = T, setImmediate(() => {
        this.emit(this._opcode === 9 ? "ping" : "pong", w), this._state = u, this.startLoop(b);
      }));
    }
    /**
     * Builds an error object.
     *
     * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
     * @param {String} message The error message
     * @param {Boolean} prefix Specifies whether or not to add a default prefix to
     *     `message`
     * @param {Number} statusCode The status code
     * @param {String} errorCode The exposed error code
     * @return {(Error|RangeError)} The error
     * @private
     */
    createError(w, b, _, v, P) {
      this._loop = !1, this._errored = !0;
      const C = new w(
        _ ? `Invalid WebSocket frame: ${b}` : b
      );
      return Error.captureStackTrace(C, this.createError), C.code = P, C[i] = v, C;
    }
  }
  return So = A, So;
}
var Co, xu;
function am() {
  if (xu) return Co;
  xu = 1;
  const { Duplex: e } = Wt, { randomFillSync: t } = St, n = Si(), { EMPTY_BUFFER: r, kWebSocket: i, NOOP: o } = wn(), { isBlob: s, isValidStatusCode: a } = Ci(), { mask: c, toBuffer: d } = js(), l = Symbol("kByteLength"), f = Buffer.alloc(4), u = 8 * 1024;
  let p, g = u;
  const y = 0, m = 1, E = 2;
  class T {
    /**
     * Creates a Sender instance.
     *
     * @param {Duplex} socket The connection socket
     * @param {Object} [extensions] An object containing the negotiated extensions
     * @param {Function} [generateMask] The function used to generate the masking
     *     key
     */
    constructor(b, _, v) {
      this._extensions = _ || {}, v && (this._generateMask = v, this._maskBuffer = Buffer.alloc(4)), this._socket = b, this._firstFragment = !0, this._compress = !1, this._bufferedBytes = 0, this._queue = [], this._state = y, this.onerror = o, this[i] = void 0;
    }
    /**
     * Frames a piece of data according to the HyBi WebSocket protocol.
     *
     * @param {(Buffer|String)} data The data to frame
     * @param {Object} options Options object
     * @param {Boolean} [options.fin=false] Specifies whether or not to set the
     *     FIN bit
     * @param {Function} [options.generateMask] The function used to generate the
     *     masking key
     * @param {Boolean} [options.mask=false] Specifies whether or not to mask
     *     `data`
     * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
     *     key
     * @param {Number} options.opcode The opcode
     * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
     *     modified
     * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
     *     RSV1 bit
     * @return {(Buffer|String)[]} The framed data
     * @public
     */
    static frame(b, _) {
      let v, P = !1, C = 2, U = !1;
      _.mask && (v = _.maskBuffer || f, _.generateMask ? _.generateMask(v) : (g === u && (p === void 0 && (p = Buffer.alloc(u)), t(p, 0, u), g = 0), v[0] = p[g++], v[1] = p[g++], v[2] = p[g++], v[3] = p[g++]), U = (v[0] | v[1] | v[2] | v[3]) === 0, C = 6);
      let F;
      typeof b == "string" ? (!_.mask || U) && _[l] !== void 0 ? F = _[l] : (b = Buffer.from(b), F = b.length) : (F = b.length, P = _.mask && _.readOnly && !U);
      let M = F;
      F >= 65536 ? (C += 8, M = 127) : F > 125 && (C += 2, M = 126);
      const N = Buffer.allocUnsafe(P ? F + C : C);
      return N[0] = _.fin ? _.opcode | 128 : _.opcode, _.rsv1 && (N[0] |= 64), N[1] = M, M === 126 ? N.writeUInt16BE(F, 2) : M === 127 && (N[2] = N[3] = 0, N.writeUIntBE(F, 4, 6)), _.mask ? (N[1] |= 128, N[C - 4] = v[0], N[C - 3] = v[1], N[C - 2] = v[2], N[C - 1] = v[3], U ? [N, b] : P ? (c(b, v, N, C, F), [N]) : (c(b, v, b, 0, F), [N, b])) : [N, b];
    }
    /**
     * Sends a close message to the other peer.
     *
     * @param {Number} [code] The status code component of the body
     * @param {(String|Buffer)} [data] The message component of the body
     * @param {Boolean} [mask=false] Specifies whether or not to mask the message
     * @param {Function} [cb] Callback
     * @public
     */
    close(b, _, v, P) {
      let C;
      if (b === void 0)
        C = r;
      else {
        if (typeof b != "number" || !a(b))
          throw new TypeError("First argument must be a valid error code number");
        if (_ === void 0 || !_.length)
          C = Buffer.allocUnsafe(2), C.writeUInt16BE(b, 0);
        else {
          const F = Buffer.byteLength(_);
          if (F > 123)
            throw new RangeError("The message must not be greater than 123 bytes");
          C = Buffer.allocUnsafe(2 + F), C.writeUInt16BE(b, 0), typeof _ == "string" ? C.write(_, 2) : C.set(_, 2);
        }
      }
      const U = {
        [l]: C.length,
        fin: !0,
        generateMask: this._generateMask,
        mask: v,
        maskBuffer: this._maskBuffer,
        opcode: 8,
        readOnly: !1,
        rsv1: !1
      };
      this._state !== y ? this.enqueue([this.dispatch, C, !1, U, P]) : this.sendFrame(T.frame(C, U), P);
    }
    /**
     * Sends a ping message to the other peer.
     *
     * @param {*} data The message to send
     * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
     * @param {Function} [cb] Callback
     * @public
     */
    ping(b, _, v) {
      let P, C;
      if (typeof b == "string" ? (P = Buffer.byteLength(b), C = !1) : s(b) ? (P = b.size, C = !1) : (b = d(b), P = b.length, C = d.readOnly), P > 125)
        throw new RangeError("The data size must not be greater than 125 bytes");
      const U = {
        [l]: P,
        fin: !0,
        generateMask: this._generateMask,
        mask: _,
        maskBuffer: this._maskBuffer,
        opcode: 9,
        readOnly: C,
        rsv1: !1
      };
      s(b) ? this._state !== y ? this.enqueue([this.getBlobData, b, !1, U, v]) : this.getBlobData(b, !1, U, v) : this._state !== y ? this.enqueue([this.dispatch, b, !1, U, v]) : this.sendFrame(T.frame(b, U), v);
    }
    /**
     * Sends a pong message to the other peer.
     *
     * @param {*} data The message to send
     * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
     * @param {Function} [cb] Callback
     * @public
     */
    pong(b, _, v) {
      let P, C;
      if (typeof b == "string" ? (P = Buffer.byteLength(b), C = !1) : s(b) ? (P = b.size, C = !1) : (b = d(b), P = b.length, C = d.readOnly), P > 125)
        throw new RangeError("The data size must not be greater than 125 bytes");
      const U = {
        [l]: P,
        fin: !0,
        generateMask: this._generateMask,
        mask: _,
        maskBuffer: this._maskBuffer,
        opcode: 10,
        readOnly: C,
        rsv1: !1
      };
      s(b) ? this._state !== y ? this.enqueue([this.getBlobData, b, !1, U, v]) : this.getBlobData(b, !1, U, v) : this._state !== y ? this.enqueue([this.dispatch, b, !1, U, v]) : this.sendFrame(T.frame(b, U), v);
    }
    /**
     * Sends a data message to the other peer.
     *
     * @param {*} data The message to send
     * @param {Object} options Options object
     * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
     *     or text
     * @param {Boolean} [options.compress=false] Specifies whether or not to
     *     compress `data`
     * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
     *     last one
     * @param {Boolean} [options.mask=false] Specifies whether or not to mask
     *     `data`
     * @param {Function} [cb] Callback
     * @public
     */
    send(b, _, v) {
      const P = this._extensions[n.extensionName];
      let C = _.binary ? 2 : 1, U = _.compress, F, M;
      typeof b == "string" ? (F = Buffer.byteLength(b), M = !1) : s(b) ? (F = b.size, M = !1) : (b = d(b), F = b.length, M = d.readOnly), this._firstFragment ? (this._firstFragment = !1, U && P && P.params[P._isServer ? "server_no_context_takeover" : "client_no_context_takeover"] && (U = F >= P._threshold), this._compress = U) : (U = !1, C = 0), _.fin && (this._firstFragment = !0);
      const N = {
        [l]: F,
        fin: _.fin,
        generateMask: this._generateMask,
        mask: _.mask,
        maskBuffer: this._maskBuffer,
        opcode: C,
        readOnly: M,
        rsv1: U
      };
      s(b) ? this._state !== y ? this.enqueue([this.getBlobData, b, this._compress, N, v]) : this.getBlobData(b, this._compress, N, v) : this._state !== y ? this.enqueue([this.dispatch, b, this._compress, N, v]) : this.dispatch(b, this._compress, N, v);
    }
    /**
     * Gets the contents of a blob as binary data.
     *
     * @param {Blob} blob The blob
     * @param {Boolean} [compress=false] Specifies whether or not to compress
     *     the data
     * @param {Object} options Options object
     * @param {Boolean} [options.fin=false] Specifies whether or not to set the
     *     FIN bit
     * @param {Function} [options.generateMask] The function used to generate the
     *     masking key
     * @param {Boolean} [options.mask=false] Specifies whether or not to mask
     *     `data`
     * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
     *     key
     * @param {Number} options.opcode The opcode
     * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
     *     modified
     * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
     *     RSV1 bit
     * @param {Function} [cb] Callback
     * @private
     */
    getBlobData(b, _, v, P) {
      this._bufferedBytes += v[l], this._state = E, b.arrayBuffer().then((C) => {
        if (this._socket.destroyed) {
          const F = new Error(
            "The socket was closed while the blob was being read"
          );
          process.nextTick(A, this, F, P);
          return;
        }
        this._bufferedBytes -= v[l];
        const U = d(C);
        _ ? this.dispatch(U, _, v, P) : (this._state = y, this.sendFrame(T.frame(U, v), P), this.dequeue());
      }).catch((C) => {
        process.nextTick(D, this, C, P);
      });
    }
    /**
     * Dispatches a message.
     *
     * @param {(Buffer|String)} data The message to send
     * @param {Boolean} [compress=false] Specifies whether or not to compress
     *     `data`
     * @param {Object} options Options object
     * @param {Boolean} [options.fin=false] Specifies whether or not to set the
     *     FIN bit
     * @param {Function} [options.generateMask] The function used to generate the
     *     masking key
     * @param {Boolean} [options.mask=false] Specifies whether or not to mask
     *     `data`
     * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
     *     key
     * @param {Number} options.opcode The opcode
     * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
     *     modified
     * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
     *     RSV1 bit
     * @param {Function} [cb] Callback
     * @private
     */
    dispatch(b, _, v, P) {
      if (!_) {
        this.sendFrame(T.frame(b, v), P);
        return;
      }
      const C = this._extensions[n.extensionName];
      this._bufferedBytes += v[l], this._state = m, C.compress(b, v.fin, (U, F) => {
        if (this._socket.destroyed) {
          const M = new Error(
            "The socket was closed while data was being compressed"
          );
          A(this, M, P);
          return;
        }
        this._bufferedBytes -= v[l], this._state = y, v.readOnly = !1, this.sendFrame(T.frame(F, v), P), this.dequeue();
      });
    }
    /**
     * Executes queued send operations.
     *
     * @private
     */
    dequeue() {
      for (; this._state === y && this._queue.length; ) {
        const b = this._queue.shift();
        this._bufferedBytes -= b[3][l], Reflect.apply(b[0], this, b.slice(1));
      }
    }
    /**
     * Enqueues a send operation.
     *
     * @param {Array} params Send operation parameters.
     * @private
     */
    enqueue(b) {
      this._bufferedBytes += b[3][l], this._queue.push(b);
    }
    /**
     * Sends a frame.
     *
     * @param {(Buffer | String)[]} list The frame to send
     * @param {Function} [cb] Callback
     * @private
     */
    sendFrame(b, _) {
      b.length === 2 ? (this._socket.cork(), this._socket.write(b[0]), this._socket.write(b[1], _), this._socket.uncork()) : this._socket.write(b[0], _);
    }
  }
  Co = T;
  function A(w, b, _) {
    typeof _ == "function" && _(b);
    for (let v = 0; v < w._queue.length; v++) {
      const P = w._queue[v], C = P[P.length - 1];
      typeof C == "function" && C(b);
    }
  }
  function D(w, b, _) {
    A(w, b, _), w.onerror(b);
  }
  return Co;
}
var To, Nu;
function lE() {
  if (Nu) return To;
  Nu = 1;
  const { kForOnEventAttribute: e, kListener: t } = wn(), n = Symbol("kCode"), r = Symbol("kData"), i = Symbol("kError"), o = Symbol("kMessage"), s = Symbol("kReason"), a = Symbol("kTarget"), c = Symbol("kType"), d = Symbol("kWasClean");
  class l {
    /**
     * Create a new `Event`.
     *
     * @param {String} type The name of the event
     * @throws {TypeError} If the `type` argument is not specified
     */
    constructor(E) {
      this[a] = null, this[c] = E;
    }
    /**
     * @type {*}
     */
    get target() {
      return this[a];
    }
    /**
     * @type {String}
     */
    get type() {
      return this[c];
    }
  }
  Object.defineProperty(l.prototype, "target", { enumerable: !0 }), Object.defineProperty(l.prototype, "type", { enumerable: !0 });
  class f extends l {
    /**
     * Create a new `CloseEvent`.
     *
     * @param {String} type The name of the event
     * @param {Object} [options] A dictionary object that allows for setting
     *     attributes via object members of the same name
     * @param {Number} [options.code=0] The status code explaining why the
     *     connection was closed
     * @param {String} [options.reason=''] A human-readable string explaining why
     *     the connection was closed
     * @param {Boolean} [options.wasClean=false] Indicates whether or not the
     *     connection was cleanly closed
     */
    constructor(E, T = {}) {
      super(E), this[n] = T.code === void 0 ? 0 : T.code, this[s] = T.reason === void 0 ? "" : T.reason, this[d] = T.wasClean === void 0 ? !1 : T.wasClean;
    }
    /**
     * @type {Number}
     */
    get code() {
      return this[n];
    }
    /**
     * @type {String}
     */
    get reason() {
      return this[s];
    }
    /**
     * @type {Boolean}
     */
    get wasClean() {
      return this[d];
    }
  }
  Object.defineProperty(f.prototype, "code", { enumerable: !0 }), Object.defineProperty(f.prototype, "reason", { enumerable: !0 }), Object.defineProperty(f.prototype, "wasClean", { enumerable: !0 });
  class u extends l {
    /**
     * Create a new `ErrorEvent`.
     *
     * @param {String} type The name of the event
     * @param {Object} [options] A dictionary object that allows for setting
     *     attributes via object members of the same name
     * @param {*} [options.error=null] The error that generated this event
     * @param {String} [options.message=''] The error message
     */
    constructor(E, T = {}) {
      super(E), this[i] = T.error === void 0 ? null : T.error, this[o] = T.message === void 0 ? "" : T.message;
    }
    /**
     * @type {*}
     */
    get error() {
      return this[i];
    }
    /**
     * @type {String}
     */
    get message() {
      return this[o];
    }
  }
  Object.defineProperty(u.prototype, "error", { enumerable: !0 }), Object.defineProperty(u.prototype, "message", { enumerable: !0 });
  class p extends l {
    /**
     * Create a new `MessageEvent`.
     *
     * @param {String} type The name of the event
     * @param {Object} [options] A dictionary object that allows for setting
     *     attributes via object members of the same name
     * @param {*} [options.data=null] The message content
     */
    constructor(E, T = {}) {
      super(E), this[r] = T.data === void 0 ? null : T.data;
    }
    /**
     * @type {*}
     */
    get data() {
      return this[r];
    }
  }
  Object.defineProperty(p.prototype, "data", { enumerable: !0 }), To = {
    CloseEvent: f,
    ErrorEvent: u,
    Event: l,
    EventTarget: {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(m, E, T = {}) {
        for (const D of this.listeners(m))
          if (!T[e] && D[t] === E && !D[e])
            return;
        let A;
        if (m === "message")
          A = function(w, b) {
            const _ = new p("message", {
              data: b ? w : w.toString()
            });
            _[a] = this, y(E, this, _);
          };
        else if (m === "close")
          A = function(w, b) {
            const _ = new f("close", {
              code: w,
              reason: b.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            _[a] = this, y(E, this, _);
          };
        else if (m === "error")
          A = function(w) {
            const b = new u("error", {
              error: w,
              message: w.message
            });
            b[a] = this, y(E, this, b);
          };
        else if (m === "open")
          A = function() {
            const w = new l("open");
            w[a] = this, y(E, this, w);
          };
        else
          return;
        A[e] = !!T[e], A[t] = E, T.once ? this.once(m, A) : this.on(m, A);
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(m, E) {
        for (const T of this.listeners(m))
          if (T[t] === E && !T[e]) {
            this.removeListener(m, T);
            break;
          }
      }
    },
    MessageEvent: p
  };
  function y(m, E, T) {
    typeof m == "object" && m.handleEvent ? m.handleEvent.call(m, T) : m.call(E, T);
  }
  return To;
}
var Ro, Ou;
function fl() {
  if (Ou) return Ro;
  Ou = 1;
  const { tokenChars: e } = Ci();
  function t(i, o, s) {
    i[o] === void 0 ? i[o] = [s] : i[o].push(s);
  }
  function n(i) {
    const o = /* @__PURE__ */ Object.create(null);
    let s = /* @__PURE__ */ Object.create(null), a = !1, c = !1, d = !1, l, f, u = -1, p = -1, g = -1, y = 0;
    for (; y < i.length; y++)
      if (p = i.charCodeAt(y), l === void 0)
        if (g === -1 && e[p] === 1)
          u === -1 && (u = y);
        else if (y !== 0 && (p === 32 || p === 9))
          g === -1 && u !== -1 && (g = y);
        else if (p === 59 || p === 44) {
          if (u === -1)
            throw new SyntaxError(`Unexpected character at index ${y}`);
          g === -1 && (g = y);
          const E = i.slice(u, g);
          p === 44 ? (t(o, E, s), s = /* @__PURE__ */ Object.create(null)) : l = E, u = g = -1;
        } else
          throw new SyntaxError(`Unexpected character at index ${y}`);
      else if (f === void 0)
        if (g === -1 && e[p] === 1)
          u === -1 && (u = y);
        else if (p === 32 || p === 9)
          g === -1 && u !== -1 && (g = y);
        else if (p === 59 || p === 44) {
          if (u === -1)
            throw new SyntaxError(`Unexpected character at index ${y}`);
          g === -1 && (g = y), t(s, i.slice(u, g), !0), p === 44 && (t(o, l, s), s = /* @__PURE__ */ Object.create(null), l = void 0), u = g = -1;
        } else if (p === 61 && u !== -1 && g === -1)
          f = i.slice(u, y), u = g = -1;
        else
          throw new SyntaxError(`Unexpected character at index ${y}`);
      else if (c) {
        if (e[p] !== 1)
          throw new SyntaxError(`Unexpected character at index ${y}`);
        u === -1 ? u = y : a || (a = !0), c = !1;
      } else if (d)
        if (e[p] === 1)
          u === -1 && (u = y);
        else if (p === 34 && u !== -1)
          d = !1, g = y;
        else if (p === 92)
          c = !0;
        else
          throw new SyntaxError(`Unexpected character at index ${y}`);
      else if (p === 34 && i.charCodeAt(y - 1) === 61)
        d = !0;
      else if (g === -1 && e[p] === 1)
        u === -1 && (u = y);
      else if (u !== -1 && (p === 32 || p === 9))
        g === -1 && (g = y);
      else if (p === 59 || p === 44) {
        if (u === -1)
          throw new SyntaxError(`Unexpected character at index ${y}`);
        g === -1 && (g = y);
        let E = i.slice(u, g);
        a && (E = E.replace(/\\/g, ""), a = !1), t(s, f, E), p === 44 && (t(o, l, s), s = /* @__PURE__ */ Object.create(null), l = void 0), f = void 0, u = g = -1;
      } else
        throw new SyntaxError(`Unexpected character at index ${y}`);
    if (u === -1 || d || p === 32 || p === 9)
      throw new SyntaxError("Unexpected end of input");
    g === -1 && (g = y);
    const m = i.slice(u, g);
    return l === void 0 ? t(o, m, s) : (f === void 0 ? t(s, m, !0) : a ? t(s, f, m.replace(/\\/g, "")) : t(s, f, m), t(o, l, s)), o;
  }
  function r(i) {
    return Object.keys(i).map((o) => {
      let s = i[o];
      return Array.isArray(s) || (s = [s]), s.map((a) => [o].concat(
        Object.keys(a).map((c) => {
          let d = a[c];
          return Array.isArray(d) || (d = [d]), d.map((l) => l === !0 ? c : `${c}=${l}`).join("; ");
        })
      ).join("; ")).join(", ");
    }).join(", ");
  }
  return Ro = { format: r, parse: n }, Ro;
}
var Ao, Lu;
function hl() {
  if (Lu) return Ao;
  Lu = 1;
  const e = ks, t = Yc, n = wi, r = Ky, i = Yy, { randomBytes: o, createHash: s } = St, { Duplex: a, Readable: c } = Wt, { URL: d } = nn, l = Si(), f = om(), u = am(), { isBlob: p } = Ci(), {
    BINARY_TYPES: g,
    CLOSE_TIMEOUT: y,
    EMPTY_BUFFER: m,
    GUID: E,
    kForOnEventAttribute: T,
    kListener: A,
    kStatusCode: D,
    kWebSocket: w,
    NOOP: b
  } = wn(), {
    EventTarget: { addEventListener: _, removeEventListener: v }
  } = lE(), { format: P, parse: C } = fl(), { toBuffer: U } = js(), F = Symbol("kAborted"), M = [8, 13], N = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"], k = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
  class B extends e {
    /**
     * Create a new `WebSocket`.
     *
     * @param {(String|URL)} address The URL to which to connect
     * @param {(String|String[])} [protocols] The subprotocols
     * @param {Object} [options] Connection options
     */
    constructor(V, ue, ve) {
      super(), this._binaryType = g[0], this._closeCode = 1006, this._closeFrameReceived = !1, this._closeFrameSent = !1, this._closeMessage = m, this._closeTimer = null, this._errorEmitted = !1, this._extensions = {}, this._paused = !1, this._protocol = "", this._readyState = B.CONNECTING, this._receiver = null, this._sender = null, this._socket = null, V !== null ? (this._bufferedAmount = 0, this._isServer = !1, this._redirects = 0, ue === void 0 ? ue = [] : Array.isArray(ue) || (typeof ue == "object" && ue !== null ? (ve = ue, ue = []) : ue = [ue]), O(this, V, ue, ve)) : (this._autoPong = ve.autoPong, this._closeTimeout = ve.closeTimeout, this._isServer = !0);
    }
    /**
     * For historical reasons, the custom "nodebuffer" type is used by the default
     * instead of "blob".
     *
     * @type {String}
     */
    get binaryType() {
      return this._binaryType;
    }
    set binaryType(V) {
      g.includes(V) && (this._binaryType = V, this._receiver && (this._receiver._binaryType = V));
    }
    /**
     * @type {Number}
     */
    get bufferedAmount() {
      return this._socket ? this._socket._writableState.length + this._sender._bufferedBytes : this._bufferedAmount;
    }
    /**
     * @type {String}
     */
    get extensions() {
      return Object.keys(this._extensions).join();
    }
    /**
     * @type {Boolean}
     */
    get isPaused() {
      return this._paused;
    }
    /**
     * @type {Function}
     */
    /* istanbul ignore next */
    get onclose() {
      return null;
    }
    /**
     * @type {Function}
     */
    /* istanbul ignore next */
    get onerror() {
      return null;
    }
    /**
     * @type {Function}
     */
    /* istanbul ignore next */
    get onopen() {
      return null;
    }
    /**
     * @type {Function}
     */
    /* istanbul ignore next */
    get onmessage() {
      return null;
    }
    /**
     * @type {String}
     */
    get protocol() {
      return this._protocol;
    }
    /**
     * @type {Number}
     */
    get readyState() {
      return this._readyState;
    }
    /**
     * @type {String}
     */
    get url() {
      return this._url;
    }
    /**
     * Set up the socket and the internal resources.
     *
     * @param {Duplex} socket The network socket between the server and client
     * @param {Buffer} head The first packet of the upgraded stream
     * @param {Object} options Options object
     * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
     *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
     *     multiple times in the same tick
     * @param {Function} [options.generateMask] The function used to generate the
     *     masking key
     * @param {Number} [options.maxPayload=0] The maximum allowed message size
     * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
     *     not to skip UTF-8 validation for text and close messages
     * @private
     */
    setSocket(V, ue, ve) {
      const de = new f({
        allowSynchronousEvents: ve.allowSynchronousEvents,
        binaryType: this.binaryType,
        extensions: this._extensions,
        isServer: this._isServer,
        maxPayload: ve.maxPayload,
        skipUTF8Validation: ve.skipUTF8Validation
      }), h = new u(V, this._extensions, ve.generateMask);
      this._receiver = de, this._sender = h, this._socket = V, de[w] = this, h[w] = this, V[w] = this, de.on("conclude", Ie), de.on("drain", Re), de.on("error", te), de.on("message", De), de.on("ping", Ue), de.on("pong", We), h.onerror = Fe, V.setTimeout && V.setTimeout(0), V.setNoDelay && V.setNoDelay(), ue.length > 0 && V.unshift(ue), V.on("close", S), V.on("data", q), V.on("end", L), V.on("error", Oe), this._readyState = B.OPEN, this.emit("open");
    }
    /**
     * Emit the `'close'` event.
     *
     * @private
     */
    emitClose() {
      if (!this._socket) {
        this._readyState = B.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
        return;
      }
      this._extensions[l.extensionName] && this._extensions[l.extensionName].cleanup(), this._receiver.removeAllListeners(), this._readyState = B.CLOSED, this.emit("close", this._closeCode, this._closeMessage);
    }
    /**
     * Start a closing handshake.
     *
     *          +----------+   +-----------+   +----------+
     *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
     *    |     +----------+   +-----------+   +----------+     |
     *          +----------+   +-----------+         |
     * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
     *          +----------+   +-----------+   |
     *    |           |                        |   +---+        |
     *                +------------------------+-->|fin| - - - -
     *    |         +---+                      |   +---+
     *     - - - - -|fin|<---------------------+
     *              +---+
     *
     * @param {Number} [code] Status code explaining why the connection is closing
     * @param {(String|Buffer)} [data] The reason why the connection is
     *     closing
     * @public
     */
    close(V, ue) {
      if (this.readyState !== B.CLOSED) {
        if (this.readyState === B.CONNECTING) {
          Ee(this, this._req, "WebSocket was closed before the connection was established");
          return;
        }
        if (this.readyState === B.CLOSING) {
          this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end();
          return;
        }
        this._readyState = B.CLOSING, this._sender.close(V, ue, !this._isServer, (ve) => {
          ve || (this._closeFrameSent = !0, (this._closeFrameReceived || this._receiver._writableState.errorEmitted) && this._socket.end());
        }), R(this);
      }
    }
    /**
     * Pause the socket.
     *
     * @public
     */
    pause() {
      this.readyState === B.CONNECTING || this.readyState === B.CLOSED || (this._paused = !0, this._socket.pause());
    }
    /**
     * Send a ping.
     *
     * @param {*} [data] The data to send
     * @param {Boolean} [mask] Indicates whether or not to mask `data`
     * @param {Function} [cb] Callback which is executed when the ping is sent
     * @public
     */
    ping(V, ue, ve) {
      if (this.readyState === B.CONNECTING)
        throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
      if (typeof V == "function" ? (ve = V, V = ue = void 0) : typeof ue == "function" && (ve = ue, ue = void 0), typeof V == "number" && (V = V.toString()), this.readyState !== B.OPEN) {
        re(this, V, ve);
        return;
      }
      ue === void 0 && (ue = !this._isServer), this._sender.ping(V || m, ue, ve);
    }
    /**
     * Send a pong.
     *
     * @param {*} [data] The data to send
     * @param {Boolean} [mask] Indicates whether or not to mask `data`
     * @param {Function} [cb] Callback which is executed when the pong is sent
     * @public
     */
    pong(V, ue, ve) {
      if (this.readyState === B.CONNECTING)
        throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
      if (typeof V == "function" ? (ve = V, V = ue = void 0) : typeof ue == "function" && (ve = ue, ue = void 0), typeof V == "number" && (V = V.toString()), this.readyState !== B.OPEN) {
        re(this, V, ve);
        return;
      }
      ue === void 0 && (ue = !this._isServer), this._sender.pong(V || m, ue, ve);
    }
    /**
     * Resume the socket.
     *
     * @public
     */
    resume() {
      this.readyState === B.CONNECTING || this.readyState === B.CLOSED || (this._paused = !1, this._receiver._writableState.needDrain || this._socket.resume());
    }
    /**
     * Send a data message.
     *
     * @param {*} data The message to send
     * @param {Object} [options] Options object
     * @param {Boolean} [options.binary] Specifies whether `data` is binary or
     *     text
     * @param {Boolean} [options.compress] Specifies whether or not to compress
     *     `data`
     * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
     *     last one
     * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
     * @param {Function} [cb] Callback which is executed when data is written out
     * @public
     */
    send(V, ue, ve) {
      if (this.readyState === B.CONNECTING)
        throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
      if (typeof ue == "function" && (ve = ue, ue = {}), typeof V == "number" && (V = V.toString()), this.readyState !== B.OPEN) {
        re(this, V, ve);
        return;
      }
      const de = {
        binary: typeof V != "string",
        mask: !this._isServer,
        compress: !0,
        fin: !0,
        ...ue
      };
      this._extensions[l.extensionName] || (de.compress = !1), this._sender.send(V || m, de, ve);
    }
    /**
     * Forcibly close the connection.
     *
     * @public
     */
    terminate() {
      if (this.readyState !== B.CLOSED) {
        if (this.readyState === B.CONNECTING) {
          Ee(this, this._req, "WebSocket was closed before the connection was established");
          return;
        }
        this._socket && (this._readyState = B.CLOSING, this._socket.destroy());
      }
    }
  }
  Object.defineProperty(B, "CONNECTING", {
    enumerable: !0,
    value: N.indexOf("CONNECTING")
  }), Object.defineProperty(B.prototype, "CONNECTING", {
    enumerable: !0,
    value: N.indexOf("CONNECTING")
  }), Object.defineProperty(B, "OPEN", {
    enumerable: !0,
    value: N.indexOf("OPEN")
  }), Object.defineProperty(B.prototype, "OPEN", {
    enumerable: !0,
    value: N.indexOf("OPEN")
  }), Object.defineProperty(B, "CLOSING", {
    enumerable: !0,
    value: N.indexOf("CLOSING")
  }), Object.defineProperty(B.prototype, "CLOSING", {
    enumerable: !0,
    value: N.indexOf("CLOSING")
  }), Object.defineProperty(B, "CLOSED", {
    enumerable: !0,
    value: N.indexOf("CLOSED")
  }), Object.defineProperty(B.prototype, "CLOSED", {
    enumerable: !0,
    value: N.indexOf("CLOSED")
  }), [
    "binaryType",
    "bufferedAmount",
    "extensions",
    "isPaused",
    "protocol",
    "readyState",
    "url"
  ].forEach((W) => {
    Object.defineProperty(B.prototype, W, { enumerable: !0 });
  }), ["open", "error", "close", "message"].forEach((W) => {
    Object.defineProperty(B.prototype, `on${W}`, {
      enumerable: !0,
      get() {
        for (const V of this.listeners(W))
          if (V[T]) return V[A];
        return null;
      },
      set(V) {
        for (const ue of this.listeners(W))
          if (ue[T]) {
            this.removeListener(W, ue);
            break;
          }
        typeof V == "function" && this.addEventListener(W, V, {
          [T]: !0
        });
      }
    });
  }), B.prototype.addEventListener = _, B.prototype.removeEventListener = v, Ao = B;
  function O(W, V, ue, ve) {
    const de = {
      allowSynchronousEvents: !0,
      autoPong: !0,
      closeTimeout: y,
      protocolVersion: M[1],
      maxPayload: 104857600,
      skipUTF8Validation: !1,
      perMessageDeflate: !0,
      followRedirects: !1,
      maxRedirects: 10,
      ...ve,
      socketPath: void 0,
      hostname: void 0,
      protocol: void 0,
      timeout: void 0,
      method: "GET",
      host: void 0,
      path: void 0,
      port: void 0
    };
    if (W._autoPong = de.autoPong, W._closeTimeout = de.closeTimeout, !M.includes(de.protocolVersion))
      throw new RangeError(
        `Unsupported protocol version: ${de.protocolVersion} (supported versions: ${M.join(", ")})`
      );
    let h;
    if (V instanceof d)
      h = V;
    else
      try {
        h = new d(V);
      } catch {
        throw new SyntaxError(`Invalid URL: ${V}`);
      }
    h.protocol === "http:" ? h.protocol = "ws:" : h.protocol === "https:" && (h.protocol = "wss:"), W._url = h.href;
    const H = h.protocol === "wss:", K = h.protocol === "ws+unix:";
    let le;
    if (h.protocol !== "ws:" && !H && !K ? le = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"` : K && !h.pathname ? le = "The URL's pathname is empty" : h.hash && (le = "The URL contains a fragment identifier"), le) {
      const _e = new SyntaxError(le);
      if (W._redirects === 0)
        throw _e;
      G(W, _e);
      return;
    }
    const X = H ? 443 : 80, ce = o(16).toString("base64"), oe = H ? t.request : n.request, fe = /* @__PURE__ */ new Set();
    let pe;
    if (de.createConnection = de.createConnection || (H ? se : Y), de.defaultPort = de.defaultPort || X, de.port = h.port || X, de.host = h.hostname.startsWith("[") ? h.hostname.slice(1, -1) : h.hostname, de.headers = {
      ...de.headers,
      "Sec-WebSocket-Version": de.protocolVersion,
      "Sec-WebSocket-Key": ce,
      Connection: "Upgrade",
      Upgrade: "websocket"
    }, de.path = h.pathname + h.search, de.timeout = de.handshakeTimeout, de.perMessageDeflate && (pe = new l({
      ...de.perMessageDeflate,
      isServer: !1,
      maxPayload: de.maxPayload
    }), de.headers["Sec-WebSocket-Extensions"] = P({
      [l.extensionName]: pe.offer()
    })), ue.length) {
      for (const _e of ue) {
        if (typeof _e != "string" || !k.test(_e) || fe.has(_e))
          throw new SyntaxError(
            "An invalid or duplicated subprotocol was specified"
          );
        fe.add(_e);
      }
      de.headers["Sec-WebSocket-Protocol"] = ue.join(",");
    }
    if (de.origin && (de.protocolVersion < 13 ? de.headers["Sec-WebSocket-Origin"] = de.origin : de.headers.Origin = de.origin), (h.username || h.password) && (de.auth = `${h.username}:${h.password}`), K) {
      const _e = de.path.split(":");
      de.socketPath = _e[0], de.path = _e[1];
    }
    let Te;
    if (de.followRedirects) {
      if (W._redirects === 0) {
        W._originalIpc = K, W._originalSecure = H, W._originalHostOrSocketPath = K ? de.socketPath : h.host;
        const _e = ve && ve.headers;
        if (ve = { ...ve, headers: {} }, _e)
          for (const [ye, I] of Object.entries(_e))
            ve.headers[ye.toLowerCase()] = I;
      } else if (W.listenerCount("redirect") === 0) {
        const _e = K ? W._originalIpc ? de.socketPath === W._originalHostOrSocketPath : !1 : W._originalIpc ? !1 : h.host === W._originalHostOrSocketPath;
        (!_e || W._originalSecure && !H) && (delete de.headers.authorization, delete de.headers.cookie, _e || delete de.headers.host, de.auth = void 0);
      }
      de.auth && !ve.headers.authorization && (ve.headers.authorization = "Basic " + Buffer.from(de.auth).toString("base64")), Te = W._req = oe(de), W._redirects && W.emit("redirect", W.url, Te);
    } else
      Te = W._req = oe(de);
    de.timeout && Te.on("timeout", () => {
      Ee(W, Te, "Opening handshake has timed out");
    }), Te.on("error", (_e) => {
      Te === null || Te[F] || (Te = W._req = null, G(W, _e));
    }), Te.on("response", (_e) => {
      const ye = _e.headers.location, I = _e.statusCode;
      if (ye && de.followRedirects && I >= 300 && I < 400) {
        if (++W._redirects > de.maxRedirects) {
          Ee(W, Te, "Maximum redirects exceeded");
          return;
        }
        Te.abort();
        let j;
        try {
          j = new d(ye, V);
        } catch {
          const J = new SyntaxError(`Invalid URL: ${ye}`);
          G(W, J);
          return;
        }
        O(W, j, ue, ve);
      } else W.emit("unexpected-response", Te, _e) || Ee(
        W,
        Te,
        `Unexpected server response: ${_e.statusCode}`
      );
    }), Te.on("upgrade", (_e, ye, I) => {
      if (W.emit("upgrade", _e), W.readyState !== B.CONNECTING) return;
      Te = W._req = null;
      const j = _e.headers.upgrade;
      if (j === void 0 || j.toLowerCase() !== "websocket") {
        Ee(W, ye, "Invalid Upgrade header");
        return;
      }
      const Z = s("sha1").update(ce + E).digest("base64");
      if (_e.headers["sec-websocket-accept"] !== Z) {
        Ee(W, ye, "Invalid Sec-WebSocket-Accept header");
        return;
      }
      const J = _e.headers["sec-websocket-protocol"];
      let ee;
      if (J !== void 0 ? fe.size ? fe.has(J) || (ee = "Server sent an invalid subprotocol") : ee = "Server sent a subprotocol but none was requested" : fe.size && (ee = "Server sent no subprotocol"), ee) {
        Ee(W, ye, ee);
        return;
      }
      J && (W._protocol = J);
      const he = _e.headers["sec-websocket-extensions"];
      if (he !== void 0) {
        if (!pe) {
          Ee(W, ye, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
          return;
        }
        let ae;
        try {
          ae = C(he);
        } catch {
          Ee(W, ye, "Invalid Sec-WebSocket-Extensions header");
          return;
        }
        const me = Object.keys(ae);
        if (me.length !== 1 || me[0] !== l.extensionName) {
          Ee(W, ye, "Server indicated an extension that was not requested");
          return;
        }
        try {
          pe.accept(ae[l.extensionName]);
        } catch {
          Ee(W, ye, "Invalid Sec-WebSocket-Extensions header");
          return;
        }
        W._extensions[l.extensionName] = pe;
      }
      W.setSocket(ye, I, {
        allowSynchronousEvents: de.allowSynchronousEvents,
        generateMask: de.generateMask,
        maxPayload: de.maxPayload,
        skipUTF8Validation: de.skipUTF8Validation
      });
    }), de.finishRequest ? de.finishRequest(Te, W) : Te.end();
  }
  function G(W, V) {
    W._readyState = B.CLOSING, W._errorEmitted = !0, W.emit("error", V), W.emitClose();
  }
  function Y(W) {
    return W.path = W.socketPath, r.connect(W);
  }
  function se(W) {
    return W.path = void 0, !W.servername && W.servername !== "" && (W.servername = r.isIP(W.host) ? "" : W.host), i.connect(W);
  }
  function Ee(W, V, ue) {
    W._readyState = B.CLOSING;
    const ve = new Error(ue);
    Error.captureStackTrace(ve, Ee), V.setHeader ? (V[F] = !0, V.abort(), V.socket && !V.socket.destroyed && V.socket.destroy(), process.nextTick(G, W, ve)) : (V.destroy(ve), V.once("error", W.emit.bind(W, "error")), V.once("close", W.emitClose.bind(W)));
  }
  function re(W, V, ue) {
    if (V) {
      const ve = p(V) ? V.size : U(V).length;
      W._socket ? W._sender._bufferedBytes += ve : W._bufferedAmount += ve;
    }
    if (ue) {
      const ve = new Error(
        `WebSocket is not open: readyState ${W.readyState} (${N[W.readyState]})`
      );
      process.nextTick(ue, ve);
    }
  }
  function Ie(W, V) {
    const ue = this[w];
    ue._closeFrameReceived = !0, ue._closeMessage = V, ue._closeCode = W, ue._socket[w] !== void 0 && (ue._socket.removeListener("data", q), process.nextTick($e, ue._socket), W === 1005 ? ue.close() : ue.close(W, V));
  }
  function Re() {
    const W = this[w];
    W.isPaused || W._socket.resume();
  }
  function te(W) {
    const V = this[w];
    V._socket[w] !== void 0 && (V._socket.removeListener("data", q), process.nextTick($e, V._socket), V.close(W[D])), V._errorEmitted || (V._errorEmitted = !0, V.emit("error", W));
  }
  function Se() {
    this[w].emitClose();
  }
  function De(W, V) {
    this[w].emit("message", W, V);
  }
  function Ue(W) {
    const V = this[w];
    V._autoPong && V.pong(W, !this._isServer, b), V.emit("ping", W);
  }
  function We(W) {
    this[w].emit("pong", W);
  }
  function $e(W) {
    W.resume();
  }
  function Fe(W) {
    const V = this[w];
    V.readyState !== B.CLOSED && (V.readyState === B.OPEN && (V._readyState = B.CLOSING, R(V)), this._socket.end(), V._errorEmitted || (V._errorEmitted = !0, V.emit("error", W)));
  }
  function R(W) {
    W._closeTimer = setTimeout(
      W._socket.destroy.bind(W._socket),
      W._closeTimeout
    );
  }
  function S() {
    const W = this[w];
    if (this.removeListener("close", S), this.removeListener("data", q), this.removeListener("end", L), W._readyState = B.CLOSING, !this._readableState.endEmitted && !W._closeFrameReceived && !W._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
      const V = this.read(this._readableState.length);
      W._receiver.write(V);
    }
    W._receiver.end(), this[w] = void 0, clearTimeout(W._closeTimer), W._receiver._writableState.finished || W._receiver._writableState.errorEmitted ? W.emitClose() : (W._receiver.on("error", Se), W._receiver.on("finish", Se));
  }
  function q(W) {
    this[w]._receiver.write(W) || this.pause();
  }
  function L() {
    const W = this[w];
    W._readyState = B.CLOSING, W._receiver.end(), this.end();
  }
  function Oe() {
    const W = this[w];
    this.removeListener("error", Oe), this.on("error", b), W && (W._readyState = B.CLOSING, this.destroy());
  }
  return Ao;
}
var Po, ku;
function uE() {
  if (ku) return Po;
  ku = 1, hl();
  const { Duplex: e } = Wt;
  function t(o) {
    o.emit("close");
  }
  function n() {
    !this.destroyed && this._writableState.finished && this.destroy();
  }
  function r(o) {
    this.removeListener("error", r), this.destroy(), this.listenerCount("error") === 0 && this.emit("error", o);
  }
  function i(o, s) {
    let a = !0;
    const c = new e({
      ...s,
      autoDestroy: !1,
      emitClose: !1,
      objectMode: !1,
      writableObjectMode: !1
    });
    return o.on("message", function(l, f) {
      const u = !f && c._readableState.objectMode ? l.toString() : l;
      c.push(u) || o.pause();
    }), o.once("error", function(l) {
      c.destroyed || (a = !1, c.destroy(l));
    }), o.once("close", function() {
      c.destroyed || c.push(null);
    }), c._destroy = function(d, l) {
      if (o.readyState === o.CLOSED) {
        l(d), process.nextTick(t, c);
        return;
      }
      let f = !1;
      o.once("error", function(p) {
        f = !0, l(p);
      }), o.once("close", function() {
        f || l(d), process.nextTick(t, c);
      }), a && o.terminate();
    }, c._final = function(d) {
      if (o.readyState === o.CONNECTING) {
        o.once("open", function() {
          c._final(d);
        });
        return;
      }
      o._socket !== null && (o._socket._writableState.finished ? (d(), c._readableState.endEmitted && c.destroy()) : (o._socket.once("finish", function() {
        d();
      }), o.close()));
    }, c._read = function() {
      o.isPaused && o.resume();
    }, c._write = function(d, l, f) {
      if (o.readyState === o.CONNECTING) {
        o.once("open", function() {
          c._write(d, l, f);
        });
        return;
      }
      o.send(d, f);
    }, c.on("end", n), c.on("error", r), c;
  }
  return Po = i, Po;
}
uE();
fl();
Si();
om();
am();
var Io, Fu;
function cm() {
  if (Fu) return Io;
  Fu = 1;
  const { tokenChars: e } = Ci();
  function t(n) {
    const r = /* @__PURE__ */ new Set();
    let i = -1, o = -1, s = 0;
    for (s; s < n.length; s++) {
      const c = n.charCodeAt(s);
      if (o === -1 && e[c] === 1)
        i === -1 && (i = s);
      else if (s !== 0 && (c === 32 || c === 9))
        o === -1 && i !== -1 && (o = s);
      else if (c === 44) {
        if (i === -1)
          throw new SyntaxError(`Unexpected character at index ${s}`);
        o === -1 && (o = s);
        const d = n.slice(i, o);
        if (r.has(d))
          throw new SyntaxError(`The "${d}" subprotocol is duplicated`);
        r.add(d), i = o = -1;
      } else
        throw new SyntaxError(`Unexpected character at index ${s}`);
    }
    if (i === -1 || o !== -1)
      throw new SyntaxError("Unexpected end of input");
    const a = n.slice(i, s);
    if (r.has(a))
      throw new SyntaxError(`The "${a}" subprotocol is duplicated`);
    return r.add(a), r;
  }
  return Io = { parse: t }, Io;
}
cm();
var dE = hl();
const Hi = /* @__PURE__ */ sm(dE);
var Do, Uu;
function fE() {
  if (Uu) return Do;
  Uu = 1;
  const e = ks, t = wi, { Duplex: n } = Wt, { createHash: r } = St, i = fl(), o = Si(), s = cm(), a = hl(), { CLOSE_TIMEOUT: c, GUID: d, kWebSocket: l } = wn(), f = /^[+/0-9A-Za-z]{22}==$/, u = 0, p = 1, g = 2;
  class y extends e {
    /**
     * Create a `WebSocketServer` instance.
     *
     * @param {Object} options Configuration options
     * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
     *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
     *     multiple times in the same tick
     * @param {Boolean} [options.autoPong=true] Specifies whether or not to
     *     automatically send a pong in response to a ping
     * @param {Number} [options.backlog=511] The maximum length of the queue of
     *     pending connections
     * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
     *     track clients
     * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
     *     wait for the closing handshake to finish after `websocket.close()` is
     *     called
     * @param {Function} [options.handleProtocols] A hook to handle protocols
     * @param {String} [options.host] The hostname where to bind the server
     * @param {Number} [options.maxPayload=104857600] The maximum allowed message
     *     size
     * @param {Boolean} [options.noServer=false] Enable no server mode
     * @param {String} [options.path] Accept only connections matching this path
     * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
     *     permessage-deflate
     * @param {Number} [options.port] The port where to bind the server
     * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
     *     server to use
     * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
     *     not to skip UTF-8 validation for text and close messages
     * @param {Function} [options.verifyClient] A hook to reject connections
     * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
     *     class to use. It must be the `WebSocket` class or class that extends it
     * @param {Function} [callback] A listener for the `listening` event
     */
    constructor(b, _) {
      if (super(), b = {
        allowSynchronousEvents: !0,
        autoPong: !0,
        maxPayload: 100 * 1024 * 1024,
        skipUTF8Validation: !1,
        perMessageDeflate: !1,
        handleProtocols: null,
        clientTracking: !0,
        closeTimeout: c,
        verifyClient: null,
        noServer: !1,
        backlog: null,
        // use default (511 as implemented in net.js)
        server: null,
        host: null,
        path: null,
        port: null,
        WebSocket: a,
        ...b
      }, b.port == null && !b.server && !b.noServer || b.port != null && (b.server || b.noServer) || b.server && b.noServer)
        throw new TypeError(
          'One and only one of the "port", "server", or "noServer" options must be specified'
        );
      if (b.port != null ? (this._server = t.createServer((v, P) => {
        const C = t.STATUS_CODES[426];
        P.writeHead(426, {
          "Content-Length": C.length,
          "Content-Type": "text/plain"
        }), P.end(C);
      }), this._server.listen(
        b.port,
        b.host,
        b.backlog,
        _
      )) : b.server && (this._server = b.server), this._server) {
        const v = this.emit.bind(this, "connection");
        this._removeListeners = m(this._server, {
          listening: this.emit.bind(this, "listening"),
          error: this.emit.bind(this, "error"),
          upgrade: (P, C, U) => {
            this.handleUpgrade(P, C, U, v);
          }
        });
      }
      b.perMessageDeflate === !0 && (b.perMessageDeflate = {}), b.clientTracking && (this.clients = /* @__PURE__ */ new Set(), this._shouldEmitClose = !1), this.options = b, this._state = u;
    }
    /**
     * Returns the bound address, the address family name, and port of the server
     * as reported by the operating system if listening on an IP socket.
     * If the server is listening on a pipe or UNIX domain socket, the name is
     * returned as a string.
     *
     * @return {(Object|String|null)} The address of the server
     * @public
     */
    address() {
      if (this.options.noServer)
        throw new Error('The server is operating in "noServer" mode');
      return this._server ? this._server.address() : null;
    }
    /**
     * Stop the server from accepting new connections and emit the `'close'` event
     * when all existing connections are closed.
     *
     * @param {Function} [cb] A one-time listener for the `'close'` event
     * @public
     */
    close(b) {
      if (this._state === g) {
        b && this.once("close", () => {
          b(new Error("The server is not running"));
        }), process.nextTick(E, this);
        return;
      }
      if (b && this.once("close", b), this._state !== p)
        if (this._state = p, this.options.noServer || this.options.server)
          this._server && (this._removeListeners(), this._removeListeners = this._server = null), this.clients ? this.clients.size ? this._shouldEmitClose = !0 : process.nextTick(E, this) : process.nextTick(E, this);
        else {
          const _ = this._server;
          this._removeListeners(), this._removeListeners = this._server = null, _.close(() => {
            E(this);
          });
        }
    }
    /**
     * See if a given request should be handled by this server instance.
     *
     * @param {http.IncomingMessage} req Request object to inspect
     * @return {Boolean} `true` if the request is valid, else `false`
     * @public
     */
    shouldHandle(b) {
      if (this.options.path) {
        const _ = b.url.indexOf("?");
        if ((_ !== -1 ? b.url.slice(0, _) : b.url) !== this.options.path) return !1;
      }
      return !0;
    }
    /**
     * Handle a HTTP Upgrade request.
     *
     * @param {http.IncomingMessage} req The request object
     * @param {Duplex} socket The network socket between the server and client
     * @param {Buffer} head The first packet of the upgraded stream
     * @param {Function} cb Callback
     * @public
     */
    handleUpgrade(b, _, v, P) {
      _.on("error", T);
      const C = b.headers["sec-websocket-key"], U = b.headers.upgrade, F = +b.headers["sec-websocket-version"];
      if (b.method !== "GET") {
        D(this, b, _, 405, "Invalid HTTP method");
        return;
      }
      if (U === void 0 || U.toLowerCase() !== "websocket") {
        D(this, b, _, 400, "Invalid Upgrade header");
        return;
      }
      if (C === void 0 || !f.test(C)) {
        D(this, b, _, 400, "Missing or invalid Sec-WebSocket-Key header");
        return;
      }
      if (F !== 13 && F !== 8) {
        D(this, b, _, 400, "Missing or invalid Sec-WebSocket-Version header", {
          "Sec-WebSocket-Version": "13, 8"
        });
        return;
      }
      if (!this.shouldHandle(b)) {
        A(_, 400);
        return;
      }
      const M = b.headers["sec-websocket-protocol"];
      let N = /* @__PURE__ */ new Set();
      if (M !== void 0)
        try {
          N = s.parse(M);
        } catch {
          D(this, b, _, 400, "Invalid Sec-WebSocket-Protocol header");
          return;
        }
      const k = b.headers["sec-websocket-extensions"], B = {};
      if (this.options.perMessageDeflate && k !== void 0) {
        const O = new o({
          ...this.options.perMessageDeflate,
          isServer: !0,
          maxPayload: this.options.maxPayload
        });
        try {
          const G = i.parse(k);
          G[o.extensionName] && (O.accept(G[o.extensionName]), B[o.extensionName] = O);
        } catch {
          D(this, b, _, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
          return;
        }
      }
      if (this.options.verifyClient) {
        const O = {
          origin: b.headers[`${F === 8 ? "sec-websocket-origin" : "origin"}`],
          secure: !!(b.socket.authorized || b.socket.encrypted),
          req: b
        };
        if (this.options.verifyClient.length === 2) {
          this.options.verifyClient(O, (G, Y, se, Ee) => {
            if (!G)
              return A(_, Y || 401, se, Ee);
            this.completeUpgrade(
              B,
              C,
              N,
              b,
              _,
              v,
              P
            );
          });
          return;
        }
        if (!this.options.verifyClient(O)) return A(_, 401);
      }
      this.completeUpgrade(B, C, N, b, _, v, P);
    }
    /**
     * Upgrade the connection to WebSocket.
     *
     * @param {Object} extensions The accepted extensions
     * @param {String} key The value of the `Sec-WebSocket-Key` header
     * @param {Set} protocols The subprotocols
     * @param {http.IncomingMessage} req The request object
     * @param {Duplex} socket The network socket between the server and client
     * @param {Buffer} head The first packet of the upgraded stream
     * @param {Function} cb Callback
     * @throws {Error} If called more than once with the same socket
     * @private
     */
    completeUpgrade(b, _, v, P, C, U, F) {
      if (!C.readable || !C.writable) return C.destroy();
      if (C[l])
        throw new Error(
          "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
        );
      if (this._state > u) return A(C, 503);
      const N = [
        "HTTP/1.1 101 Switching Protocols",
        "Upgrade: websocket",
        "Connection: Upgrade",
        `Sec-WebSocket-Accept: ${r("sha1").update(_ + d).digest("base64")}`
      ], k = new this.options.WebSocket(null, void 0, this.options);
      if (v.size) {
        const B = this.options.handleProtocols ? this.options.handleProtocols(v, P) : v.values().next().value;
        B && (N.push(`Sec-WebSocket-Protocol: ${B}`), k._protocol = B);
      }
      if (b[o.extensionName]) {
        const B = b[o.extensionName].params, O = i.format({
          [o.extensionName]: [B]
        });
        N.push(`Sec-WebSocket-Extensions: ${O}`), k._extensions = b;
      }
      this.emit("headers", N, P), C.write(N.concat(`\r
`).join(`\r
`)), C.removeListener("error", T), k.setSocket(C, U, {
        allowSynchronousEvents: this.options.allowSynchronousEvents,
        maxPayload: this.options.maxPayload,
        skipUTF8Validation: this.options.skipUTF8Validation
      }), this.clients && (this.clients.add(k), k.on("close", () => {
        this.clients.delete(k), this._shouldEmitClose && !this.clients.size && process.nextTick(E, this);
      })), F(k, P);
    }
  }
  Do = y;
  function m(w, b) {
    for (const _ of Object.keys(b)) w.on(_, b[_]);
    return function() {
      for (const v of Object.keys(b))
        w.removeListener(v, b[v]);
    };
  }
  function E(w) {
    w._state = g, w.emit("close");
  }
  function T() {
    this.destroy();
  }
  function A(w, b, _, v) {
    _ = _ || t.STATUS_CODES[b], v = {
      Connection: "close",
      "Content-Type": "text/html",
      "Content-Length": Buffer.byteLength(_),
      ...v
    }, w.once("finish", w.destroy), w.end(
      `HTTP/1.1 ${b} ${t.STATUS_CODES[b]}\r
` + Object.keys(v).map((P) => `${P}: ${v[P]}`).join(`\r
`) + `\r
\r
` + _
    );
  }
  function D(w, b, _, v, P, C) {
    if (w.listenerCount("wsClientError")) {
      const U = new Error(P);
      Error.captureStackTrace(U, D), w.emit("wsClientError", U, _, b);
    } else
      A(_, v, P, C);
  }
  return Do;
}
fE();
var xo = {}, Rr = {}, ji = {}, Mu;
function lm() {
  if (Mu) return ji;
  Mu = 1, Object.defineProperty(ji, "__esModule", {
    value: !0
  }), ji.default = i;
  var e = t(St);
  function t(o) {
    return o && o.__esModule ? o : { default: o };
  }
  const n = new Uint8Array(256);
  let r = n.length;
  function i() {
    return r > n.length - 16 && (e.default.randomFillSync(n), r = 0), n.slice(r, r += 16);
  }
  return ji;
}
var Vn = {}, Ar = {}, Pr = {}, Bu;
function hE() {
  if (Bu) return Pr;
  Bu = 1, Object.defineProperty(Pr, "__esModule", {
    value: !0
  }), Pr.default = void 0;
  var e = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;
  return Pr.default = e, Pr;
}
var $u;
function Gs() {
  if ($u) return Ar;
  $u = 1, Object.defineProperty(Ar, "__esModule", {
    value: !0
  }), Ar.default = void 0;
  var e = t(/* @__PURE__ */ hE());
  function t(i) {
    return i && i.__esModule ? i : { default: i };
  }
  function n(i) {
    return typeof i == "string" && e.default.test(i);
  }
  var r = n;
  return Ar.default = r, Ar;
}
var qu;
function zs() {
  if (qu) return Vn;
  qu = 1, Object.defineProperty(Vn, "__esModule", {
    value: !0
  }), Vn.default = void 0, Vn.unsafeStringify = r;
  var e = t(/* @__PURE__ */ Gs());
  function t(s) {
    return s && s.__esModule ? s : { default: s };
  }
  const n = [];
  for (let s = 0; s < 256; ++s)
    n.push((s + 256).toString(16).slice(1));
  function r(s, a = 0) {
    return n[s[a + 0]] + n[s[a + 1]] + n[s[a + 2]] + n[s[a + 3]] + "-" + n[s[a + 4]] + n[s[a + 5]] + "-" + n[s[a + 6]] + n[s[a + 7]] + "-" + n[s[a + 8]] + n[s[a + 9]] + "-" + n[s[a + 10]] + n[s[a + 11]] + n[s[a + 12]] + n[s[a + 13]] + n[s[a + 14]] + n[s[a + 15]];
  }
  function i(s, a = 0) {
    const c = r(s, a);
    if (!(0, e.default)(c))
      throw TypeError("Stringified UUID is invalid");
    return c;
  }
  var o = i;
  return Vn.default = o, Vn;
}
var Wu;
function pE() {
  if (Wu) return Rr;
  Wu = 1, Object.defineProperty(Rr, "__esModule", {
    value: !0
  }), Rr.default = void 0;
  var e = n(/* @__PURE__ */ lm()), t = /* @__PURE__ */ zs();
  function n(d) {
    return d && d.__esModule ? d : { default: d };
  }
  let r, i, o = 0, s = 0;
  function a(d, l, f) {
    let u = l && f || 0;
    const p = l || new Array(16);
    d = d || {};
    let g = d.node || r, y = d.clockseq !== void 0 ? d.clockseq : i;
    if (g == null || y == null) {
      const w = d.random || (d.rng || e.default)();
      g == null && (g = r = [w[0] | 1, w[1], w[2], w[3], w[4], w[5]]), y == null && (y = i = (w[6] << 8 | w[7]) & 16383);
    }
    let m = d.msecs !== void 0 ? d.msecs : Date.now(), E = d.nsecs !== void 0 ? d.nsecs : s + 1;
    const T = m - o + (E - s) / 1e4;
    if (T < 0 && d.clockseq === void 0 && (y = y + 1 & 16383), (T < 0 || m > o) && d.nsecs === void 0 && (E = 0), E >= 1e4)
      throw new Error("uuid.v1(): Can't create more than 10M uuids/sec");
    o = m, s = E, i = y, m += 122192928e5;
    const A = ((m & 268435455) * 1e4 + E) % 4294967296;
    p[u++] = A >>> 24 & 255, p[u++] = A >>> 16 & 255, p[u++] = A >>> 8 & 255, p[u++] = A & 255;
    const D = m / 4294967296 * 1e4 & 268435455;
    p[u++] = D >>> 8 & 255, p[u++] = D & 255, p[u++] = D >>> 24 & 15 | 16, p[u++] = D >>> 16 & 255, p[u++] = y >>> 8 | 128, p[u++] = y & 255;
    for (let w = 0; w < 6; ++w)
      p[u + w] = g[w];
    return l || (0, t.unsafeStringify)(p);
  }
  var c = a;
  return Rr.default = c, Rr;
}
var Ir = {}, cn = {}, Dr = {}, Hu;
function um() {
  if (Hu) return Dr;
  Hu = 1, Object.defineProperty(Dr, "__esModule", {
    value: !0
  }), Dr.default = void 0;
  var e = t(/* @__PURE__ */ Gs());
  function t(i) {
    return i && i.__esModule ? i : { default: i };
  }
  function n(i) {
    if (!(0, e.default)(i))
      throw TypeError("Invalid UUID");
    let o;
    const s = new Uint8Array(16);
    return s[0] = (o = parseInt(i.slice(0, 8), 16)) >>> 24, s[1] = o >>> 16 & 255, s[2] = o >>> 8 & 255, s[3] = o & 255, s[4] = (o = parseInt(i.slice(9, 13), 16)) >>> 8, s[5] = o & 255, s[6] = (o = parseInt(i.slice(14, 18), 16)) >>> 8, s[7] = o & 255, s[8] = (o = parseInt(i.slice(19, 23), 16)) >>> 8, s[9] = o & 255, s[10] = (o = parseInt(i.slice(24, 36), 16)) / 1099511627776 & 255, s[11] = o / 4294967296 & 255, s[12] = o >>> 24 & 255, s[13] = o >>> 16 & 255, s[14] = o >>> 8 & 255, s[15] = o & 255, s;
  }
  var r = n;
  return Dr.default = r, Dr;
}
var ju;
function dm() {
  if (ju) return cn;
  ju = 1, Object.defineProperty(cn, "__esModule", {
    value: !0
  }), cn.URL = cn.DNS = void 0, cn.default = s;
  var e = /* @__PURE__ */ zs(), t = n(/* @__PURE__ */ um());
  function n(a) {
    return a && a.__esModule ? a : { default: a };
  }
  function r(a) {
    a = unescape(encodeURIComponent(a));
    const c = [];
    for (let d = 0; d < a.length; ++d)
      c.push(a.charCodeAt(d));
    return c;
  }
  const i = "6ba7b810-9dad-11d1-80b4-00c04fd430c8";
  cn.DNS = i;
  const o = "6ba7b811-9dad-11d1-80b4-00c04fd430c8";
  cn.URL = o;
  function s(a, c, d) {
    function l(f, u, p, g) {
      var y;
      if (typeof f == "string" && (f = r(f)), typeof u == "string" && (u = (0, t.default)(u)), ((y = u) === null || y === void 0 ? void 0 : y.length) !== 16)
        throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
      let m = new Uint8Array(16 + f.length);
      if (m.set(u), m.set(f, u.length), m = d(m), m[6] = m[6] & 15 | c, m[8] = m[8] & 63 | 128, p) {
        g = g || 0;
        for (let E = 0; E < 16; ++E)
          p[g + E] = m[E];
        return p;
      }
      return (0, e.unsafeStringify)(m);
    }
    try {
      l.name = a;
    } catch {
    }
    return l.DNS = i, l.URL = o, l;
  }
  return cn;
}
var xr = {}, Gu;
function mE() {
  if (Gu) return xr;
  Gu = 1, Object.defineProperty(xr, "__esModule", {
    value: !0
  }), xr.default = void 0;
  var e = t(St);
  function t(i) {
    return i && i.__esModule ? i : { default: i };
  }
  function n(i) {
    return Array.isArray(i) ? i = Buffer.from(i) : typeof i == "string" && (i = Buffer.from(i, "utf8")), e.default.createHash("md5").update(i).digest();
  }
  var r = n;
  return xr.default = r, xr;
}
var zu;
function gE() {
  if (zu) return Ir;
  zu = 1, Object.defineProperty(Ir, "__esModule", {
    value: !0
  }), Ir.default = void 0;
  var e = n(/* @__PURE__ */ dm()), t = n(/* @__PURE__ */ mE());
  function n(o) {
    return o && o.__esModule ? o : { default: o };
  }
  var i = (0, e.default)("v3", 48, t.default);
  return Ir.default = i, Ir;
}
var Nr = {}, Or = {}, Vu;
function yE() {
  if (Vu) return Or;
  Vu = 1, Object.defineProperty(Or, "__esModule", {
    value: !0
  }), Or.default = void 0;
  var e = t(St);
  function t(r) {
    return r && r.__esModule ? r : { default: r };
  }
  var n = {
    randomUUID: e.default.randomUUID
  };
  return Or.default = n, Or;
}
var Ku;
function vE() {
  if (Ku) return Nr;
  Ku = 1, Object.defineProperty(Nr, "__esModule", {
    value: !0
  }), Nr.default = void 0;
  var e = r(/* @__PURE__ */ yE()), t = r(/* @__PURE__ */ lm()), n = /* @__PURE__ */ zs();
  function r(s) {
    return s && s.__esModule ? s : { default: s };
  }
  function i(s, a, c) {
    if (e.default.randomUUID && !a && !s)
      return e.default.randomUUID();
    s = s || {};
    const d = s.random || (s.rng || t.default)();
    if (d[6] = d[6] & 15 | 64, d[8] = d[8] & 63 | 128, a) {
      c = c || 0;
      for (let l = 0; l < 16; ++l)
        a[c + l] = d[l];
      return a;
    }
    return (0, n.unsafeStringify)(d);
  }
  var o = i;
  return Nr.default = o, Nr;
}
var Lr = {}, kr = {}, Yu;
function wE() {
  if (Yu) return kr;
  Yu = 1, Object.defineProperty(kr, "__esModule", {
    value: !0
  }), kr.default = void 0;
  var e = t(St);
  function t(i) {
    return i && i.__esModule ? i : { default: i };
  }
  function n(i) {
    return Array.isArray(i) ? i = Buffer.from(i) : typeof i == "string" && (i = Buffer.from(i, "utf8")), e.default.createHash("sha1").update(i).digest();
  }
  var r = n;
  return kr.default = r, kr;
}
var Xu;
function EE() {
  if (Xu) return Lr;
  Xu = 1, Object.defineProperty(Lr, "__esModule", {
    value: !0
  }), Lr.default = void 0;
  var e = n(/* @__PURE__ */ dm()), t = n(/* @__PURE__ */ wE());
  function n(o) {
    return o && o.__esModule ? o : { default: o };
  }
  var i = (0, e.default)("v5", 80, t.default);
  return Lr.default = i, Lr;
}
var Fr = {}, Ju;
function _E() {
  if (Ju) return Fr;
  Ju = 1, Object.defineProperty(Fr, "__esModule", {
    value: !0
  }), Fr.default = void 0;
  var e = "00000000-0000-0000-0000-000000000000";
  return Fr.default = e, Fr;
}
var Ur = {}, Qu;
function bE() {
  if (Qu) return Ur;
  Qu = 1, Object.defineProperty(Ur, "__esModule", {
    value: !0
  }), Ur.default = void 0;
  var e = t(/* @__PURE__ */ Gs());
  function t(i) {
    return i && i.__esModule ? i : { default: i };
  }
  function n(i) {
    if (!(0, e.default)(i))
      throw TypeError("Invalid UUID");
    return parseInt(i.slice(14, 15), 16);
  }
  var r = n;
  return Ur.default = r, Ur;
}
var Zu;
function SE() {
  return Zu || (Zu = 1, (function(e) {
    Object.defineProperty(e, "__esModule", {
      value: !0
    }), Object.defineProperty(e, "NIL", {
      enumerable: !0,
      get: function() {
        return o.default;
      }
    }), Object.defineProperty(e, "parse", {
      enumerable: !0,
      get: function() {
        return d.default;
      }
    }), Object.defineProperty(e, "stringify", {
      enumerable: !0,
      get: function() {
        return c.default;
      }
    }), Object.defineProperty(e, "v1", {
      enumerable: !0,
      get: function() {
        return t.default;
      }
    }), Object.defineProperty(e, "v3", {
      enumerable: !0,
      get: function() {
        return n.default;
      }
    }), Object.defineProperty(e, "v4", {
      enumerable: !0,
      get: function() {
        return r.default;
      }
    }), Object.defineProperty(e, "v5", {
      enumerable: !0,
      get: function() {
        return i.default;
      }
    }), Object.defineProperty(e, "validate", {
      enumerable: !0,
      get: function() {
        return a.default;
      }
    }), Object.defineProperty(e, "version", {
      enumerable: !0,
      get: function() {
        return s.default;
      }
    });
    var t = l(/* @__PURE__ */ pE()), n = l(/* @__PURE__ */ gE()), r = l(/* @__PURE__ */ vE()), i = l(/* @__PURE__ */ EE()), o = l(/* @__PURE__ */ _E()), s = l(/* @__PURE__ */ bE()), a = l(/* @__PURE__ */ Gs()), c = l(/* @__PURE__ */ zs()), d = l(/* @__PURE__ */ um());
    function l(f) {
      return f && f.__esModule ? f : { default: f };
    }
  })(xo)), xo;
}
var CE = /* @__PURE__ */ SE();
const rn = /* @__PURE__ */ sm(CE);
rn.v1;
rn.v3;
const An = rn.v4;
rn.v5;
rn.NIL;
rn.version;
rn.validate;
rn.stringify;
rn.parse;
function TE(e) {
  return e === "wss:" ? "https:" : "http:";
}
function RE(e, t = "http://127.0.0.1:9090") {
  try {
    const n = new URL(e);
    return n.protocol = TE(n.protocol), n.pathname = "", n.search = "", n.hash = "", n.toString().replace(/\/$/, "");
  } catch {
    return t;
  }
}
function AE(e, t) {
  try {
    return new URL(e).toString();
  } catch {
    const n = RE(t);
    return new URL(e, n).toString();
  }
}
const He = {
  // 系统级
  SYS_HANDSHAKE: "sys.handshake",
  SYS_HANDSHAKE_ACK: "sys.handshake_ack",
  SYS_PING: "sys.ping",
  SYS_PONG: "sys.pong",
  SYS_ERROR: "sys.error",
  // 输入
  INPUT_MESSAGE: "input.message",
  INPUT_TOUCH: "input.touch",
  INPUT_SHORTCUT: "input.shortcut",
  // 表演
  PERFORM_SHOW: "perform.show",
  PERFORM_INTERRUPT: "perform.interrupt",
  // 资源
  RESOURCE_PREPARE: "resource.prepare",
  RESOURCE_COMMIT: "resource.commit",
  RESOURCE_GET: "resource.get",
  RESOURCE_RELEASE: "resource.release",
  RESOURCE_PROGRESS: "resource.progress",
  // 状态
  STATE_READY: "state.ready",
  STATE_PLAYING: "state.playing",
  STATE_CONFIG: "state.config",
  STATE_MODEL: "state.model",
  // 模型信息更新
  // 桌面感知
  DESKTOP_WINDOW_LIST: "desktop.window.list",
  DESKTOP_WINDOW_ACTIVE: "desktop.window.active",
  DESKTOP_CAPTURE_SCREENSHOT: "desktop.capture.screenshot",
  // 桌面工具调用
  DESKTOP_TOOL_CALL: "desktop.tool.call",
  // STT（语音转文字）
  STT_TRANSCRIBE: "stt.transcribe",
  STT_RESULT: "stt.result"
}, ed = {
  AUTH_FAILED: 4001,
  VERSION_MISMATCH: 4002
};
function PE(e) {
  if (!e || typeof e != "object")
    return { type: typeof e };
  const t = {
    type: e.type
  }, n = (r) => r.length <= 200 ? r : r.slice(0, 200) + "...";
  for (const r of ["content", "text", "url", "inline"])
    typeof e[r] == "string" && e[r] && (t[r] = n(e[r]));
  for (const r of ["rid", "ttsMode", "position", "group", "motionType", "resetPolicy"])
    typeof e[r] == "string" && e[r] && (t[r] = e[r]);
  for (const r of ["duration", "volume", "speed", "index", "priority", "fade", "holdMs"])
    typeof e[r] == "number" && (t[r] = e[r]);
  return (typeof e.id == "string" && e.id || typeof e.id == "number") && (t.id = e.id), Array.isArray(e.combo) && (t.combo = e.combo.map((r) => ({
    id: r == null ? void 0 : r.id,
    weight: r == null ? void 0 : r.weight
  }))), Array.isArray(e.semantic) && (t.semantic = e.semantic.map((r) => ({
    tag: r == null ? void 0 : r.tag,
    weight: r == null ? void 0 : r.weight
  }))), t;
}
function IE(e) {
  return !e || typeof e != "object" ? { payload: e } : {
    interrupt: e.interrupt,
    interruptible: e.interruptible ?? !0,
    sequenceLength: Array.isArray(e.sequence) ? e.sequence.length : 0,
    sequencePreview: Array.isArray(e.sequence) ? e.sequence.map((t) => PE(t)) : []
  };
}
function Pn(e, t) {
  if (t === He.PERFORM_SHOW)
    return IE(e);
  if (!e || typeof e != "object") return e;
  const n = ["token", "password", "secret", "apiKey", "accessKey"], r = 200, i = 3, o = 4, s = (a, c, d) => {
    if (!a || typeof a != "object")
      return typeof a == "string" && a.length > r ? a.slice(0, r) + "..." : a;
    if (c.has(a))
      return "[Circular]";
    if (d >= o)
      return Array.isArray(a) ? `[Array:${a.length}]` : "[Object]";
    if (c.add(a), Array.isArray(a)) {
      const f = a.slice(0, i).map((p) => s(p, c, d + 1)), u = {
        __type: "array",
        length: a.length,
        preview: f
      };
      return c.delete(a), u;
    }
    const l = {};
    for (const [f, u] of Object.entries(a))
      n.some((p) => f.toLowerCase().includes(p)) ? l[f] = "***" : l[f] = s(u, c, d + 1);
    return c.delete(a), l;
  };
  return s(e, /* @__PURE__ */ new WeakSet(), 0);
}
const DE = 256 * 1024;
function xE(e) {
  return !Number.isFinite(e) || (e ?? 0) <= 0 ? null : Math.max(1024, Math.floor(e));
}
function NE(e, t) {
  return `data:${t};base64,${e.toString("base64")}`;
}
function OE(e) {
  if (!e)
    return null;
  try {
    if (e instanceof ArrayBuffer)
      return Buffer.from(e);
    if (ArrayBuffer.isView(e))
      return Buffer.from(e.buffer, e.byteOffset, e.byteLength);
    if (Array.isArray(e))
      return Buffer.from(e);
    if (typeof e == "object") {
      const t = Object.entries(e).filter(([n]) => /^\d+$/.test(n)).sort((n, r) => Number(n[0]) - Number(r[0]));
      if (t.length > 0)
        return Buffer.from(t.map(([, n]) => Number(n) & 255));
    }
  } catch {
    return null;
  }
  return null;
}
function fm(e) {
  const t = e.bytes;
  if (!t)
    return null;
  const n = OE(t);
  return n ? {
    mime: e.mime || "application/octet-stream",
    buffer: n
  } : null;
}
function pl(e) {
  if (typeof e != "string" || !e.startsWith("data:"))
    return null;
  const t = e.match(/^data:([^;,]+)?(?:;[^,]*)?;base64,(.+)$/);
  if (!t)
    return null;
  try {
    return {
      mime: t[1] || "application/octet-stream",
      buffer: Buffer.from(t[2], "base64")
    };
  } catch {
    return null;
  }
}
async function LE(e, t = {}) {
  const n = xE(t.maxInlineBytes) ?? DE, r = [];
  for (const i of e) {
    const o = i.inline ? pl(i.inline) : fm(i);
    if (!o) {
      r.push(i);
      continue;
    }
    if (o.buffer.length <= n) {
      r.push({
        ...i,
        inline: i.inline || NE(o.buffer, o.mime),
        bytes: void 0,
        mime: void 0
      });
      continue;
    }
    if (!t.uploadInlineResource)
      throw new Error(Q("error.attachmentTooLarge", { limit: n }));
    const s = await t.uploadInlineResource(
      o.buffer,
      o.mime
    );
    if (!s)
      throw new Error(Q("error.resourceUploadFailed"));
    r.push({
      ...i,
      url: s,
      inline: void 0,
      rid: void 0,
      bytes: void 0,
      mime: void 0
    });
  }
  return r;
}
const ui = {
  defaultTarget: "active",
  quality: 80,
  maxWidth: 1920
};
function kE(e) {
  const t = typeof e == "number" ? e : Number(e);
  return Number.isFinite(t) ? Math.max(30, Math.min(100, Math.round(t))) : ui.quality;
}
function FE(e) {
  const t = typeof e == "number" ? e : Number(e);
  return Number.isFinite(t) ? Math.max(640, Math.min(3840, Math.round(t))) : ui.maxWidth;
}
function hm(e) {
  const t = e && typeof e == "object" ? e : {};
  return {
    defaultTarget: t.defaultTarget === "desktop" ? "desktop" : "active",
    quality: kE(t.quality),
    maxWidth: FE(t.maxWidth)
  };
}
const ar = {
  defaultTarget: Pt.screenshotDefaultTarget,
  quality: Pt.screenshotQuality,
  maxWidth: Pt.screenshotMaxWidth
};
function Vs() {
  return hm({
    defaultTarget: gt(ar.defaultTarget) ?? ui.defaultTarget,
    quality: gt(ar.quality) ?? ui.quality,
    maxWidth: gt(ar.maxWidth) ?? ui.maxWidth
  });
}
function UE(e) {
  const t = hm({
    ...Vs(),
    ...e
  });
  return yt(ar.defaultTarget, t.defaultTarget), yt(ar.quality, String(t.quality)), yt(ar.maxWidth, String(t.maxWidth)), t;
}
const kn = et("desktop.capture");
async function ml() {
  return await Tp();
}
function cr(e) {
  return String(e || "").trim().toLowerCase();
}
function Cs(e) {
  var o, s;
  if (!e) return !1;
  const t = cr((o = e == null ? void 0 : e.owner) == null ? void 0 : o.path), n = cr((s = e == null ? void 0 : e.owner) == null ? void 0 : s.name), r = String((e == null ? void 0 : e.title) || "").trim(), i = cr(process.execPath);
  if (t && i && t === i || n === "electron" || n === "astrbot live2d desktop")
    return !0;
  if (!r) return !1;
  for (const a of Ve.getAllWindows()) {
    if (a.isDestroyed()) continue;
    const c = String(a.getTitle() || "").trim();
    if (c && (r === c || r.includes(c)))
      return !0;
  }
  return !!(r.includes("AstrBot Live2D") || r.includes("DevTools"));
}
const ME = [
  "astrbot",
  "live2d",
  "overlay",
  "screenshot",
  "snipping tool",
  "snip & sketch",
  "screenclippinghost",
  "clipping",
  "截图",
  "截屏"
];
function BE(e) {
  var n, r;
  const t = [
    cr((n = e == null ? void 0 : e.owner) == null ? void 0 : n.name),
    cr((r = e == null ? void 0 : e.owner) == null ? void 0 : r.path),
    cr(e == null ? void 0 : e.title)
  ].filter(Boolean);
  return t.length ? ME.some((i) => t.some((o) => o.includes(i))) : !1;
}
function $E(e) {
  if (e != null && e.bounds) {
    const t = {
      x: Math.round(e.bounds.x + e.bounds.width / 2),
      y: Math.round(e.bounds.y + e.bounds.height / 2)
    };
    return ur.getDisplayNearestPoint(t);
  }
  return ur.getPrimaryDisplay();
}
function qE(e, t) {
  const n = String(t.id);
  return e.find((r) => r.display_id === n) || e.find((r) => !r.display_id || r.display_id === "0") || e[0];
}
function WE(e, t, n, r) {
  const i = String((r == null ? void 0 : r.id) || ""), o = String((r == null ? void 0 : r.title) || "").trim();
  return (t === "window" && n ? e.find((s) => s.id === n || s.id.includes(n)) : void 0) || (t === "active" && i ? e.find((s) => s.id === i || s.id.includes(i)) : void 0) || (t === "active" && o ? e.find((s) => s.name === o || s.name.includes(o)) : void 0) || e[0];
}
function pm(e) {
  var t;
  return {
    id: String(e.id ?? ""),
    title: e.title ?? "",
    processName: ((t = e.owner) == null ? void 0 : t.name) ?? "",
    isActive: !0
  };
}
async function HE() {
  var r, i;
  const e = kn.timer("window_list"), t = await ml();
  if (!t || Cs(t))
    return e.done({
      count: 0,
      ignoredOwnWindow: !!(t && Cs(t))
    }), { windows: [] };
  const n = { windows: [pm(t)] };
  return e.done({
    count: n.windows.length,
    title: (r = n.windows[0]) == null ? void 0 : r.title,
    processName: (i = n.windows[0]) == null ? void 0 : i.processName
  }), n;
}
async function mm() {
  const e = kn.timer("active_window"), t = await ml();
  if (!t || Cs(t))
    return e.done({
      hasWindow: !1,
      ignoredOwnWindow: !!(t && Cs(t))
    }), { window: null };
  const n = pm(t);
  return e.done({
    hasWindow: !0,
    title: n.title,
    processName: n.processName
  }), { window: n };
}
async function gm(e, t, n = {}) {
  var D, w, b;
  const r = kn.timer("screenshot", {
    requestedTarget: e.target,
    requestedWindowId: e.windowId,
    requestedQuality: e.quality,
    requestedMaxWidth: e.maxWidth,
    hasUploadFn: !!t,
    maxInlineBytes: n.maxInlineBytes
  }), i = Vs(), o = e.target || i.defaultTarget, s = await ml(), a = Math.min(e.maxWidth || i.maxWidth, 3840), c = { width: a, height: Math.round(a * 0.5625) }, d = Math.max(64 * 1024, n.maxInlineBytes ?? 512 * 1024), l = e.quality || i.quality, f = async () => {
    const _ = $E(s);
    kn.debug("desktop_source.select.start", {
      displayId: _.id,
      displayBounds: _.bounds,
      displaySize: _.size
    });
    const v = await Zl.getSources({
      types: ["screen"],
      thumbnailSize: _.size
    }), P = qE(v, _);
    if (!P)
      throw new Error(Q("error.desktopSourceUnavailable"));
    return kn.debug("desktop_source.select.success", {
      displayId: _.id,
      sourceId: P.id,
      sourceName: P.name,
      sourceCount: v.length
    }), P;
  };
  let u, p = null;
  if (o === "desktop")
    u = await f();
  else if (o === "active" && BE(s))
    p = "active_window_bypassed", u = await f();
  else {
    const v = await Zl.getSources({
      types: ["window"],
      thumbnailSize: c
    });
    u = WE(v, o, e.windowId, s), kn.debug("window_source.select", {
      target: o,
      requestedWindowId: e.windowId,
      activeWindowId: s == null ? void 0 : s.id,
      activeWindowTitle: s == null ? void 0 : s.title,
      sourceId: u == null ? void 0 : u.id,
      sourceName: u == null ? void 0 : u.name,
      sourceCount: v.length
    });
    const P = (w = (D = u == null ? void 0 : u.thumbnail) == null ? void 0 : D.getSize) == null ? void 0 : w.call(D);
    (!P || P.width <= 16 || P.height <= 16) && (p = "invalid_window_source", u = await f());
  }
  let g = u.thumbnail.getSize(), y = u.thumbnail.toJPEG(l);
  if ((g.width <= 16 || g.height <= 16 || y.length < 2048) && o !== "desktop" && (p = "invalid_capture", u = await f(), g = u.thumbnail.getSize(), y = u.thumbnail.toJPEG(l)), g.width <= 16 || g.height <= 16)
    throw r.fail(new Error("截图源不可捕获，请稍后重试"), {
      target: o,
      sourceId: u.id,
      sourceName: u.name,
      width: g.width,
      height: g.height,
      bytes: y.length,
      fallbackReason: p
    }), new Error(Q("error.screenshotSourceUnavailable"));
  let E, T = "inline";
  if (!t || y.length <= d)
    E = `data:image/jpeg;base64,${y.toString("base64")}`;
  else {
    const _ = await t(y, "image/jpeg");
    T = _ ? "upload" : "upload_fallback", E = _ || `data:image/jpeg;base64,${y.toString("base64")}`;
  }
  const A = {
    image: E,
    width: g.width,
    height: g.height,
    window: {
      id: u.id,
      title: u.name,
      processName: (b = s == null ? void 0 : s.owner) == null ? void 0 : b.name
    }
  };
  return r.done({
    target: o,
    sourceId: u.id,
    sourceName: u.name,
    width: g.width,
    height: g.height,
    bytes: y.length,
    inlineThreshold: d,
    imageMode: T,
    fallbackReason: p
  }), A;
}
function jE() {
  return [
    {
      name: "get_active_window",
      description: "获取用户当前正在使用的活跃窗口信息（标题、进程名）。当需要了解用户正在做什么时调用。",
      parameters: []
    },
    {
      name: "capture_screenshot",
      description: "截取用户桌面或特定窗口的屏幕截图。截图将作为图片附加到上下文供你分析。当需要查看用户屏幕内容、帮助用户解决问题、或对用户正在看的内容进行评论时调用。",
      parameters: [
        {
          name: "target",
          type: "string",
          description: '截图目标。"desktop"（全屏）、"active"（当前活跃窗口，默认）',
          required: !1
        }
      ]
    }
  ];
}
const GE = {
  get_active_window: async () => await mm(),
  capture_screenshot: async (e, t) => {
    const n = Vs(), r = {
      target: e.target || n.defaultTarget,
      quality: n.quality,
      maxWidth: n.maxWidth
    };
    return await gm(r, t.uploadFn, { maxInlineBytes: t.maxInlineBytes });
  }
};
async function zE(e, t, n = {}) {
  const r = kn.timer("tool_call", {
    toolName: e,
    args: t,
    hasUploadFn: !!n.uploadFn,
    maxInlineBytes: n.maxInlineBytes
  }), i = GE[e];
  if (!i) {
    const o = new Error(Q("error.unknownTool", { name: e }));
    throw r.fail(o), o;
  }
  try {
    const o = await i(t, n);
    return r.done({ result: o }), o;
  } catch (o) {
    throw r.fail(o), o;
  }
}
const Me = et("bridge.protocol");
function Vt(e, t) {
  const n = new Error(t);
  return n.name = "BridgeClientError", n.code = e, n;
}
function VE(e) {
  return e.errorCode && e.errorMessage ? Vt(e.errorCode, e.errorMessage) : Vt(
    "WS_UNEXPECTED_CLOSE",
    `连接在握手阶段断开: ${e.reason || e.code || "unknown"}`
  );
}
class KE extends bp {
  constructor() {
    super(...arguments);
    be(this, "ws", null);
    be(this, "url", "");
    be(this, "token", "");
    be(this, "sessionId", "");
    be(this, "userId", "");
    be(this, "heartbeatTimer", null);
    be(this, "handshakeTimer", null);
    be(this, "ready", !1);
    be(this, "pendingOpen", null);
    be(this, "pendingDisconnectError", null);
    be(this, "serverConfig", {});
    be(this, "pendingRequests", /* @__PURE__ */ new Map());
  }
  /**
   * 建立单次连接并等待握手完成
   */
  async open(n) {
    if (this.ws)
      throw Vt("CLIENT_UNAVAILABLE", "连接客户端忙碌中，请稍后重试");
    const r = (n.url || "").trim(), i = (n.token || "").trim();
    if (!i)
      throw Vt("TOKEN_REQUIRED", "认证密钥不能为空，请在设置中填写后再连接");
    return this.url = r, this.token = i, this.ready = !1, this.pendingDisconnectError = null, this.resetSessionState(), Me.info("open.start", {
      url: r,
      hasToken: !!i,
      handshakeTimeoutMs: n.handshakeTimeoutMs
    }), await new Promise((o, s) => {
      try {
        this.pendingOpen = {
          resolve: () => o(this.getSession()),
          reject: s
        };
        const a = new Hi(r);
        this.ws = a, a.on("open", () => {
          var c;
          a === this.ws && (console.log("[L2D] WebSocket 已连接"), Me.info("socket.open", { url: this.url }), (c = n.onSocketOpen) == null || c.call(n), this.sendHandshake(), this.startHandshakeTimeout(n.handshakeTimeoutMs));
        }), a.on("message", (c) => {
          if (a === this.ws)
            try {
              const d = JSON.parse(c.toString());
              this.handlePacket(d);
            } catch (d) {
              console.error("[L2D] 解析消息失败:", d), Me.error("packet.parse_failed", d, { bytes: c.length });
            }
        }), a.on("close", (c, d) => {
          if (a !== this.ws) return;
          const l = this.ready, f = this.handleSocketClose(c, d.toString());
          if (this.pendingOpen) {
            this.rejectPendingOpen(VE(f));
            return;
          }
          (l || f.errorCode || f.errorMessage) && this.emit("disconnected", f);
        }), a.on("error", (c) => {
          a === this.ws && (console.error("[L2D] WebSocket 错误:", c), Me.error("socket.error", c, { url: this.url }), this.pendingOpen && this.rejectPendingOpen(
            Vt(
              "WS_CONNECT_FAILED",
              c instanceof Error ? c.message : String(c)
            )
          ));
        });
      } catch (a) {
        Me.error("open.failed", a, { url: r }), this.rejectPendingOpen(
          Vt(
            "WS_CONNECT_FAILED",
            a instanceof Error ? a.message : String(a)
          )
        );
      }
    });
  }
  /**
   * 主动关闭连接
   */
  close() {
    if (Me.info("close.requested", {
      ready: this.ready,
      hasSocket: !!this.ws,
      pendingRequests: this.pendingRequests.size,
      sessionId: this.sessionId
    }), this.stopHandshakeTimeout(), this.stopHeartbeat(), this.ws) {
      const n = this.ws;
      this.ws = null, n.readyState === Hi.CONNECTING ? n.terminate() : n.close();
    }
    this.pendingOpen && this.rejectPendingOpen(Vt("CLIENT_UNAVAILABLE", "连接已关闭")), this.clearPendingRequests(new Error("连接已断开")), this.ready = !1, this.pendingDisconnectError = null, this.resetSessionState();
  }
  handleSocketClose(n, r) {
    var s, a;
    console.log(`[L2D] WebSocket 已断开: ${n} - ${r}`), this.stopHandshakeTimeout(), this.stopHeartbeat();
    const i = this.ready, o = {
      code: n,
      reason: r,
      errorCode: ((s = this.pendingDisconnectError) == null ? void 0 : s.code) || null,
      errorMessage: ((a = this.pendingDisconnectError) == null ? void 0 : a.message) || null
    };
    return Me.warn("socket.close", {
      code: n,
      reason: r,
      wasReady: i,
      pendingOpen: !!this.pendingOpen,
      errorCode: o.errorCode,
      errorMessage: o.errorMessage,
      sessionId: this.sessionId,
      pendingRequests: this.pendingRequests.size
    }), this.pendingDisconnectError = null, this.clearPendingRequests(new Error("连接已断开")), this.ready = !1, this.ws = null, this.resetSessionState(), o;
  }
  resetSessionState() {
    this.sessionId = "", this.userId = "", this.serverConfig = {};
  }
  clearPendingRequests(n) {
    this.pendingRequests.size > 0 && Me.warn("pending_requests.clear", {
      count: this.pendingRequests.size,
      reason: n.message
    });
    for (const [, r] of this.pendingRequests)
      clearTimeout(r.timer), r.reject(n);
    this.pendingRequests.clear();
  }
  startHandshakeTimeout(n) {
    this.stopHandshakeTimeout(), Me.debug("handshake.timeout_timer.start", { timeoutMs: n }), this.handshakeTimer = setTimeout(() => {
      Me.warn("handshake.timeout", { timeoutMs: n, url: this.url }), this.rejectPendingOpen(
        Vt(
          "HANDSHAKE_TIMEOUT",
          "连接已建立但握手未完成，请检查服务端状态与认证配置"
        )
      ), this.ws && this.ws.close(1008, "握手超时");
    }, n);
  }
  stopHandshakeTimeout() {
    this.handshakeTimer && (clearTimeout(this.handshakeTimer), this.handshakeTimer = null, Me.debug("handshake.timeout_timer.stop"));
  }
  rejectPendingOpen(n) {
    if (!this.pendingOpen)
      return;
    const r = this.pendingOpen;
    this.pendingOpen = null, this.stopHandshakeTimeout(), r.reject(n);
  }
  resolvePendingOpen() {
    if (!this.pendingOpen)
      return;
    const n = this.pendingOpen;
    this.pendingOpen = null, this.stopHandshakeTimeout(), n.resolve();
  }
  markProtocolDisconnect(n, r) {
    Me.warn("protocol.disconnect", { code: n, message: r }), this.pendingDisconnectError = { code: n, message: r }, this.ws && this.ws.close(1008, r);
  }
  rejectOpenWithProtocolError(n, r) {
    Me.warn("open.protocol_error", { code: n, message: r }), this.rejectPendingOpen(Vt(n, r)), this.markProtocolDisconnect(n, r);
  }
  /**
   * 发送握手请求
   */
  sendHandshake() {
    var i;
    const n = Op(), r = {
      version: tu,
      clientId: n,
      token: this.token,
      tools: jE()
    };
    Me.info("handshake.send", {
      userId: n,
      protocolVersion: tu,
      toolCount: ((i = r.tools) == null ? void 0 : i.length) ?? 0,
      hasToken: !!this.token
    }), this.send({
      op: He.SYS_HANDSHAKE,
      id: An(),
      ts: Date.now(),
      payload: r
    });
  }
  /**
   * 处理接收到的数据包
   */
  handlePacket(n) {
    if (n.op !== He.SYS_PONG) {
      const i = Pn(n.payload, n.op);
      Me.debug("packet.in", {
        op: n.op,
        id: n.id,
        hasError: !!n.error,
        payload: i,
        error: n.error
      }), console.log("[L2D] 收到数据包:", n.op, JSON.stringify(i, null, 2));
    }
    const r = this.pendingRequests.get(n.id);
    if (r) {
      this.pendingRequests.delete(n.id), clearTimeout(r.timer), n.error ? (Me.warn("request.failed", {
        id: n.id,
        op: n.op,
        error: n.error
      }), r.reject(new Error(n.error.message))) : (Me.debug("request.success", { id: n.id, op: n.op }), r.resolve(n.payload));
      return;
    }
    switch (n.op) {
      case He.SYS_HANDSHAKE_ACK:
        this.handleHandshakeAck(n.payload);
        break;
      case He.SYS_PONG:
        break;
      case He.PERFORM_SHOW:
        this.emit("perform:show", n.payload);
        break;
      case He.PERFORM_INTERRUPT:
        this.emit("perform:interrupt");
        break;
      case He.STT_RESULT:
        this.emit("stt:result", n.payload);
        break;
      case He.SYS_ERROR:
        this.handleSystemErrorPacket(n);
        break;
      case He.DESKTOP_WINDOW_LIST:
        this.handleDesktopWindowList(n);
        break;
      case He.DESKTOP_WINDOW_ACTIVE:
        this.handleDesktopWindowActive(n);
        break;
      case He.DESKTOP_CAPTURE_SCREENSHOT:
        this.handleDesktopCaptureScreenshot(n);
        break;
      case He.DESKTOP_TOOL_CALL:
        this.handleDesktopToolCall(n);
        break;
      case He.STATE_READY:
        break;
      default:
        console.warn("[L2D] 未知操作码:", n.op);
    }
  }
  handleSystemErrorPacket(n) {
    var o, s;
    const r = (o = n.error) == null ? void 0 : o.code, i = ((s = n.error) == null ? void 0 : s.message) || "服务端返回协议错误";
    if (r === ed.AUTH_FAILED) {
      this.pendingOpen ? this.rejectOpenWithProtocolError("AUTH_FAILED", i) : this.markProtocolDisconnect("AUTH_FAILED", i);
      return;
    }
    if (r === ed.VERSION_MISMATCH) {
      this.pendingOpen ? this.rejectOpenWithProtocolError("VERSION_MISMATCH", i) : this.markProtocolDisconnect("VERSION_MISMATCH", i);
      return;
    }
    console.error("[L2D] 收到系统错误:", n.error), Me.error("system_error.received", void 0, {
      id: n.id,
      error: n.error
    });
  }
  /**
   * 处理握手确认
   */
  handleHandshakeAck(n) {
    var i, o, s, a, c, d;
    const r = n.session;
    this.sessionId = (r == null ? void 0 : r.sessionId) || n.sessionId || "", this.userId = (r == null ? void 0 : r.userId) || n.userId || "", console.log("[L2D] 握手成功:", {
      sessionId: this.sessionId,
      userId: this.userId,
      capabilities: n.capabilities
    }), Me.info("handshake.success", {
      sessionId: this.sessionId,
      userId: this.userId,
      capabilities: n.capabilities,
      resourceBaseUrl: (i = n.config) == null ? void 0 : i.resourceBaseUrl,
      resourcePath: (o = n.config) == null ? void 0 : o.resourcePath,
      maxInlineBytes: (s = n.config) == null ? void 0 : s.maxInlineBytes
    }), this.serverConfig = {
      resourceBaseUrl: (a = n.config) == null ? void 0 : a.resourceBaseUrl,
      resourcePath: (c = n.config) == null ? void 0 : c.resourcePath,
      maxInlineBytes: (d = n.config) == null ? void 0 : d.maxInlineBytes
    }, this.ready = !0, this.startHeartbeat(), this.resolvePendingOpen();
  }
  /**
   * 启动心跳
   */
  startHeartbeat() {
    this.stopHeartbeat(), Me.debug("heartbeat.start", { intervalMs: 3e4 }), this.heartbeatTimer = setInterval(() => {
      this.send({
        op: He.SYS_PING,
        id: An(),
        ts: Date.now()
      });
    }, 3e4);
  }
  /**
   * 停止心跳
   */
  stopHeartbeat() {
    this.heartbeatTimer && (clearInterval(this.heartbeatTimer), this.heartbeatTimer = null, Me.debug("heartbeat.stop"));
  }
  /**
   * 发送消息
   */
  async sendMessage(n) {
    const r = Me.timer("send_message", {
      contentCount: Array.isArray(n.content) ? n.content.length : 0,
      sessionId: this.sessionId
    });
    try {
      const i = await this.prepareMessageContent(n.content);
      return this.send({
        op: He.INPUT_MESSAGE,
        id: An(),
        ts: Date.now(),
        payload: {
          ...n,
          content: i
        }
      }), r.done({
        preparedContentCount: i.length
      }), i;
    } catch (i) {
      throw r.fail(i), i;
    }
  }
  /**
   * 发送触摸事件
   */
  sendTouch(n, r, i) {
    Me.debug("send_touch", { x: n, y: r, action: i, sessionId: this.sessionId }), this.send({
      op: He.INPUT_TOUCH,
      id: An(),
      ts: Date.now(),
      payload: { x: n, y: r, action: i }
    });
  }
  /**
   * 发送状态
   */
  sendState(n, r) {
    Me.debug("send_state", {
      op: n,
      sessionId: this.sessionId,
      payload: Pn(r)
    }), this.send({
      op: n,
      id: An(),
      ts: Date.now(),
      payload: r
    });
  }
  /**
   * 发送 STT 转录请求
   */
  sendSTTTranscribe(n) {
    Me.debug("send_stt_transcribe", {
      sessionId: this.sessionId,
      payload: Pn(n)
    }), this.send({
      op: He.STT_TRANSCRIBE,
      id: An(),
      ts: Date.now(),
      payload: n
    });
  }
  /**
   * 发送数据包
   */
  send(n) {
    var r;
    if (!this.ws || this.ws.readyState !== Hi.OPEN) {
      console.warn("[L2D] WebSocket 未连接，无法发送消息"), Me.warn("packet.out.skipped", {
        op: n.op,
        id: n.id,
        readyState: (r = this.ws) == null ? void 0 : r.readyState
      });
      return;
    }
    try {
      n.op !== He.SYS_PING && Me.debug("packet.out", {
        op: n.op,
        id: n.id,
        hasError: !!n.error,
        payload: Pn(n.payload),
        error: n.error
      }), this.ws.send(JSON.stringify(n));
    } catch (i) {
      console.error("[L2D] 发送消息失败:", i), Me.error("packet.out.failed", i, { op: n.op, id: n.id });
    }
  }
  /**
   * 获取连接状态
   */
  isReady() {
    var n;
    return this.ready && ((n = this.ws) == null ? void 0 : n.readyState) === Hi.OPEN && !!this.sessionId;
  }
  /**
   * 获取会话信息
   */
  getSession() {
    return {
      sessionId: this.sessionId,
      userId: this.userId,
      config: { ...this.serverConfig }
    };
  }
  /**
   * 处理窗口列表请求
   */
  async handleDesktopWindowList(n) {
    const r = Me.timer("desktop_window_list", { requestId: n.id });
    try {
      const i = await HE();
      r.done({ windowCount: i.windows.length }), this.send({
        op: He.DESKTOP_WINDOW_LIST,
        id: n.id,
        ts: Date.now(),
        payload: i
      });
    } catch (i) {
      console.error("[L2D] 获取窗口列表失败:", i), r.fail(i), this.send({
        op: He.SYS_ERROR,
        id: n.id,
        ts: Date.now(),
        error: { code: 5e3, message: `获取窗口列表失败: ${i}` }
      });
    }
  }
  /**
   * 处理活跃窗口请求
   */
  async handleDesktopWindowActive(n) {
    var i;
    const r = Me.timer("desktop_window_active", { requestId: n.id });
    try {
      const o = await mm();
      r.done({ hasWindow: !!o.window, processName: (i = o.window) == null ? void 0 : i.processName }), this.send({
        op: He.DESKTOP_WINDOW_ACTIVE,
        id: n.id,
        ts: Date.now(),
        payload: o
      });
    } catch (o) {
      console.error("[L2D] 获取活跃窗口失败:", o), r.fail(o), this.send({
        op: He.SYS_ERROR,
        id: n.id,
        ts: Date.now(),
        error: { code: 5e3, message: `获取活跃窗口失败: ${o}` }
      });
    }
  }
  /**
   * 处理截图请求
   */
  async handleDesktopCaptureScreenshot(n) {
    var i;
    const r = Me.timer("desktop_capture_screenshot", {
      requestId: n.id,
      payload: Pn(n.payload)
    });
    try {
      const o = n.payload || {}, s = this.serverConfig.resourceBaseUrl ? (c, d) => this.uploadResource(c, d) : void 0, a = await gm(o, s, {
        maxInlineBytes: this.serverConfig.maxInlineBytes
      });
      r.done({
        width: a.width,
        height: a.height,
        sourceTitle: (i = a.window) == null ? void 0 : i.title,
        imageMode: a.image.startsWith("data:") ? "inline" : "url"
      }), this.send({
        op: He.DESKTOP_CAPTURE_SCREENSHOT,
        id: n.id,
        ts: Date.now(),
        payload: a
      });
    } catch (o) {
      console.error("[L2D] 截图失败:", o), r.fail(o), this.send({
        op: He.SYS_ERROR,
        id: n.id,
        ts: Date.now(),
        error: { code: 5e3, message: `截图失败: ${o}` }
      });
    }
  }
  /**
   * 处理通用桌面工具调用
   */
  async handleDesktopToolCall(n) {
    const { tool: r, args: i } = n.payload || {}, o = Me.timer("desktop_tool_call", {
      requestId: n.id,
      tool: r,
      args: Pn(i)
    });
    try {
      const s = this.serverConfig.resourceBaseUrl ? (c, d) => this.uploadResource(c, d) : void 0, a = await zE(r, i || {}, {
        uploadFn: s,
        maxInlineBytes: this.serverConfig.maxInlineBytes
      });
      o.done({
        result: Pn(a)
      }), this.send({
        op: He.DESKTOP_TOOL_CALL,
        id: n.id,
        ts: Date.now(),
        payload: { tool: r, result: a }
      });
    } catch (s) {
      console.error(`[L2D] 工具 ${r} 调用失败:`, s), o.fail(s), this.send({
        op: He.DESKTOP_TOOL_CALL,
        id: n.id,
        ts: Date.now(),
        payload: { tool: r, error: (s == null ? void 0 : s.message) || String(s) }
      });
    }
  }
  /**
   * 发送数据包并等待同 ID 响应
   */
  sendAndWait(n, r = 15e3) {
    return new Promise((i, o) => {
      const s = Me.timer("request_wait", {
        id: n.id,
        op: n.op,
        timeoutMs: r
      }), a = setTimeout(() => {
        this.pendingRequests.delete(n.id), s.fail(new Error("请求超时")), o(new Error("请求超时"));
      }, r);
      this.pendingRequests.set(n.id, {
        resolve: (c) => {
          s.done(), i(c);
        },
        reject: (c) => {
          s.fail(c), o(c);
        },
        timer: a
      }), this.send(n);
    });
  }
  async prepareMessageContent(n) {
    const r = Me.timer("message_content.prepare", {
      contentCount: n.length,
      hasResourceUpload: !!this.serverConfig.resourceBaseUrl,
      maxInlineBytes: this.serverConfig.maxInlineBytes
    });
    try {
      const i = await LE(n, {
        maxInlineBytes: this.serverConfig.maxInlineBytes,
        uploadInlineResource: this.serverConfig.resourceBaseUrl ? (o, s) => this.uploadResource(o, s) : void 0
      });
      return r.done({ preparedContentCount: i.length }), i;
    } catch (i) {
      throw r.fail(i), i;
    }
  }
  resolveHttpResourceUrl(n) {
    return AE(n, this.url);
  }
  /**
   * 通过资源服务器上传文件，返回资源 URL
   */
  async uploadResource(n, r) {
    var o, s, a;
    const i = Me.timer("resource.upload", {
      bytes: n.length,
      mime: r,
      resourceBaseUrl: this.serverConfig.resourceBaseUrl
    });
    try {
      const c = Kc("sha256").update(n).digest("hex"), d = {
        op: He.RESOURCE_PREPARE,
        id: An(),
        ts: Date.now(),
        payload: { kind: "image", mime: r, size: n.length, sha256: c }
      }, l = await this.sendAndWait(d), f = (o = l == null ? void 0 : l.upload) == null ? void 0 : o.url;
      if (!f || !(l != null && l.rid))
        return i.done({ mode: "missing_upload_url" }), null;
      const u = this.resolveHttpResourceUrl(f), p = { "Content-Type": r }, g = (s = l == null ? void 0 : l.upload) == null ? void 0 : s.headers;
      g && Object.assign(p, g);
      const y = await this.httpPut(u, n, p);
      if (y >= 200 && y < 300) {
        const m = ((a = l == null ? void 0 : l.resource) == null ? void 0 : a.url) || f, E = this.resolveHttpResourceUrl(m);
        return i.done({ status: y, rid: l.rid, mode: "url" }), E;
      }
      return console.error("[L2D] 资源上传 HTTP 失败:", y), i.done({ status: y, mode: "failed_status" }), null;
    } catch (c) {
      return console.error("[L2D] 资源上传失败:", c), i.fail(c), null;
    }
  }
  httpPut(n, r, i = {}) {
    return new Promise((o, s) => {
      const a = new URL(n), c = a.protocol === "https:", d = c ? Yc : wi, l = {
        protocol: a.protocol,
        hostname: a.hostname,
        port: a.port || (c ? 443 : 80),
        path: a.pathname + a.search,
        method: "PUT",
        headers: { ...i, "Content-Length": r.length.toString() }
      }, f = d.request(l, (u) => {
        u.resume(), o(u.statusCode || 500);
      });
      f.on("error", s), f.write(r), f.end();
    });
  }
}
function YE(e) {
  return !!e && typeof e == "object" && typeof e.code == "string";
}
function XE(e) {
  if (YE(e)) {
    const t = e.code !== "INVALID_URL" && e.code !== "TOKEN_REQUIRED" && e.code !== "AUTH_FAILED" && e.code !== "VERSION_MISMATCH";
    return {
      code: e.code,
      message: e.message,
      retryable: t
    };
  }
  return e instanceof Error ? {
    code: "WS_CONNECT_FAILED",
    message: e.message,
    retryable: !0
  } : {
    code: "UNKNOWN",
    message: String(e),
    retryable: !0
  };
}
function JE(e) {
  const t = e.errorCode || "WS_UNEXPECTED_CLOSE", n = e.errorMessage || `连接已断开: ${e.reason || e.code}`;
  return {
    code: t,
    message: n,
    retryable: t !== "AUTH_FAILED" && t !== "VERSION_MISMATCH",
    closeCode: e.code,
    closeReason: e.reason
  };
}
function QE(e, t) {
  const n = Math.max(1, t);
  return Math.min(
    e.retryBaseDelayMs * Math.pow(2, n - 1),
    e.retryMaxDelayMs
  );
}
const Le = et("bridge.lifecycle");
function Gi(e, t) {
  return {
    source: e,
    code: t == null ? void 0 : t.closeCode,
    reason: t == null ? void 0 : t.closeReason,
    at: Date.now()
  };
}
function ZE(e, t) {
  return e.serverUrl !== t.serverUrl || e.token !== t.token;
}
function ln(e) {
  var t;
  return {
    status: e.status,
    desiredState: e.desiredState,
    reconnectAttempt: e.reconnectAttempt,
    nextRetryAt: e.nextRetryAt,
    suspendReason: e.suspendReason,
    activeConfigRevision: e.activeConfigRevision,
    serverUrl: e.serverUrl,
    hasToken: e.hasToken,
    sessionId: (t = e.session) == null ? void 0 : t.sessionId,
    lastError: e.lastError ? {
      code: e.lastError.code,
      message: e.lastError.message,
      retryable: e.lastError.retryable,
      at: e.lastError.at
    } : null,
    lastDisconnect: e.lastDisconnect
  };
}
class e_ extends bp {
  constructor() {
    super(...arguments);
    be(this, "snapshot", qs());
    be(this, "behaviorSettings", Cu().settings);
    be(this, "startupDecisionPending", !0);
    be(this, "initialized", !1);
    be(this, "hasUserDrivenAction", !1);
    be(this, "currentSettings", bu());
    be(this, "retryTimer", null);
    be(this, "currentGeneration", 0);
    be(this, "pendingClient", null);
    be(this, "activeClient", null);
    be(this, "activeClientListeners", []);
  }
  on(n, r) {
    return super.on(n, r);
  }
  emit(n, ...r) {
    return super.emit(n, ...r);
  }
  async initialize() {
    if (this.initialized) {
      Le.debug("initialize.skipped", { reason: "already_initialized" });
      return;
    }
    Le.info("initialize.start");
    const n = Ws();
    n.success ? (this.currentSettings = n.data, Le.debug("settings.load.success", {
      revision: this.currentSettings.revision,
      serverUrl: this.currentSettings.serverUrl,
      hasToken: !!this.currentSettings.token.trim()
    })) : (console.error(
      "[BridgeConnectionController] 读取连接配置失败:",
      n.code,
      n.message
    ), Le.warn("settings.load.failed", {
      code: n.code,
      message: n.message
    }), this.currentSettings = bu());
    const r = Cu();
    this.behaviorSettings = r.settings, this.startupDecisionPending = !r.exists, this.applySnapshot({
      activeConfigRevision: this.currentSettings.revision,
      serverUrl: this.currentSettings.serverUrl,
      hasToken: !!this.currentSettings.token.trim()
    }), this.initialized = !0, Le.info("initialize.success", {
      startupDecisionPending: this.startupDecisionPending,
      autoConnectOnAppLaunch: this.behaviorSettings.autoConnectOnAppLaunch,
      snapshot: ln(this.snapshot)
    }), !this.startupDecisionPending && this.behaviorSettings.autoConnectOnAppLaunch && (this.applySnapshot({ desiredState: "connected" }), await this.openCurrentSettings("startup"));
  }
  dispose() {
    Le.info("dispose.start", { snapshot: ln(this.snapshot) }), this.cancelRetryTimer(), this.closePendingClient(), this.closeActiveClient(), Le.info("dispose.success");
  }
  getSnapshot() {
    return { ...this.snapshot };
  }
  getSession() {
    return this.snapshot.session;
  }
  isConnected() {
    var n;
    return this.snapshot.status === "connected" && !!((n = this.activeClient) != null && n.isReady());
  }
  async connect() {
    Le.info("connect.requested", {
      serverUrl: this.currentSettings.serverUrl,
      hasToken: !!this.currentSettings.token.trim()
    });
    const n = vu({
      serverUrl: this.currentSettings.serverUrl,
      token: this.currentSettings.token
    });
    return n.valid ? (this.hasUserDrivenAction = !0, this.applySnapshot({
      desiredState: "connected",
      suspendReason: null
    }), this.isConnected() ? { success: !0, snapshot: this.getSnapshot() } : await this.openCurrentSettings("manual")) : (Le.warn("connect.validation_failed", {
      code: n.code,
      message: n.message
    }), {
      success: !1,
      code: n.code,
      message: n.message,
      snapshot: this.getSnapshot()
    });
  }
  async disconnect() {
    return Le.info("disconnect.requested", { snapshot: ln(this.snapshot) }), this.hasUserDrivenAction = !0, this.cancelRetryTimer(), this.closePendingClient(), this.closeActiveClient(), this.applySnapshot({
      status: "idle",
      desiredState: "disconnected",
      session: null,
      reconnectAttempt: 0,
      nextRetryAt: null,
      suspendReason: null,
      lastError: null,
      lastDisconnect: Gi("manual")
    }), {
      success: !0,
      snapshot: this.getSnapshot()
    };
  }
  async handleConnectionSettingsUpdated(n) {
    const r = this.currentSettings;
    this.currentSettings = n;
    const i = ZE(r, n);
    Le.info("settings.updated", {
      previousRevision: r.revision,
      nextRevision: n.revision,
      serverUrl: n.serverUrl,
      hasToken: !!n.token.trim(),
      transportLayerChanged: i,
      desiredState: this.snapshot.desiredState
    }), this.applySnapshot({
      activeConfigRevision: n.revision,
      serverUrl: n.serverUrl,
      hasToken: !!n.token.trim()
    }), this.snapshot.desiredState === "connected" && i && await this.restartWithCurrentSettings("settings-changed");
  }
  async handleBehaviorSettingsUpdated(n, r = {}) {
    var i, o, s;
    if (this.behaviorSettings = n, Le.info("behavior_settings.updated", {
      resolveStartupDecision: !!r.resolveStartupDecision,
      startupDecisionPending: this.startupDecisionPending,
      autoConnectOnAppLaunch: n.autoConnectOnAppLaunch,
      retryEnabled: n.retryEnabled,
      retryMaxAttempts: n.retryMaxAttempts,
      resumeDesiredConnectionOnWake: n.resumeDesiredConnectionOnWake
    }), r.resolveStartupDecision && this.startupDecisionPending && (this.startupDecisionPending = !1, !this.hasUserDrivenAction && n.autoConnectOnAppLaunch && this.snapshot.desiredState === "disconnected")) {
      this.applySnapshot({ desiredState: "connected" }), await this.openCurrentSettings("startup");
      return;
    }
    if (this.snapshot.status === "waiting_retry" && this.snapshot.desiredState === "connected") {
      n.retryEnabled ? this.scheduleRetry({
        code: ((i = this.snapshot.lastError) == null ? void 0 : i.code) || "WS_UNEXPECTED_CLOSE",
        message: ((o = this.snapshot.lastError) == null ? void 0 : o.message) || Q("error.notConnectedToServer"),
        retryable: !0
      }) : (this.cancelRetryTimer(), this.applySnapshot({
        status: "error",
        nextRetryAt: null
      }));
      return;
    }
    this.snapshot.status === "error" && this.snapshot.desiredState === "connected" && ((s = this.snapshot.lastError) != null && s.retryable) && n.retryEnabled && this.scheduleRetry({
      code: this.snapshot.lastError.code,
      message: this.snapshot.lastError.message,
      retryable: !0
    });
  }
  async handleSystemSuspend(n) {
    if (this.snapshot.desiredState !== "connected") {
      Le.debug("system_suspend.ignored", {
        reason: n,
        desiredState: this.snapshot.desiredState,
        status: this.snapshot.status
      });
      return;
    }
    if (Le.info("system_suspend.start", { reason: n, snapshot: ln(this.snapshot) }), this.cancelRetryTimer(), this.closePendingClient(), this.closeActiveClient(), this.behaviorSettings.resumeDesiredConnectionOnWake) {
      this.applySnapshot({
        status: "suspended",
        session: null,
        nextRetryAt: null,
        suspendReason: n,
        lastDisconnect: Gi("system-suspend")
      });
      return;
    }
    this.applySnapshot({
      status: "idle",
      desiredState: "disconnected",
      session: null,
      reconnectAttempt: 0,
      nextRetryAt: null,
      suspendReason: null,
      lastError: null,
      lastDisconnect: Gi("system-suspend")
    });
  }
  async handleSystemResume() {
    if (this.snapshot.status !== "suspended" || this.snapshot.desiredState !== "connected") {
      Le.debug("system_resume.ignored", {
        status: this.snapshot.status,
        desiredState: this.snapshot.desiredState
      });
      return;
    }
    Le.info("system_resume.start", { snapshot: ln(this.snapshot) }), this.applySnapshot({ suspendReason: null }), await this.openCurrentSettings("resume");
  }
  async sendMessage(n) {
    var r, i;
    if (!((r = this.activeClient) != null && r.isReady()))
      throw new Error(Q("error.notConnectedToServer"));
    return Le.debug("send_message.start", {
      contentCount: Array.isArray(n.content) ? n.content.length : 0,
      sessionId: (i = this.snapshot.session) == null ? void 0 : i.sessionId
    }), await this.activeClient.sendMessage(n);
  }
  sendTouch(n, r, i) {
    var o, s;
    if (!((o = this.activeClient) != null && o.isReady()))
      throw new Error("未连接到服务器");
    Le.debug("send_touch", { x: n, y: r, action: i, sessionId: (s = this.snapshot.session) == null ? void 0 : s.sessionId }), this.activeClient.sendTouch(n, r, i);
  }
  sendState(n, r) {
    var i, o;
    if (!((i = this.activeClient) != null && i.isReady()))
      throw new Error("未连接到服务器");
    Le.debug("send_state", { op: n, sessionId: (o = this.snapshot.session) == null ? void 0 : o.sessionId }), this.activeClient.sendState(n, r);
  }
  async restartWithCurrentSettings(n) {
    Le.info("restart.start", { reason: n, snapshot: ln(this.snapshot) }), this.cancelRetryTimer(), this.closePendingClient(), this.closeActiveClient(), await this.openCurrentSettings(n);
  }
  async openCurrentSettings(n) {
    const r = Le.timer("connect", {
      reason: n,
      serverUrl: this.currentSettings.serverUrl,
      configRevision: this.currentSettings.revision,
      hasToken: !!this.currentSettings.token.trim()
    }), i = vu({
      serverUrl: this.currentSettings.serverUrl,
      token: this.currentSettings.token
    });
    if (!i.valid)
      return r.fail(new Error(i.message), {
        code: i.code,
        retryable: !1
      }), this.applyFailure(
        {
          code: i.code,
          message: i.message,
          retryable: !1
        },
        n === "settings-changed" ? "settings-changed" : "socket-error"
      ), {
        success: !1,
        code: i.code,
        message: i.message,
        snapshot: this.getSnapshot()
      };
    const o = ++this.currentGeneration;
    Le.info("connect.start", {
      reason: n,
      generation: o,
      reconnectAttempt: n === "retry" ? this.snapshot.reconnectAttempt : 0,
      serverUrl: this.currentSettings.serverUrl,
      handshakeTimeoutMs: this.behaviorSettings.handshakeTimeoutMs
    }), this.cancelRetryTimer(), this.closePendingClient(), this.closeActiveClient();
    const s = n === "retry" ? this.snapshot.reconnectAttempt : 0;
    this.applySnapshot({
      status: "connecting",
      desiredState: "connected",
      session: null,
      reconnectAttempt: s,
      nextRetryAt: null,
      suspendReason: null,
      lastError: null,
      activeConfigRevision: this.currentSettings.revision,
      serverUrl: this.currentSettings.serverUrl,
      hasToken: !!this.currentSettings.token.trim()
    });
    const a = new KE();
    this.pendingClient = a;
    try {
      const c = await a.open({
        url: this.currentSettings.serverUrl,
        token: this.currentSettings.token,
        handshakeTimeoutMs: this.behaviorSettings.handshakeTimeoutMs,
        onSocketOpen: () => {
          o !== this.currentGeneration || this.pendingClient !== a || (Le.debug("socket.open", { generation: o, reason: n }), this.applySnapshot({ status: "handshaking" }));
        }
      });
      return o !== this.currentGeneration || this.pendingClient !== a || this.snapshot.desiredState !== "connected" ? (Le.warn("connect.superseded", {
        reason: n,
        generation: o,
        currentGeneration: this.currentGeneration,
        desiredState: this.snapshot.desiredState
      }), a.close(), r.done({ superseded: !0, generation: o }), {
        success: !0,
        snapshot: this.getSnapshot()
      }) : (this.pendingClient = null, this.promoteActiveClient(a, o), this.applySnapshot({
        status: "connected",
        session: c,
        reconnectAttempt: 0,
        nextRetryAt: null,
        suspendReason: null,
        lastError: null
      }), Le.info("connect.success", {
        reason: n,
        generation: o,
        sessionId: c.sessionId,
        userId: c.userId
      }), r.done({ generation: o, sessionId: c.sessionId }), {
        success: !0,
        snapshot: this.getSnapshot()
      });
    } catch (c) {
      if (o !== this.currentGeneration)
        return Le.warn("connect.failed_superseded", {
          reason: n,
          generation: o,
          currentGeneration: this.currentGeneration
        }), r.fail(c, { generation: o, superseded: !0 }), {
          success: !1,
          code: "CLIENT_UNAVAILABLE",
          message: Q("error.connectionSuperseded"),
          snapshot: this.getSnapshot()
        };
      this.pendingClient === a && (this.pendingClient = null), a.close();
      const d = XE(c);
      return Le.warn("connect.failed", {
        reason: n,
        generation: o,
        code: d.code,
        message: d.message,
        retryable: d.retryable
      }), r.fail(c, { generation: o, code: d.code, retryable: d.retryable }), this.applyFailure(d, "socket-error"), {
        success: !1,
        code: d.code,
        message: d.message,
        snapshot: this.getSnapshot()
      };
    }
  }
  promoteActiveClient(n, r) {
    Le.debug("client.promote", { generation: r }), this.activeClient = n;
    const i = (c) => {
      if (r !== this.currentGeneration || this.activeClient !== n)
        return;
      Le.warn("client.disconnected", {
        generation: r,
        code: c.code,
        reason: c.reason,
        errorCode: c.errorCode,
        errorMessage: c.errorMessage
      }), this.clearActiveClientListeners(), this.activeClient = null;
      const d = JE(c);
      this.applyFailure(d, "socket-close");
    }, o = (c) => {
      r === this.currentGeneration && this.activeClient === n && (Le.debug("perform_show.received", { generation: r, payload: c }), this.emit("perform:show", c));
    }, s = () => {
      r === this.currentGeneration && this.activeClient === n && (Le.info("perform_interrupt.received", { generation: r }), this.emit("perform:interrupt"));
    }, a = (c) => {
      r === this.currentGeneration && this.activeClient === n && (Le.debug("stt_result.received", { generation: r, payload: c }), this.emit("stt:result", c));
    };
    n.on("disconnected", i), n.on("perform:show", o), n.on("perform:interrupt", s), n.on("stt:result", a), this.activeClientListeners = [
      { event: "disconnected", listener: i },
      { event: "perform:show", listener: o },
      { event: "perform:interrupt", listener: s },
      { event: "stt:result", listener: a }
    ];
  }
  clearActiveClientListeners() {
    if (!this.activeClient) {
      this.activeClientListeners = [];
      return;
    }
    for (const { event: n, listener: r } of this.activeClientListeners)
      this.activeClient.off(n, r);
    this.activeClientListeners = [];
  }
  closePendingClient() {
    if (!this.pendingClient)
      return;
    Le.debug("pending_client.close");
    const n = this.pendingClient;
    this.pendingClient = null, n.close();
  }
  closeActiveClient() {
    if (!this.activeClient)
      return;
    Le.debug("active_client.close");
    const n = this.activeClient;
    this.clearActiveClientListeners(), this.activeClient = null, n.close();
  }
  cancelRetryTimer() {
    this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null, Le.debug("retry.cancel"));
  }
  scheduleRetry(n) {
    if (this.snapshot.desiredState !== "connected" || !n.retryable || !this.behaviorSettings.retryEnabled) {
      Le.warn("retry.skip", {
        desiredState: this.snapshot.desiredState,
        retryable: n.retryable,
        retryEnabled: this.behaviorSettings.retryEnabled,
        code: n.code
      }), this.applySnapshot({
        status: "error",
        nextRetryAt: null
      });
      return;
    }
    const r = Math.max(1, this.snapshot.reconnectAttempt + 1);
    if (this.behaviorSettings.retryMaxAttempts !== null && r > this.behaviorSettings.retryMaxAttempts) {
      Le.warn("retry.max_attempts_reached", {
        nextAttempt: r,
        retryMaxAttempts: this.behaviorSettings.retryMaxAttempts,
        code: n.code
      }), this.applySnapshot({
        status: "error",
        reconnectAttempt: r - 1,
        nextRetryAt: null
      });
      return;
    }
    this.cancelRetryTimer();
    const i = QE(this.behaviorSettings, r), o = Date.now() + i;
    Le.info("retry.schedule", {
      attempt: r,
      delayMs: i,
      nextRetryAt: o,
      code: n.code,
      message: n.message
    }), this.applySnapshot({
      status: "waiting_retry",
      reconnectAttempt: r,
      nextRetryAt: o
    }), this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.snapshot.desiredState === "connected" && this.openCurrentSettings("retry");
    }, i);
  }
  applyFailure(n, r) {
    if (Le.warn("failure.apply", {
      disconnectSource: r,
      code: n.code,
      message: n.message,
      retryable: n.retryable,
      desiredState: this.snapshot.desiredState
    }), this.cancelRetryTimer(), this.closePendingClient(), this.applySnapshot({
      session: null,
      lastError: {
        code: n.code,
        message: n.message,
        retryable: n.retryable,
        at: Date.now()
      },
      lastDisconnect: Gi(r, n),
      nextRetryAt: null,
      suspendReason: null
    }), n.retryable && this.snapshot.desiredState === "connected" && this.behaviorSettings.retryEnabled) {
      this.scheduleRetry(n);
      return;
    }
    this.applySnapshot({
      status: "error",
      nextRetryAt: null
    });
  }
  applySnapshot(n) {
    const r = this.snapshot;
    this.snapshot = {
      ...this.snapshot,
      ...n,
      updatedAt: Date.now()
    };
    const o = r.status !== this.snapshot.status || r.desiredState !== this.snapshot.desiredState || r.reconnectAttempt !== this.snapshot.reconnectAttempt || r.nextRetryAt !== this.snapshot.nextRetryAt || r.suspendReason !== this.snapshot.suspendReason ? "state.changed" : "state.updated";
    Le.debug(o, {
      patch: n,
      previous: ln(r),
      next: ln(this.snapshot)
    }), this.emit("stateChanged", this.getSnapshot());
  }
}
const t_ = Ls(import.meta.url), n_ = z.dirname(t_);
let ke = null, gi = null, Fn = !1, Un = null;
ie.listenerCount("settings:getPendingPage") || ie.handle("settings:getPendingPage", () => {
  const e = gi;
  return gi = null, e;
});
function r_(e) {
  if (ke)
    return ke.focus(), e && (Fn ? ke.webContents.send("settings:navigateTo", e) : gi = e), ke;
  gi = e || null, ke = new Ve({
    show: !1,
    width: 1080,
    height: 720,
    minWidth: 900,
    minHeight: 560,
    title: "设置",
    icon: Ms(),
    frame: !1,
    titleBarStyle: "hidden",
    transparent: !1,
    resizable: !0,
    alwaysOnTop: !1,
    backgroundColor: "#171210",
    webPreferences: {
      nodeIntegration: !1,
      contextIsolation: !0,
      preload: z.join(n_, "preload.js")
    }
  }), process.platform !== "darwin" && (ke.removeMenu(), ke.setMenuBarVisibility(!1));
  const t = pr();
  return il(ke, "settings"), t && ke.webContents.openDevTools({ mode: "detach" }), ke.webContents.on("did-fail-load", (n, r, i) => {
    console.error("[设置窗口] 页面加载失败:", r, i);
  }), Fn = !1, Un = setTimeout(() => {
    ke && !ke.isDestroyed() && !Fn && ke.show();
  }, 5e3), ke.on("maximize", () => {
    ke == null || ke.webContents.send("window:maximizedChanged", !0);
  }), ke.on("unmaximize", () => {
    ke == null || ke.webContents.send("window:maximizedChanged", !1);
  }), ke.on("closed", () => {
    Un && (clearTimeout(Un), Un = null), Fn = !1, ke = null;
  }), ke;
}
function i_(e) {
  return !ke || !e || ke !== e ? !1 : (Fn = !0, Un && (clearTimeout(Un), Un = null), !ke.isDestroyed() && !ke.isVisible() && ke.show(), ke.isDestroyed() || ke.focus(), !0);
}
function Ts(e) {
  ke ? ((Fn || ke.isVisible()) && (ke.show(), ke.focus()), e && (Fn ? ke.webContents.send("settings:navigateTo", e) : gi = e)) : r_(e);
}
function s_() {
  ke && (ke.close(), ke = null);
}
let ut = null;
function o_() {
  if (process.platform === "darwin") {
    const e = z.join(process.cwd(), "resources", "icon.png");
    if (ge.existsSync(e)) return e;
    const t = z.join(process.resourcesPath, "icon.png");
    if (ge.existsSync(t)) return t;
  }
  return Ms();
}
function ym(e) {
  const t = bi();
  if (!t.getSnapshot().runtime.modelReady) {
    Ts("model/library");
    return;
  }
  t.requestReveal(e);
}
function vm() {
  if (ut) return ut;
  const e = o_();
  let t;
  try {
    t = hs.createFromPath(e), t.isEmpty() && (console.warn(`[系统托盘] 图标加载失败，路径无效: ${e}`), t = hs.createFromPath(process.execPath));
  } catch {
    t = hs.createEmpty();
  }
  !t.isEmpty() && process.platform === "win32" && (t = t.resize({ width: 16, height: 16 })), !t.isEmpty() && process.platform === "darwin" && (t = t.resize({ width: 22, height: 22 }));
  try {
    ut = new Gy(t);
  } catch (n) {
    return console.warn("[系统托盘] 创建失败，已降级为无托盘模式:", n), ut = null, null;
  }
  return ut.setToolTip("AstrBot Live2D"), a_(), ut.on("click", () => {
    ym("tray");
  }), ut;
}
function a_() {
  if (!ut) return;
  const e = zy.buildFromTemplate([
    {
      label: Q("tray.showMain"),
      click: () => ym("manual")
    },
    {
      label: Q("tray.settings"),
      click: () => Ts()
    },
    {
      label: Q("tray.history"),
      click: () => Ts("history/messages")
    },
    { type: "separator" },
    {
      label: Q("tray.quit"),
      click: () => {
        Pe.quit();
      }
    }
  ]);
  ut.setContextMenu(e);
}
function c_(e) {
  ut && !ut.isDestroyed() && ut.setToolTip(`AstrBot Live2D - ${e}`);
}
function l_() {
  ut && (ut.destroy(), ut = null);
}
let mt = null, $t = !1;
const Xt = et("ipc.shortcut");
ie.handle("shortcut:register", async (e, t) => {
  const n = Xt.timer("register", { accelerator: t, previousShortcut: mt });
  try {
    return mt === t && ir.isRegistered(t) ? (n.done({ success: !0, unchanged: !0 }), { success: !0 }) : ir.register(t, () => {
      u_();
    }) ? (mt && mt !== t && ir.unregister(mt), mt = t, console.log("[快捷键] 注册成功:", t), n.done({ success: !0 }), { success: !0 }) : (console.error("[快捷键] 注册失败:", t), n.done({ success: !1, reason: "occupied_or_invalid" }), { success: !1, error: Q("shortcut.occupiedOrInvalid") });
  } catch (r) {
    return console.error("[快捷键] 注册失败:", r), n.fail(r), { success: !1, error: r.message };
  }
});
ie.handle("shortcut:unregister", async () => {
  const e = Xt.timer("unregister", { currentShortcut: mt });
  try {
    return mt && (ir.unregister(mt), console.log("[快捷键] 取消注册:", mt), Xt.info("unregister_current", { accelerator: mt }), mt = null), $t = !1, e.done({ success: !0 }), { success: !0 };
  } catch (t) {
    return console.error("[快捷键] 取消注册失败:", t), e.fail(t), { success: !1, error: t.message };
  }
});
ie.handle("shortcut:isRegistered", async (e, t) => {
  const n = ir.isRegistered(t);
  return Xt.debug("is_registered", { accelerator: t, registered: n }), n;
});
ie.handle("shortcut:setRecordingState", async (e, t) => {
  const n = $t;
  return $t = !!t, Xt.info("set_recording_state", { previous: n, next: $t }), { success: !0, isRecording: $t };
});
function u_() {
  const e = bt();
  if (!e || e.isDestroyed()) {
    Xt.warn("pressed.ignored", { reason: "main_window_unavailable" });
    return;
  }
  $t ? ($t = !1, console.log("[快捷键] 停止录音"), Xt.info("pressed.stop_recording", { windowId: e.id }), e.webContents.send("shortcut:recording-stop")) : ($t = !0, console.log("[快捷键] 开始录音"), Xt.info("pressed.start_recording", { windowId: e.id }), e.webContents.send("shortcut:recording-start"));
}
function d_() {
  Xt.info("cleanup", { currentShortcut: mt, isRecording: $t }), ir.unregisterAll(), mt = null, $t = !1, console.log("[快捷键] 已清理所有快捷键");
}
const wm = "cubism";
let zi = null;
function f_() {
  return Pe.isPackaged ? z.join(Pe.getAppPath(), "package.json") : z.join(process.cwd(), "package.json");
}
function gl() {
  var n, r, i, o;
  if (zi)
    return zi;
  const e = f_(), t = JSON.parse(ge.readFileSync(e, "utf8"));
  if (!((r = (n = t.cubism) == null ? void 0 : n.core) != null && r.filename) || !((o = (i = t.cubism) == null ? void 0 : i.core) != null && o.downloadUrl))
    throw new Error(Q("error.cubismConfigMissing", { path: e }));
  return zi = t.cubism, zi;
}
function Mc() {
  return gl().core.filename;
}
function Em() {
  return gl().core.downloadUrl;
}
Os.registerSchemesAsPrivileged([
  {
    scheme: wm,
    privileges: {
      standard: !0,
      secure: !0,
      supportFetchAPI: !0,
      corsEnabled: !0,
      stream: !0
    }
  }
]);
let td = !1;
function h_() {
  return Pe.isPackaged ? z.join(Pe.getAppPath(), "dist", "lib", Mc()) : null;
}
function p_() {
  const e = [Ks()], t = h_();
  return t && e.push(t), Array.from(new Set(e));
}
function yi() {
  for (const e of p_())
    if (ge.existsSync(e))
      return e;
  return null;
}
function m_(e) {
  const t = z.dirname(e);
  if (ge.existsSync(t)) {
    if (!ge.statSync(t).isDirectory())
      throw new Error(Q("error.targetNotDirectory", { dir: t }));
    return;
  }
  ge.mkdirSync(t, { recursive: !0 });
}
function Ks() {
  return Pe.isPackaged ? z.join(Bn(), "lib", Mc()) : z.join(process.cwd(), "public", "lib", Mc());
}
function _m() {
  td || (td = !0, Os.handle(wm, async () => {
    const e = yi();
    if (!e)
      return new Response("Cubism Core not found", { status: 404 });
    try {
      return await Gc.fetch(zc(e).toString());
    } catch (t) {
      const n = t instanceof Error ? t.message : String(t);
      return new Response(n, { status: 500 });
    }
  }));
}
function bm() {
  return yi() !== null;
}
const g_ = 5;
function Sm(e, t, n = g_) {
  return new Promise((r, i) => {
    const o = e.startsWith("https") ? Yc : wi;
    try {
      m_(t);
    } catch (a) {
      i(a);
      return;
    }
    const s = ge.createWriteStream(t);
    o.get(e, (a) => {
      if (a.statusCode === 301 || a.statusCode === 302) {
        if (s.close(), ge.existsSync(t) && ge.unlinkSync(t), n <= 0)
          return i(new Error(Q("error.redirectLimitExceeded")));
        const c = new URL(a.headers.location || "", e).toString();
        return Sm(c, t, n - 1).then(r).catch(i);
      }
      if (a.statusCode !== 200)
        return s.close(), ge.existsSync(t) && ge.unlinkSync(t), i(new Error(Q("error.downloadFailed", { status: a.statusCode ?? 0 })));
      a.pipe(s), s.on("finish", () => {
        s.close(), r();
      }), s.on("error", (c) => {
        s.close(), ge.existsSync(t) && ge.unlinkSync(t), i(c);
      });
    }).on("error", (a) => {
      ge.existsSync(t) && ge.unlinkSync(t), i(a);
    });
  });
}
async function Cm() {
  const e = Ks();
  await Sm(Em(), e);
}
async function Tm() {
  return (await dt.showMessageBox({
    type: "info",
    title: Q("cubism.download.title"),
    message: Q("cubism.download.message"),
    detail: Q("cubism.download.detail", {
      baseline: gl().sdkBaseline,
      url: Em()
    }),
    buttons: [Q("dialog.confirm"), Q("dialog.cancel")],
    defaultId: 0,
    cancelId: 1
  })).response === 0;
}
const No = 3;
async function Rm() {
  let e = null;
  for (let t = 1; t <= No; t++)
    try {
      return await Cm(), await dt.showMessageBox({
        type: "info",
        title: Q("cubism.download.successTitle"),
        message: Q("cubism.download.successMessage"),
        detail: Q("cubism.download.successDetail"),
        buttons: [Q("dialog.confirm")]
      }), !0;
    } catch (n) {
      if (e = n, t < No && (await dt.showMessageBox({
        type: "error",
        title: Q("cubism.download.failedTitle"),
        message: Q("cubism.download.failedMessage"),
        detail: Q("cubism.download.retryDetail", {
          error: n instanceof Error ? n.message : String(n),
          attempt: t,
          max: No
        }),
        buttons: [Q("dialog.retry"), Q("dialog.cancel")],
        defaultId: 0,
        cancelId: 1
      })).response !== 0)
        return !1;
    }
  return await dt.showMessageBox({
    type: "error",
    title: Q("cubism.download.failedTitle"),
    message: Q("cubism.download.failedMessage"),
    detail: Q("cubism.download.failedDetail", {
      error: e instanceof Error ? e.message : String(e)
    }),
    buttons: [Q("dialog.confirm")]
  }), !1;
}
const y_ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  checkCubismCoreExists: bm,
  downloadCubismCore: Cm,
  downloadWithProgress: Rm,
  getCubismCorePath: Ks,
  registerCubismCoreProtocol: _m,
  resolveExistingCubismCorePath: yi,
  showDownloadDialog: Tm
}, Symbol.toStringTag, { value: "Module" })), mr = "history-resource", v_ = /* @__PURE__ */ new Set(["image", "audio", "video", "file", "tts"]), Am = `${mr}:`, w_ = /* @__PURE__ */ new Set(["http:", "https:"]), nd = "/resources", E_ = {
  image: "image.bin",
  audio: "audio.bin",
  tts: "audio.bin",
  video: "video.bin",
  file: "file.bin"
}, __ = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/gif": ".gif",
  "image/webp": ".webp",
  "image/svg+xml": ".svg",
  "audio/mpeg": ".mp3",
  "audio/mp3": ".mp3",
  "audio/wav": ".wav",
  "audio/x-wav": ".wav",
  "audio/ogg": ".ogg",
  "audio/webm": ".webm",
  "audio/mp4": ".m4a",
  "video/mp4": ".mp4",
  "video/webm": ".webm",
  "video/ogg": ".ogv",
  "application/pdf": ".pdf",
  "application/json": ".json",
  "text/plain": ".txt"
};
function b_(e) {
  return e && typeof e == "object" ? { ...e } : { type: "text", text: e };
}
function Rs(e) {
  const t = typeof e == "string" ? e.trim().toLowerCase() : "";
  return !t || !v_.has(t) ? null : t === "tts" ? "audio" : t;
}
function Pm(e, t) {
  return typeof e != "string" ? t : z.basename(e.trim()).replace(/[<>:"/\\|?*\x00-\x1F]/g, "_") || t;
}
function S_(e, t) {
  if (z.extname(e))
    return e;
  const n = __[t.toLowerCase()] || "";
  return `${e}${n}`;
}
function As(e, t, n) {
  const r = E_[e] || "resource.bin", i = Pm(n, r);
  return S_(i, t);
}
function Ps(e, t) {
  return typeof e == "string" && e.trim() ? e.split(";")[0].trim().toLowerCase() || "application/octet-stream" : t === "image" ? "image/png" : t === "audio" ? "audio/webm" : t === "video" ? "video/mp4" : "application/octet-stream";
}
function C_(e) {
  const t = e.trim().replace(/\\+/g, "/").split("/").map((n) => n.trim()).filter(Boolean);
  if (t.length === 0)
    throw new Error(Q("error.resourceIdEmpty"));
  if (t.some((n) => n === "." || n === ".."))
    throw new Error(Q("error.resourceIdIllegalPath"));
  return t.map((n) => encodeURIComponent(n)).join("/");
}
function T_(e) {
  return (e || "").trim().replace(/\/+$/, "");
}
function R_(e) {
  const n = (e || nd).trim().replace(/^\/+|\/+$/g, "");
  return n ? `/${n}` : nd;
}
function A_(e, t) {
  const n = (t || "").trim();
  if (!n)
    return e;
  const r = new URL(e);
  return r.searchParams.set("token", n), r.toString();
}
function P_(e, t) {
  const n = T_(t == null ? void 0 : t.resourceBaseUrl);
  if (!n)
    return null;
  const r = C_(e), i = `${n}${R_(t == null ? void 0 : t.resourcePath)}/${r}`;
  return A_(i, t == null ? void 0 : t.resourceToken);
}
function I_(e) {
  return typeof e == "string" && e.trim().startsWith("data:");
}
function D_(e) {
  return typeof e == "string" && e.trim().startsWith(Am);
}
function x_(e) {
  if (typeof e != "string")
    return !1;
  try {
    const t = new URL(e.trim());
    return w_.has(t.protocol);
  } catch {
    return !1;
  }
}
function N_(e) {
  if (!e)
    return null;
  const t = e.match(/filename\*=UTF-8''([^;]+)/i);
  if (t != null && t[1])
    try {
      return decodeURIComponent(t[1]);
    } catch {
      return t[1];
    }
  const n = e.match(/filename="?([^";]+)"?/i);
  return (n == null ? void 0 : n[1]) || null;
}
function O_(e) {
  try {
    const t = new URL(e), n = z.basename(t.pathname);
    return n && n !== "/" ? n : null;
  } catch {
    return null;
  }
}
function Im(e) {
  return Kc("sha256").update(e).digest("hex");
}
function rd(e, t, n) {
  const r = { ...e };
  return r.url = B_(t, n), r.name = As(
    Rs(e.type) || "file",
    Ps(e.mime, "file"),
    n
  ), delete r.inline, delete r.rid, delete r.bytes, delete r.mime, r;
}
function L_(e, t) {
  const n = typeof e.url == "string" ? e.url.trim() : "";
  if (x_(n))
    return { sourceUrl: n, sourceKind: "url" };
  const r = typeof e.rid == "string" ? e.rid.trim() : "";
  return r ? {
    sourceUrl: P_(r, t),
    sourceKind: "rid"
  } : { sourceUrl: null, sourceKind: null };
}
async function k_(e) {
  var r;
  const t = await Gc.fetch(e);
  if (!t.ok)
    throw new Error(Q("error.resourceRequestFailed", { status: t.status }));
  return {
    buffer: Buffer.from(await t.arrayBuffer()),
    mime: ((r = t.headers.get("content-type")) == null ? void 0 : r.split(";")[0].trim().toLowerCase()) || "application/octet-stream",
    fileName: N_(t.headers.get("content-disposition")) || O_(e)
  };
}
function F_(e) {
  const t = fm({
    bytes: e.bytes,
    mime: typeof e.mime == "string" ? e.mime : void 0
  });
  if (t) {
    const s = Rs(e.type) || "file", a = Ps(t.mime, s);
    return {
      buffer: t.buffer,
      mime: a,
      fileName: As(s, a, e.name),
      sourceKind: "bytes"
    };
  }
  const n = typeof e.inline == "string" ? e.inline : I_(e.url) ? String(e.url) : "", r = pl(n);
  if (!r)
    return null;
  const i = Rs(e.type) || "file", o = Ps(r.mime, i);
  return {
    buffer: r.buffer,
    mime: o,
    fileName: As(i, o, e.name),
    sourceKind: "inline"
  };
}
function Dm(e) {
  return st().prepare(
    `
    SELECT id, mime, file_name, size_bytes, data
    FROM message_resources
    WHERE id = ?
  `
  ).get(e);
}
function id(e, t) {
  const n = st(), r = /* @__PURE__ */ new Map(), i = n.prepare(`
    INSERT INTO message_resources (
      message_id, content_index, media_type, mime, file_name,
      size_bytes, sha256, source_kind, source_url, source_rid, data
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  return n.transaction(() => {
    n.prepare("DELETE FROM message_resources WHERE message_id = ?").run(e);
    for (const s of t) {
      const a = i.run(
        e,
        s.contentIndex,
        s.mediaType,
        s.mime,
        s.fileName,
        s.sizeBytes,
        s.sha256,
        s.sourceKind,
        s.sourceUrl,
        s.sourceRid,
        s.data
      );
      r.set(s.contentIndex, Number(a.lastInsertRowid));
    }
  })(), r;
}
function U_(e, t, n, r, i, o) {
  const s = Ps(o.mime || e.mime, n), a = As(n, s, e.name || o.fileName);
  return {
    contentIndex: t,
    mediaType: n,
    mime: s,
    fileName: a,
    sizeBytes: o.buffer.length,
    sha256: Im(o.buffer),
    sourceKind: r,
    sourceUrl: r === "url" ? i : null,
    sourceRid: r === "rid" && typeof e.rid == "string" ? e.rid.trim() : null,
    data: o.buffer
  };
}
function M_(e, t, n) {
  return {
    contentIndex: e,
    mediaType: t,
    mime: n.mime,
    fileName: n.fileName,
    sizeBytes: n.buffer.length,
    sha256: Im(n.buffer),
    sourceKind: n.sourceKind,
    sourceUrl: null,
    sourceRid: null,
    data: n.buffer
  };
}
function B_(e, t) {
  const n = encodeURIComponent(Pm(t, "resource.bin"));
  return `${mr}://resource/${e}/${n}`;
}
function xm(e) {
  try {
    const t = new URL(e);
    if (t.protocol !== Am || t.hostname !== "resource")
      return null;
    const [n] = t.pathname.split("/").filter(Boolean), r = Number(n);
    return !Number.isInteger(r) || r <= 0 ? null : { resourceId: r };
  } catch {
    return null;
  }
}
function $_(e) {
  const t = xm(e);
  return t ? Dm(t.resourceId) : null;
}
function q_(e) {
  return Dm(e);
}
async function Nm(e, t, n = {}) {
  const i = (Array.isArray(t) ? t : [t]).map((l) => b_(l)), o = [];
  let s = !1, a = !1, c = !1;
  for (let l = 0; l < i.length; l += 1) {
    const f = i[l], u = Rs(f.type);
    if (!u)
      continue;
    if (D_(f.url)) {
      a = !0;
      continue;
    }
    const p = F_(f);
    if (p) {
      o.push(M_(l, u, p)), s = !0;
      continue;
    }
    const { sourceUrl: g, sourceKind: y } = L_(
      f,
      n.resourceContext
    );
    if (!g || !y) {
      if (n.strict && (typeof f.rid == "string" || typeof f.url == "string"))
        throw new Error(
          Q("error.resourceNotResolvable", {
            name: String(f.name || f.type || l)
          })
        );
      c = !0;
      continue;
    }
    try {
      const m = await k_(g);
      o.push(
        U_(
          f,
          l,
          u,
          y,
          g,
          m
        )
      ), s = !0;
    } catch (m) {
      if (n.strict)
        throw m;
      c = !0;
    }
  }
  if (c)
    return { content: i, changed: !1 };
  if (a && o.length > 0) {
    if (n.strict)
      throw new Error(Q("error.resourceMixedWrite"));
    return { content: i, changed: !1 };
  }
  if (n.forceReplaceResources && !a) {
    const l = id(e, o);
    for (const f of o) {
      const u = l.get(f.contentIndex);
      u && (i[f.contentIndex] = rd(
        i[f.contentIndex],
        u,
        f.fileName
      ));
    }
    return { content: i, changed: s || o.length === 0 };
  }
  if (!s)
    return { content: i, changed: !1 };
  const d = id(e, o);
  for (const l of o) {
    const f = d.get(l.contentIndex);
    f && (i[l.contentIndex] = rd(
      i[l.contentIndex],
      f,
      l.fileName
    ));
  }
  return { content: i, changed: !0 };
}
Os.registerSchemesAsPrivileged([
  {
    scheme: mr,
    privileges: {
      standard: !0,
      secure: !0,
      supportFetchAPI: !0,
      corsEnabled: !0,
      stream: !0
    }
  }
]);
let sd = !1;
function od(e) {
  return new Response(e, { status: 404 });
}
function W_(e) {
  return new Response("Requested Range Not Satisfiable", {
    status: 416,
    headers: {
      "Content-Range": `bytes */${e}`,
      "Accept-Ranges": "bytes"
    }
  });
}
function H_(e, t, n) {
  const r = new Headers();
  return r.set("Content-Type", e || "application/octet-stream"), r.set("Accept-Ranges", "bytes"), r.set("Content-Length", String(n)), t && r.set("Content-Disposition", `inline; filename*=UTF-8''${encodeURIComponent(t)}`), r;
}
function j_(e, t) {
  if (!e)
    return null;
  const n = e.match(/^bytes=(\d*)-(\d*)$/i);
  if (!n)
    return null;
  let r = n[1] ? Number(n[1]) : NaN, i = n[2] ? Number(n[2]) : NaN;
  if (Number.isNaN(r) && Number.isNaN(i))
    return null;
  if (Number.isNaN(r)) {
    const o = i;
    if (!Number.isInteger(o) || o <= 0)
      return null;
    r = Math.max(0, t - o), i = t - 1;
  } else Number.isNaN(i) && (i = t - 1);
  return !Number.isInteger(r) || !Number.isInteger(i) || r < 0 || i < r || r >= t ? null : {
    start: r,
    end: Math.min(i, t - 1)
  };
}
function G_() {
  sd || (sd = !0, Os.handle(mr, async (e) => {
    const t = xm(e.url);
    if (!t)
      return od("Invalid history resource URL");
    const n = q_(t.resourceId);
    if (!n)
      return od("History resource not found");
    const r = Buffer.from(n.data), i = r.length, o = H_(n.mime, n.file_name, i), s = j_(e.headers.get("range"), i);
    if (e.headers.get("range") && !s)
      return W_(i);
    if (!s)
      return new Response(r, {
        status: 200,
        headers: o
      });
    const a = r.subarray(s.start, s.end + 1);
    return o.set("Content-Range", `bytes ${s.start}-${s.end}/${i}`), o.set("Content-Length", String(a.length)), new Response(a, {
      status: 206,
      headers: o
    });
  }));
}
const Bc = ".app-data-migration-v1.json", z_ = [
  "history.db",
  "history.db-shm",
  "history.db-wal",
  "models",
  "logs",
  "lib",
  "window-watcher-config.json",
  "Local Storage",
  "Session Storage",
  "IndexedDB",
  "WebStorage",
  "Preferences",
  "Cookies",
  "Cookies-journal",
  xe.join("Network", "Cookies"),
  xe.join("Network", "Cookies-journal")
];
async function vs(e) {
  try {
    return await Jt.access(e), !0;
  } catch {
    return !1;
  }
}
async function Om(e, t) {
  return await vs(t) ? !1 : (await Jt.mkdir(xe.dirname(t), { recursive: !0 }), await Jt.copyFile(e, t), !0);
}
async function Lm(e, t, n, r) {
  await Jt.mkdir(t, { recursive: !0 });
  const i = await Jt.readdir(e, { withFileTypes: !0 });
  for (const o of i) {
    const s = xe.join(e, o.name), a = xe.join(t, o.name);
    if (o.isDirectory()) {
      await Lm(s, a, n, r);
      continue;
    }
    o.isFile() && await Om(s, a) && r.push(xe.relative(n, a));
  }
}
function V_(e, t, n) {
  return {
    attempted: !1,
    sourceRoot: e,
    targetRoot: t,
    markerPath: n,
    copiedEntries: [],
    errors: []
  };
}
async function K_(e, t) {
  await Jt.mkdir(xe.dirname(e), { recursive: !0 }), await Jt.writeFile(e, JSON.stringify(t, null, 2), "utf8");
}
async function Y_(e) {
  const t = xe.resolve(e.sourceRoot), n = xe.resolve(e.targetRoot), r = xe.join(n, e.markerFileName ?? Bc), i = V_(t, n, r);
  if (t === n)
    return i.skippedReason = "same-path", i;
  if (!await vs(t))
    return i.skippedReason = "source-missing", i;
  if (await vs(r))
    return i.skippedReason = "marker-exists", i;
  const o = e.entries ?? z_;
  await Jt.mkdir(n, { recursive: !0 }), i.attempted = !0;
  for (const s of o) {
    const a = xe.join(t, s);
    if (!await vs(a))
      continue;
    const c = xe.join(n, s);
    try {
      const d = await Jt.stat(a);
      if (d.isDirectory()) {
        await Lm(a, c, n, i.copiedEntries);
        continue;
      }
      d.isFile() && await Om(a, c) && i.copiedEntries.push(s);
    } catch (d) {
      const l = d instanceof Error ? d.message : String(d);
      i.errors.push(`${s}: ${l}`);
    }
  }
  return i.errors.length === 0 && await K_(r, {
    version: 1,
    sourceRoot: t,
    targetRoot: n,
    migratedAt: (/* @__PURE__ */ new Date()).toISOString(),
    copiedEntries: i.copiedEntries
  }), i;
}
async function X_() {
  const e = Bs(), t = xe.join(e.resolvedUserDataPath, Bc);
  return e.isPortable ? Y_({
    sourceRoot: e.originalUserDataPath,
    targetRoot: e.resolvedUserDataPath,
    markerFileName: Bc
  }) : {
    attempted: !1,
    sourceRoot: e.originalUserDataPath,
    targetRoot: e.resolvedUserDataPath,
    markerPath: t,
    copiedEntries: [],
    errors: [],
    skippedReason: "not-portable"
  };
}
var In = {}, Oo = {}, Vi = {}, ad;
function Ct() {
  return ad || (ad = 1, Vi.fromCallback = function(e) {
    return Object.defineProperty(function(...t) {
      if (typeof t[t.length - 1] == "function") e.apply(this, t);
      else
        return new Promise((n, r) => {
          t.push((i, o) => i != null ? r(i) : n(o)), e.apply(this, t);
        });
    }, "name", { value: e.name });
  }, Vi.fromPromise = function(e) {
    return Object.defineProperty(function(...t) {
      const n = t[t.length - 1];
      if (typeof n != "function") return e.apply(this, t);
      t.pop(), e.apply(this, t).then((r) => n(null, r), n);
    }, "name", { value: e.name });
  }), Vi;
}
var Lo, cd;
function J_() {
  if (cd) return Lo;
  cd = 1;
  var e = Jy, t = process.cwd, n = null, r = process.env.GRACEFUL_FS_PLATFORM || process.platform;
  process.cwd = function() {
    return n || (n = t.call(process)), n;
  };
  try {
    process.cwd();
  } catch {
  }
  if (typeof process.chdir == "function") {
    var i = process.chdir;
    process.chdir = function(s) {
      n = null, i.call(process, s);
    }, Object.setPrototypeOf && Object.setPrototypeOf(process.chdir, i);
  }
  Lo = o;
  function o(s) {
    e.hasOwnProperty("O_SYMLINK") && process.version.match(/^v0\.6\.[0-2]|^v0\.5\./) && a(s), s.lutimes || c(s), s.chown = f(s.chown), s.fchown = f(s.fchown), s.lchown = f(s.lchown), s.chmod = d(s.chmod), s.fchmod = d(s.fchmod), s.lchmod = d(s.lchmod), s.chownSync = u(s.chownSync), s.fchownSync = u(s.fchownSync), s.lchownSync = u(s.lchownSync), s.chmodSync = l(s.chmodSync), s.fchmodSync = l(s.fchmodSync), s.lchmodSync = l(s.lchmodSync), s.stat = p(s.stat), s.fstat = p(s.fstat), s.lstat = p(s.lstat), s.statSync = g(s.statSync), s.fstatSync = g(s.fstatSync), s.lstatSync = g(s.lstatSync), s.chmod && !s.lchmod && (s.lchmod = function(m, E, T) {
      T && process.nextTick(T);
    }, s.lchmodSync = function() {
    }), s.chown && !s.lchown && (s.lchown = function(m, E, T, A) {
      A && process.nextTick(A);
    }, s.lchownSync = function() {
    }), r === "win32" && (s.rename = typeof s.rename != "function" ? s.rename : (function(m) {
      function E(T, A, D) {
        var w = Date.now(), b = 0;
        m(T, A, function _(v) {
          if (v && (v.code === "EACCES" || v.code === "EPERM" || v.code === "EBUSY") && Date.now() - w < 6e4) {
            setTimeout(function() {
              s.stat(A, function(P, C) {
                P && P.code === "ENOENT" ? m(T, A, _) : D(v);
              });
            }, b), b < 100 && (b += 10);
            return;
          }
          D && D(v);
        });
      }
      return Object.setPrototypeOf && Object.setPrototypeOf(E, m), E;
    })(s.rename)), s.read = typeof s.read != "function" ? s.read : (function(m) {
      function E(T, A, D, w, b, _) {
        var v;
        if (_ && typeof _ == "function") {
          var P = 0;
          v = function(C, U, F) {
            if (C && C.code === "EAGAIN" && P < 10)
              return P++, m.call(s, T, A, D, w, b, v);
            _.apply(this, arguments);
          };
        }
        return m.call(s, T, A, D, w, b, v);
      }
      return Object.setPrototypeOf && Object.setPrototypeOf(E, m), E;
    })(s.read), s.readSync = typeof s.readSync != "function" ? s.readSync : /* @__PURE__ */ (function(m) {
      return function(E, T, A, D, w) {
        for (var b = 0; ; )
          try {
            return m.call(s, E, T, A, D, w);
          } catch (_) {
            if (_.code === "EAGAIN" && b < 10) {
              b++;
              continue;
            }
            throw _;
          }
      };
    })(s.readSync);
    function a(m) {
      m.lchmod = function(E, T, A) {
        m.open(
          E,
          e.O_WRONLY | e.O_SYMLINK,
          T,
          function(D, w) {
            if (D) {
              A && A(D);
              return;
            }
            m.fchmod(w, T, function(b) {
              m.close(w, function(_) {
                A && A(b || _);
              });
            });
          }
        );
      }, m.lchmodSync = function(E, T) {
        var A = m.openSync(E, e.O_WRONLY | e.O_SYMLINK, T), D = !0, w;
        try {
          w = m.fchmodSync(A, T), D = !1;
        } finally {
          if (D)
            try {
              m.closeSync(A);
            } catch {
            }
          else
            m.closeSync(A);
        }
        return w;
      };
    }
    function c(m) {
      e.hasOwnProperty("O_SYMLINK") && m.futimes ? (m.lutimes = function(E, T, A, D) {
        m.open(E, e.O_SYMLINK, function(w, b) {
          if (w) {
            D && D(w);
            return;
          }
          m.futimes(b, T, A, function(_) {
            m.close(b, function(v) {
              D && D(_ || v);
            });
          });
        });
      }, m.lutimesSync = function(E, T, A) {
        var D = m.openSync(E, e.O_SYMLINK), w, b = !0;
        try {
          w = m.futimesSync(D, T, A), b = !1;
        } finally {
          if (b)
            try {
              m.closeSync(D);
            } catch {
            }
          else
            m.closeSync(D);
        }
        return w;
      }) : m.futimes && (m.lutimes = function(E, T, A, D) {
        D && process.nextTick(D);
      }, m.lutimesSync = function() {
      });
    }
    function d(m) {
      return m && function(E, T, A) {
        return m.call(s, E, T, function(D) {
          y(D) && (D = null), A && A.apply(this, arguments);
        });
      };
    }
    function l(m) {
      return m && function(E, T) {
        try {
          return m.call(s, E, T);
        } catch (A) {
          if (!y(A)) throw A;
        }
      };
    }
    function f(m) {
      return m && function(E, T, A, D) {
        return m.call(s, E, T, A, function(w) {
          y(w) && (w = null), D && D.apply(this, arguments);
        });
      };
    }
    function u(m) {
      return m && function(E, T, A) {
        try {
          return m.call(s, E, T, A);
        } catch (D) {
          if (!y(D)) throw D;
        }
      };
    }
    function p(m) {
      return m && function(E, T, A) {
        typeof T == "function" && (A = T, T = null);
        function D(w, b) {
          b && (b.uid < 0 && (b.uid += 4294967296), b.gid < 0 && (b.gid += 4294967296)), A && A.apply(this, arguments);
        }
        return T ? m.call(s, E, T, D) : m.call(s, E, D);
      };
    }
    function g(m) {
      return m && function(E, T) {
        var A = T ? m.call(s, E, T) : m.call(s, E);
        return A && (A.uid < 0 && (A.uid += 4294967296), A.gid < 0 && (A.gid += 4294967296)), A;
      };
    }
    function y(m) {
      if (!m || m.code === "ENOSYS")
        return !0;
      var E = !process.getuid || process.getuid() !== 0;
      return !!(E && (m.code === "EINVAL" || m.code === "EPERM"));
    }
  }
  return Lo;
}
var ko, ld;
function Q_() {
  if (ld) return ko;
  ld = 1;
  var e = Wt.Stream;
  ko = t;
  function t(n) {
    return {
      ReadStream: r,
      WriteStream: i
    };
    function r(o, s) {
      if (!(this instanceof r)) return new r(o, s);
      e.call(this);
      var a = this;
      this.path = o, this.fd = null, this.readable = !0, this.paused = !1, this.flags = "r", this.mode = 438, this.bufferSize = 64 * 1024, s = s || {};
      for (var c = Object.keys(s), d = 0, l = c.length; d < l; d++) {
        var f = c[d];
        this[f] = s[f];
      }
      if (this.encoding && this.setEncoding(this.encoding), this.start !== void 0) {
        if (typeof this.start != "number")
          throw TypeError("start must be a Number");
        if (this.end === void 0)
          this.end = 1 / 0;
        else if (typeof this.end != "number")
          throw TypeError("end must be a Number");
        if (this.start > this.end)
          throw new Error("start must be <= end");
        this.pos = this.start;
      }
      if (this.fd !== null) {
        process.nextTick(function() {
          a._read();
        });
        return;
      }
      n.open(this.path, this.flags, this.mode, function(u, p) {
        if (u) {
          a.emit("error", u), a.readable = !1;
          return;
        }
        a.fd = p, a.emit("open", p), a._read();
      });
    }
    function i(o, s) {
      if (!(this instanceof i)) return new i(o, s);
      e.call(this), this.path = o, this.fd = null, this.writable = !0, this.flags = "w", this.encoding = "binary", this.mode = 438, this.bytesWritten = 0, s = s || {};
      for (var a = Object.keys(s), c = 0, d = a.length; c < d; c++) {
        var l = a[c];
        this[l] = s[l];
      }
      if (this.start !== void 0) {
        if (typeof this.start != "number")
          throw TypeError("start must be a Number");
        if (this.start < 0)
          throw new Error("start must be >= zero");
        this.pos = this.start;
      }
      this.busy = !1, this._queue = [], this.fd === null && (this._open = n.open, this._queue.push([this._open, this.path, this.flags, this.mode, void 0]), this.flush());
    }
  }
  return ko;
}
var Fo, ud;
function Z_() {
  if (ud) return Fo;
  ud = 1, Fo = t;
  var e = Object.getPrototypeOf || function(n) {
    return n.__proto__;
  };
  function t(n) {
    if (n === null || typeof n != "object")
      return n;
    if (n instanceof Object)
      var r = { __proto__: e(n) };
    else
      var r = /* @__PURE__ */ Object.create(null);
    return Object.getOwnPropertyNames(n).forEach(function(i) {
      Object.defineProperty(r, i, Object.getOwnPropertyDescriptor(n, i));
    }), r;
  }
  return Fo;
}
var Ki, dd;
function wt() {
  if (dd) return Ki;
  dd = 1;
  var e = ge, t = J_(), n = Q_(), r = Z_(), i = Xc, o, s;
  typeof Symbol == "function" && typeof Symbol.for == "function" ? (o = Symbol.for("graceful-fs.queue"), s = Symbol.for("graceful-fs.previous")) : (o = "___graceful-fs.queue", s = "___graceful-fs.previous");
  function a() {
  }
  function c(m, E) {
    Object.defineProperty(m, o, {
      get: function() {
        return E;
      }
    });
  }
  var d = a;
  if (i.debuglog ? d = i.debuglog("gfs4") : /\bgfs4\b/i.test(process.env.NODE_DEBUG || "") && (d = function() {
    var m = i.format.apply(i, arguments);
    m = "GFS4: " + m.split(/\n/).join(`
GFS4: `), console.error(m);
  }), !e[o]) {
    var l = Lt[o] || [];
    c(e, l), e.close = (function(m) {
      function E(T, A) {
        return m.call(e, T, function(D) {
          D || g(), typeof A == "function" && A.apply(this, arguments);
        });
      }
      return Object.defineProperty(E, s, {
        value: m
      }), E;
    })(e.close), e.closeSync = (function(m) {
      function E(T) {
        m.apply(e, arguments), g();
      }
      return Object.defineProperty(E, s, {
        value: m
      }), E;
    })(e.closeSync), /\bgfs4\b/i.test(process.env.NODE_DEBUG || "") && process.on("exit", function() {
      d(e[o]), Sp.equal(e[o].length, 0);
    });
  }
  Lt[o] || c(Lt, e[o]), Ki = f(r(e)), process.env.TEST_GRACEFUL_FS_GLOBAL_PATCH && !e.__patched && (Ki = f(e), e.__patched = !0);
  function f(m) {
    t(m), m.gracefulify = f, m.createReadStream = Ee, m.createWriteStream = re;
    var E = m.readFile;
    m.readFile = T;
    function T(te, Se, De) {
      return typeof Se == "function" && (De = Se, Se = null), Ue(te, Se, De);
      function Ue(We, $e, Fe, R) {
        return E(We, $e, function(S) {
          S && (S.code === "EMFILE" || S.code === "ENFILE") ? u([Ue, [We, $e, Fe], S, R || Date.now(), Date.now()]) : typeof Fe == "function" && Fe.apply(this, arguments);
        });
      }
    }
    var A = m.writeFile;
    m.writeFile = D;
    function D(te, Se, De, Ue) {
      return typeof De == "function" && (Ue = De, De = null), We(te, Se, De, Ue);
      function We($e, Fe, R, S, q) {
        return A($e, Fe, R, function(L) {
          L && (L.code === "EMFILE" || L.code === "ENFILE") ? u([We, [$e, Fe, R, S], L, q || Date.now(), Date.now()]) : typeof S == "function" && S.apply(this, arguments);
        });
      }
    }
    var w = m.appendFile;
    w && (m.appendFile = b);
    function b(te, Se, De, Ue) {
      return typeof De == "function" && (Ue = De, De = null), We(te, Se, De, Ue);
      function We($e, Fe, R, S, q) {
        return w($e, Fe, R, function(L) {
          L && (L.code === "EMFILE" || L.code === "ENFILE") ? u([We, [$e, Fe, R, S], L, q || Date.now(), Date.now()]) : typeof S == "function" && S.apply(this, arguments);
        });
      }
    }
    var _ = m.copyFile;
    _ && (m.copyFile = v);
    function v(te, Se, De, Ue) {
      return typeof De == "function" && (Ue = De, De = 0), We(te, Se, De, Ue);
      function We($e, Fe, R, S, q) {
        return _($e, Fe, R, function(L) {
          L && (L.code === "EMFILE" || L.code === "ENFILE") ? u([We, [$e, Fe, R, S], L, q || Date.now(), Date.now()]) : typeof S == "function" && S.apply(this, arguments);
        });
      }
    }
    var P = m.readdir;
    m.readdir = U;
    var C = /^v[0-5]\./;
    function U(te, Se, De) {
      typeof Se == "function" && (De = Se, Se = null);
      var Ue = C.test(process.version) ? function(Fe, R, S, q) {
        return P(Fe, We(
          Fe,
          R,
          S,
          q
        ));
      } : function(Fe, R, S, q) {
        return P(Fe, R, We(
          Fe,
          R,
          S,
          q
        ));
      };
      return Ue(te, Se, De);
      function We($e, Fe, R, S) {
        return function(q, L) {
          q && (q.code === "EMFILE" || q.code === "ENFILE") ? u([
            Ue,
            [$e, Fe, R],
            q,
            S || Date.now(),
            Date.now()
          ]) : (L && L.sort && L.sort(), typeof R == "function" && R.call(this, q, L));
        };
      }
    }
    if (process.version.substr(0, 4) === "v0.8") {
      var F = n(m);
      O = F.ReadStream, Y = F.WriteStream;
    }
    var M = m.ReadStream;
    M && (O.prototype = Object.create(M.prototype), O.prototype.open = G);
    var N = m.WriteStream;
    N && (Y.prototype = Object.create(N.prototype), Y.prototype.open = se), Object.defineProperty(m, "ReadStream", {
      get: function() {
        return O;
      },
      set: function(te) {
        O = te;
      },
      enumerable: !0,
      configurable: !0
    }), Object.defineProperty(m, "WriteStream", {
      get: function() {
        return Y;
      },
      set: function(te) {
        Y = te;
      },
      enumerable: !0,
      configurable: !0
    });
    var k = O;
    Object.defineProperty(m, "FileReadStream", {
      get: function() {
        return k;
      },
      set: function(te) {
        k = te;
      },
      enumerable: !0,
      configurable: !0
    });
    var B = Y;
    Object.defineProperty(m, "FileWriteStream", {
      get: function() {
        return B;
      },
      set: function(te) {
        B = te;
      },
      enumerable: !0,
      configurable: !0
    });
    function O(te, Se) {
      return this instanceof O ? (M.apply(this, arguments), this) : O.apply(Object.create(O.prototype), arguments);
    }
    function G() {
      var te = this;
      Re(te.path, te.flags, te.mode, function(Se, De) {
        Se ? (te.autoClose && te.destroy(), te.emit("error", Se)) : (te.fd = De, te.emit("open", De), te.read());
      });
    }
    function Y(te, Se) {
      return this instanceof Y ? (N.apply(this, arguments), this) : Y.apply(Object.create(Y.prototype), arguments);
    }
    function se() {
      var te = this;
      Re(te.path, te.flags, te.mode, function(Se, De) {
        Se ? (te.destroy(), te.emit("error", Se)) : (te.fd = De, te.emit("open", De));
      });
    }
    function Ee(te, Se) {
      return new m.ReadStream(te, Se);
    }
    function re(te, Se) {
      return new m.WriteStream(te, Se);
    }
    var Ie = m.open;
    m.open = Re;
    function Re(te, Se, De, Ue) {
      return typeof De == "function" && (Ue = De, De = null), We(te, Se, De, Ue);
      function We($e, Fe, R, S, q) {
        return Ie($e, Fe, R, function(L, Oe) {
          L && (L.code === "EMFILE" || L.code === "ENFILE") ? u([We, [$e, Fe, R, S], L, q || Date.now(), Date.now()]) : typeof S == "function" && S.apply(this, arguments);
        });
      }
    }
    return m;
  }
  function u(m) {
    d("ENQUEUE", m[0].name, m[1]), e[o].push(m), y();
  }
  var p;
  function g() {
    for (var m = Date.now(), E = 0; E < e[o].length; ++E)
      e[o][E].length > 2 && (e[o][E][3] = m, e[o][E][4] = m);
    y();
  }
  function y() {
    if (clearTimeout(p), p = void 0, e[o].length !== 0) {
      var m = e[o].shift(), E = m[0], T = m[1], A = m[2], D = m[3], w = m[4];
      if (D === void 0)
        d("RETRY", E.name, T), E.apply(null, T);
      else if (Date.now() - D >= 6e4) {
        d("TIMEOUT", E.name, T);
        var b = T.pop();
        typeof b == "function" && b.call(null, A);
      } else {
        var _ = Date.now() - w, v = Math.max(w - D, 1), P = Math.min(v * 1.2, 100);
        _ >= P ? (d("RETRY", E.name, T), E.apply(null, T.concat([D]))) : e[o].push(m);
      }
      p === void 0 && (p = setTimeout(y, 0));
    }
  }
  return Ki;
}
var fd;
function gr() {
  return fd || (fd = 1, (function(e) {
    const t = Ct().fromCallback, n = wt(), r = [
      "access",
      "appendFile",
      "chmod",
      "chown",
      "close",
      "copyFile",
      "fchmod",
      "fchown",
      "fdatasync",
      "fstat",
      "fsync",
      "ftruncate",
      "futimes",
      "lchmod",
      "lchown",
      "link",
      "lstat",
      "mkdir",
      "mkdtemp",
      "open",
      "opendir",
      "readdir",
      "readFile",
      "readlink",
      "realpath",
      "rename",
      "rm",
      "rmdir",
      "stat",
      "symlink",
      "truncate",
      "unlink",
      "utimes",
      "writeFile"
    ].filter((i) => typeof n[i] == "function");
    Object.assign(e, n), r.forEach((i) => {
      e[i] = t(n[i]);
    }), e.exists = function(i, o) {
      return typeof o == "function" ? n.exists(i, o) : new Promise((s) => n.exists(i, s));
    }, e.read = function(i, o, s, a, c, d) {
      return typeof d == "function" ? n.read(i, o, s, a, c, d) : new Promise((l, f) => {
        n.read(i, o, s, a, c, (u, p, g) => {
          if (u) return f(u);
          l({ bytesRead: p, buffer: g });
        });
      });
    }, e.write = function(i, o, ...s) {
      return typeof s[s.length - 1] == "function" ? n.write(i, o, ...s) : new Promise((a, c) => {
        n.write(i, o, ...s, (d, l, f) => {
          if (d) return c(d);
          a({ bytesWritten: l, buffer: f });
        });
      });
    }, typeof n.writev == "function" && (e.writev = function(i, o, ...s) {
      return typeof s[s.length - 1] == "function" ? n.writev(i, o, ...s) : new Promise((a, c) => {
        n.writev(i, o, ...s, (d, l, f) => {
          if (d) return c(d);
          a({ bytesWritten: l, buffers: f });
        });
      });
    }), typeof n.realpath.native == "function" ? e.realpath.native = t(n.realpath.native) : process.emitWarning(
      "fs.realpath.native is not a function. Is fs being monkey-patched?",
      "Warning",
      "fs-extra-WARN0003"
    );
  })(Oo)), Oo;
}
var Yi = {}, Uo = {}, hd;
function e0() {
  if (hd) return Uo;
  hd = 1;
  const e = z;
  return Uo.checkPath = function(n) {
    if (process.platform === "win32" && /[<>:"|?*]/.test(n.replace(e.parse(n).root, ""))) {
      const i = new Error(`Path contains invalid characters: ${n}`);
      throw i.code = "EINVAL", i;
    }
  }, Uo;
}
var pd;
function t0() {
  if (pd) return Yi;
  pd = 1;
  const e = /* @__PURE__ */ gr(), { checkPath: t } = /* @__PURE__ */ e0(), n = (r) => {
    const i = { mode: 511 };
    return typeof r == "number" ? r : { ...i, ...r }.mode;
  };
  return Yi.makeDir = async (r, i) => (t(r), e.mkdir(r, {
    mode: n(i),
    recursive: !0
  })), Yi.makeDirSync = (r, i) => (t(r), e.mkdirSync(r, {
    mode: n(i),
    recursive: !0
  })), Yi;
}
var Mo, md;
function Ht() {
  if (md) return Mo;
  md = 1;
  const e = Ct().fromPromise, { makeDir: t, makeDirSync: n } = /* @__PURE__ */ t0(), r = e(t);
  return Mo = {
    mkdirs: r,
    mkdirsSync: n,
    // alias
    mkdirp: r,
    mkdirpSync: n,
    ensureDir: r,
    ensureDirSync: n
  }, Mo;
}
var Bo, gd;
function $n() {
  if (gd) return Bo;
  gd = 1;
  const e = Ct().fromPromise, t = /* @__PURE__ */ gr();
  function n(r) {
    return t.access(r).then(() => !0).catch(() => !1);
  }
  return Bo = {
    pathExists: e(n),
    pathExistsSync: t.existsSync
  }, Bo;
}
var $o, yd;
function km() {
  if (yd) return $o;
  yd = 1;
  const e = wt();
  function t(r, i, o, s) {
    e.open(r, "r+", (a, c) => {
      if (a) return s(a);
      e.futimes(c, i, o, (d) => {
        e.close(c, (l) => {
          s && s(d || l);
        });
      });
    });
  }
  function n(r, i, o) {
    const s = e.openSync(r, "r+");
    return e.futimesSync(s, i, o), e.closeSync(s);
  }
  return $o = {
    utimesMillis: t,
    utimesMillisSync: n
  }, $o;
}
var qo, vd;
function yr() {
  if (vd) return qo;
  vd = 1;
  const e = /* @__PURE__ */ gr(), t = z, n = Xc;
  function r(u, p, g) {
    const y = g.dereference ? (m) => e.stat(m, { bigint: !0 }) : (m) => e.lstat(m, { bigint: !0 });
    return Promise.all([
      y(u),
      y(p).catch((m) => {
        if (m.code === "ENOENT") return null;
        throw m;
      })
    ]).then(([m, E]) => ({ srcStat: m, destStat: E }));
  }
  function i(u, p, g) {
    let y;
    const m = g.dereference ? (T) => e.statSync(T, { bigint: !0 }) : (T) => e.lstatSync(T, { bigint: !0 }), E = m(u);
    try {
      y = m(p);
    } catch (T) {
      if (T.code === "ENOENT") return { srcStat: E, destStat: null };
      throw T;
    }
    return { srcStat: E, destStat: y };
  }
  function o(u, p, g, y, m) {
    n.callbackify(r)(u, p, y, (E, T) => {
      if (E) return m(E);
      const { srcStat: A, destStat: D } = T;
      if (D) {
        if (d(A, D)) {
          const w = t.basename(u), b = t.basename(p);
          return g === "move" && w !== b && w.toLowerCase() === b.toLowerCase() ? m(null, { srcStat: A, destStat: D, isChangingCase: !0 }) : m(new Error("Source and destination must not be the same."));
        }
        if (A.isDirectory() && !D.isDirectory())
          return m(new Error(`Cannot overwrite non-directory '${p}' with directory '${u}'.`));
        if (!A.isDirectory() && D.isDirectory())
          return m(new Error(`Cannot overwrite directory '${p}' with non-directory '${u}'.`));
      }
      return A.isDirectory() && l(u, p) ? m(new Error(f(u, p, g))) : m(null, { srcStat: A, destStat: D });
    });
  }
  function s(u, p, g, y) {
    const { srcStat: m, destStat: E } = i(u, p, y);
    if (E) {
      if (d(m, E)) {
        const T = t.basename(u), A = t.basename(p);
        if (g === "move" && T !== A && T.toLowerCase() === A.toLowerCase())
          return { srcStat: m, destStat: E, isChangingCase: !0 };
        throw new Error("Source and destination must not be the same.");
      }
      if (m.isDirectory() && !E.isDirectory())
        throw new Error(`Cannot overwrite non-directory '${p}' with directory '${u}'.`);
      if (!m.isDirectory() && E.isDirectory())
        throw new Error(`Cannot overwrite directory '${p}' with non-directory '${u}'.`);
    }
    if (m.isDirectory() && l(u, p))
      throw new Error(f(u, p, g));
    return { srcStat: m, destStat: E };
  }
  function a(u, p, g, y, m) {
    const E = t.resolve(t.dirname(u)), T = t.resolve(t.dirname(g));
    if (T === E || T === t.parse(T).root) return m();
    e.stat(T, { bigint: !0 }, (A, D) => A ? A.code === "ENOENT" ? m() : m(A) : d(p, D) ? m(new Error(f(u, g, y))) : a(u, p, T, y, m));
  }
  function c(u, p, g, y) {
    const m = t.resolve(t.dirname(u)), E = t.resolve(t.dirname(g));
    if (E === m || E === t.parse(E).root) return;
    let T;
    try {
      T = e.statSync(E, { bigint: !0 });
    } catch (A) {
      if (A.code === "ENOENT") return;
      throw A;
    }
    if (d(p, T))
      throw new Error(f(u, g, y));
    return c(u, p, E, y);
  }
  function d(u, p) {
    return p.ino && p.dev && p.ino === u.ino && p.dev === u.dev;
  }
  function l(u, p) {
    const g = t.resolve(u).split(t.sep).filter((m) => m), y = t.resolve(p).split(t.sep).filter((m) => m);
    return g.reduce((m, E, T) => m && y[T] === E, !0);
  }
  function f(u, p, g) {
    return `Cannot ${g} '${u}' to a subdirectory of itself, '${p}'.`;
  }
  return qo = {
    checkPaths: o,
    checkPathsSync: s,
    checkParentPaths: a,
    checkParentPathsSync: c,
    isSrcSubdir: l,
    areIdentical: d
  }, qo;
}
var Wo, wd;
function n0() {
  if (wd) return Wo;
  wd = 1;
  const e = wt(), t = z, n = Ht().mkdirs, r = $n().pathExists, i = km().utimesMillis, o = /* @__PURE__ */ yr();
  function s(U, F, M, N) {
    typeof M == "function" && !N ? (N = M, M = {}) : typeof M == "function" && (M = { filter: M }), N = N || function() {
    }, M = M || {}, M.clobber = "clobber" in M ? !!M.clobber : !0, M.overwrite = "overwrite" in M ? !!M.overwrite : M.clobber, M.preserveTimestamps && process.arch === "ia32" && process.emitWarning(
      `Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`,
      "Warning",
      "fs-extra-WARN0001"
    ), o.checkPaths(U, F, "copy", M, (k, B) => {
      if (k) return N(k);
      const { srcStat: O, destStat: G } = B;
      o.checkParentPaths(U, O, F, "copy", (Y) => Y ? N(Y) : M.filter ? c(a, G, U, F, M, N) : a(G, U, F, M, N));
    });
  }
  function a(U, F, M, N, k) {
    const B = t.dirname(M);
    r(B, (O, G) => {
      if (O) return k(O);
      if (G) return l(U, F, M, N, k);
      n(B, (Y) => Y ? k(Y) : l(U, F, M, N, k));
    });
  }
  function c(U, F, M, N, k, B) {
    Promise.resolve(k.filter(M, N)).then((O) => O ? U(F, M, N, k, B) : B(), (O) => B(O));
  }
  function d(U, F, M, N, k) {
    return N.filter ? c(l, U, F, M, N, k) : l(U, F, M, N, k);
  }
  function l(U, F, M, N, k) {
    (N.dereference ? e.stat : e.lstat)(F, (O, G) => O ? k(O) : G.isDirectory() ? D(G, U, F, M, N, k) : G.isFile() || G.isCharacterDevice() || G.isBlockDevice() ? f(G, U, F, M, N, k) : G.isSymbolicLink() ? P(U, F, M, N, k) : G.isSocket() ? k(new Error(`Cannot copy a socket file: ${F}`)) : G.isFIFO() ? k(new Error(`Cannot copy a FIFO pipe: ${F}`)) : k(new Error(`Unknown file: ${F}`)));
  }
  function f(U, F, M, N, k, B) {
    return F ? u(U, M, N, k, B) : p(U, M, N, k, B);
  }
  function u(U, F, M, N, k) {
    if (N.overwrite)
      e.unlink(M, (B) => B ? k(B) : p(U, F, M, N, k));
    else return N.errorOnExist ? k(new Error(`'${M}' already exists`)) : k();
  }
  function p(U, F, M, N, k) {
    e.copyFile(F, M, (B) => B ? k(B) : N.preserveTimestamps ? g(U.mode, F, M, k) : T(M, U.mode, k));
  }
  function g(U, F, M, N) {
    return y(U) ? m(M, U, (k) => k ? N(k) : E(U, F, M, N)) : E(U, F, M, N);
  }
  function y(U) {
    return (U & 128) === 0;
  }
  function m(U, F, M) {
    return T(U, F | 128, M);
  }
  function E(U, F, M, N) {
    A(F, M, (k) => k ? N(k) : T(M, U, N));
  }
  function T(U, F, M) {
    return e.chmod(U, F, M);
  }
  function A(U, F, M) {
    e.stat(U, (N, k) => N ? M(N) : i(F, k.atime, k.mtime, M));
  }
  function D(U, F, M, N, k, B) {
    return F ? b(M, N, k, B) : w(U.mode, M, N, k, B);
  }
  function w(U, F, M, N, k) {
    e.mkdir(M, (B) => {
      if (B) return k(B);
      b(F, M, N, (O) => O ? k(O) : T(M, U, k));
    });
  }
  function b(U, F, M, N) {
    e.readdir(U, (k, B) => k ? N(k) : _(B, U, F, M, N));
  }
  function _(U, F, M, N, k) {
    const B = U.pop();
    return B ? v(U, B, F, M, N, k) : k();
  }
  function v(U, F, M, N, k, B) {
    const O = t.join(M, F), G = t.join(N, F);
    o.checkPaths(O, G, "copy", k, (Y, se) => {
      if (Y) return B(Y);
      const { destStat: Ee } = se;
      d(Ee, O, G, k, (re) => re ? B(re) : _(U, M, N, k, B));
    });
  }
  function P(U, F, M, N, k) {
    e.readlink(F, (B, O) => {
      if (B) return k(B);
      if (N.dereference && (O = t.resolve(process.cwd(), O)), U)
        e.readlink(M, (G, Y) => G ? G.code === "EINVAL" || G.code === "UNKNOWN" ? e.symlink(O, M, k) : k(G) : (N.dereference && (Y = t.resolve(process.cwd(), Y)), o.isSrcSubdir(O, Y) ? k(new Error(`Cannot copy '${O}' to a subdirectory of itself, '${Y}'.`)) : U.isDirectory() && o.isSrcSubdir(Y, O) ? k(new Error(`Cannot overwrite '${Y}' with '${O}'.`)) : C(O, M, k)));
      else
        return e.symlink(O, M, k);
    });
  }
  function C(U, F, M) {
    e.unlink(F, (N) => N ? M(N) : e.symlink(U, F, M));
  }
  return Wo = s, Wo;
}
var Ho, Ed;
function r0() {
  if (Ed) return Ho;
  Ed = 1;
  const e = wt(), t = z, n = Ht().mkdirsSync, r = km().utimesMillisSync, i = /* @__PURE__ */ yr();
  function o(_, v, P) {
    typeof P == "function" && (P = { filter: P }), P = P || {}, P.clobber = "clobber" in P ? !!P.clobber : !0, P.overwrite = "overwrite" in P ? !!P.overwrite : P.clobber, P.preserveTimestamps && process.arch === "ia32" && process.emitWarning(
      `Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`,
      "Warning",
      "fs-extra-WARN0002"
    );
    const { srcStat: C, destStat: U } = i.checkPathsSync(_, v, "copy", P);
    return i.checkParentPathsSync(_, C, v, "copy"), s(U, _, v, P);
  }
  function s(_, v, P, C) {
    if (C.filter && !C.filter(v, P)) return;
    const U = t.dirname(P);
    return e.existsSync(U) || n(U), c(_, v, P, C);
  }
  function a(_, v, P, C) {
    if (!(C.filter && !C.filter(v, P)))
      return c(_, v, P, C);
  }
  function c(_, v, P, C) {
    const F = (C.dereference ? e.statSync : e.lstatSync)(v);
    if (F.isDirectory()) return E(F, _, v, P, C);
    if (F.isFile() || F.isCharacterDevice() || F.isBlockDevice()) return d(F, _, v, P, C);
    if (F.isSymbolicLink()) return w(_, v, P, C);
    throw F.isSocket() ? new Error(`Cannot copy a socket file: ${v}`) : F.isFIFO() ? new Error(`Cannot copy a FIFO pipe: ${v}`) : new Error(`Unknown file: ${v}`);
  }
  function d(_, v, P, C, U) {
    return v ? l(_, P, C, U) : f(_, P, C, U);
  }
  function l(_, v, P, C) {
    if (C.overwrite)
      return e.unlinkSync(P), f(_, v, P, C);
    if (C.errorOnExist)
      throw new Error(`'${P}' already exists`);
  }
  function f(_, v, P, C) {
    return e.copyFileSync(v, P), C.preserveTimestamps && u(_.mode, v, P), y(P, _.mode);
  }
  function u(_, v, P) {
    return p(_) && g(P, _), m(v, P);
  }
  function p(_) {
    return (_ & 128) === 0;
  }
  function g(_, v) {
    return y(_, v | 128);
  }
  function y(_, v) {
    return e.chmodSync(_, v);
  }
  function m(_, v) {
    const P = e.statSync(_);
    return r(v, P.atime, P.mtime);
  }
  function E(_, v, P, C, U) {
    return v ? A(P, C, U) : T(_.mode, P, C, U);
  }
  function T(_, v, P, C) {
    return e.mkdirSync(P), A(v, P, C), y(P, _);
  }
  function A(_, v, P) {
    e.readdirSync(_).forEach((C) => D(C, _, v, P));
  }
  function D(_, v, P, C) {
    const U = t.join(v, _), F = t.join(P, _), { destStat: M } = i.checkPathsSync(U, F, "copy", C);
    return a(M, U, F, C);
  }
  function w(_, v, P, C) {
    let U = e.readlinkSync(v);
    if (C.dereference && (U = t.resolve(process.cwd(), U)), _) {
      let F;
      try {
        F = e.readlinkSync(P);
      } catch (M) {
        if (M.code === "EINVAL" || M.code === "UNKNOWN") return e.symlinkSync(U, P);
        throw M;
      }
      if (C.dereference && (F = t.resolve(process.cwd(), F)), i.isSrcSubdir(U, F))
        throw new Error(`Cannot copy '${U}' to a subdirectory of itself, '${F}'.`);
      if (e.statSync(P).isDirectory() && i.isSrcSubdir(F, U))
        throw new Error(`Cannot overwrite '${F}' with '${U}'.`);
      return b(U, P);
    } else
      return e.symlinkSync(U, P);
  }
  function b(_, v) {
    return e.unlinkSync(v), e.symlinkSync(_, v);
  }
  return Ho = o, Ho;
}
var jo, _d;
function yl() {
  if (_d) return jo;
  _d = 1;
  const e = Ct().fromCallback;
  return jo = {
    copy: e(/* @__PURE__ */ n0()),
    copySync: /* @__PURE__ */ r0()
  }, jo;
}
var Go, bd;
function i0() {
  if (bd) return Go;
  bd = 1;
  const e = wt(), t = z, n = Sp, r = process.platform === "win32";
  function i(g) {
    [
      "unlink",
      "chmod",
      "stat",
      "lstat",
      "rmdir",
      "readdir"
    ].forEach((m) => {
      g[m] = g[m] || e[m], m = m + "Sync", g[m] = g[m] || e[m];
    }), g.maxBusyTries = g.maxBusyTries || 3;
  }
  function o(g, y, m) {
    let E = 0;
    typeof y == "function" && (m = y, y = {}), n(g, "rimraf: missing path"), n.strictEqual(typeof g, "string", "rimraf: path should be a string"), n.strictEqual(typeof m, "function", "rimraf: callback function required"), n(y, "rimraf: invalid options argument provided"), n.strictEqual(typeof y, "object", "rimraf: options should be object"), i(y), s(g, y, function T(A) {
      if (A) {
        if ((A.code === "EBUSY" || A.code === "ENOTEMPTY" || A.code === "EPERM") && E < y.maxBusyTries) {
          E++;
          const D = E * 100;
          return setTimeout(() => s(g, y, T), D);
        }
        A.code === "ENOENT" && (A = null);
      }
      m(A);
    });
  }
  function s(g, y, m) {
    n(g), n(y), n(typeof m == "function"), y.lstat(g, (E, T) => {
      if (E && E.code === "ENOENT")
        return m(null);
      if (E && E.code === "EPERM" && r)
        return a(g, y, E, m);
      if (T && T.isDirectory())
        return d(g, y, E, m);
      y.unlink(g, (A) => {
        if (A) {
          if (A.code === "ENOENT")
            return m(null);
          if (A.code === "EPERM")
            return r ? a(g, y, A, m) : d(g, y, A, m);
          if (A.code === "EISDIR")
            return d(g, y, A, m);
        }
        return m(A);
      });
    });
  }
  function a(g, y, m, E) {
    n(g), n(y), n(typeof E == "function"), y.chmod(g, 438, (T) => {
      T ? E(T.code === "ENOENT" ? null : m) : y.stat(g, (A, D) => {
        A ? E(A.code === "ENOENT" ? null : m) : D.isDirectory() ? d(g, y, m, E) : y.unlink(g, E);
      });
    });
  }
  function c(g, y, m) {
    let E;
    n(g), n(y);
    try {
      y.chmodSync(g, 438);
    } catch (T) {
      if (T.code === "ENOENT")
        return;
      throw m;
    }
    try {
      E = y.statSync(g);
    } catch (T) {
      if (T.code === "ENOENT")
        return;
      throw m;
    }
    E.isDirectory() ? u(g, y, m) : y.unlinkSync(g);
  }
  function d(g, y, m, E) {
    n(g), n(y), n(typeof E == "function"), y.rmdir(g, (T) => {
      T && (T.code === "ENOTEMPTY" || T.code === "EEXIST" || T.code === "EPERM") ? l(g, y, E) : T && T.code === "ENOTDIR" ? E(m) : E(T);
    });
  }
  function l(g, y, m) {
    n(g), n(y), n(typeof m == "function"), y.readdir(g, (E, T) => {
      if (E) return m(E);
      let A = T.length, D;
      if (A === 0) return y.rmdir(g, m);
      T.forEach((w) => {
        o(t.join(g, w), y, (b) => {
          if (!D) {
            if (b) return m(D = b);
            --A === 0 && y.rmdir(g, m);
          }
        });
      });
    });
  }
  function f(g, y) {
    let m;
    y = y || {}, i(y), n(g, "rimraf: missing path"), n.strictEqual(typeof g, "string", "rimraf: path should be a string"), n(y, "rimraf: missing options"), n.strictEqual(typeof y, "object", "rimraf: options should be object");
    try {
      m = y.lstatSync(g);
    } catch (E) {
      if (E.code === "ENOENT")
        return;
      E.code === "EPERM" && r && c(g, y, E);
    }
    try {
      m && m.isDirectory() ? u(g, y, null) : y.unlinkSync(g);
    } catch (E) {
      if (E.code === "ENOENT")
        return;
      if (E.code === "EPERM")
        return r ? c(g, y, E) : u(g, y, E);
      if (E.code !== "EISDIR")
        throw E;
      u(g, y, E);
    }
  }
  function u(g, y, m) {
    n(g), n(y);
    try {
      y.rmdirSync(g);
    } catch (E) {
      if (E.code === "ENOTDIR")
        throw m;
      if (E.code === "ENOTEMPTY" || E.code === "EEXIST" || E.code === "EPERM")
        p(g, y);
      else if (E.code !== "ENOENT")
        throw E;
    }
  }
  function p(g, y) {
    if (n(g), n(y), y.readdirSync(g).forEach((m) => f(t.join(g, m), y)), r) {
      const m = Date.now();
      do
        try {
          return y.rmdirSync(g, y);
        } catch {
        }
      while (Date.now() - m < 500);
    } else
      return y.rmdirSync(g, y);
  }
  return Go = o, o.sync = f, Go;
}
var zo, Sd;
function Ys() {
  if (Sd) return zo;
  Sd = 1;
  const e = wt(), t = Ct().fromCallback, n = /* @__PURE__ */ i0();
  function r(o, s) {
    if (e.rm) return e.rm(o, { recursive: !0, force: !0 }, s);
    n(o, s);
  }
  function i(o) {
    if (e.rmSync) return e.rmSync(o, { recursive: !0, force: !0 });
    n.sync(o);
  }
  return zo = {
    remove: t(r),
    removeSync: i
  }, zo;
}
var Vo, Cd;
function s0() {
  if (Cd) return Vo;
  Cd = 1;
  const e = Ct().fromPromise, t = /* @__PURE__ */ gr(), n = z, r = /* @__PURE__ */ Ht(), i = /* @__PURE__ */ Ys(), o = e(async function(c) {
    let d;
    try {
      d = await t.readdir(c);
    } catch {
      return r.mkdirs(c);
    }
    return Promise.all(d.map((l) => i.remove(n.join(c, l))));
  });
  function s(a) {
    let c;
    try {
      c = t.readdirSync(a);
    } catch {
      return r.mkdirsSync(a);
    }
    c.forEach((d) => {
      d = n.join(a, d), i.removeSync(d);
    });
  }
  return Vo = {
    emptyDirSync: s,
    emptydirSync: s,
    emptyDir: o,
    emptydir: o
  }, Vo;
}
var Ko, Td;
function o0() {
  if (Td) return Ko;
  Td = 1;
  const e = Ct().fromCallback, t = z, n = wt(), r = /* @__PURE__ */ Ht();
  function i(s, a) {
    function c() {
      n.writeFile(s, "", (d) => {
        if (d) return a(d);
        a();
      });
    }
    n.stat(s, (d, l) => {
      if (!d && l.isFile()) return a();
      const f = t.dirname(s);
      n.stat(f, (u, p) => {
        if (u)
          return u.code === "ENOENT" ? r.mkdirs(f, (g) => {
            if (g) return a(g);
            c();
          }) : a(u);
        p.isDirectory() ? c() : n.readdir(f, (g) => {
          if (g) return a(g);
        });
      });
    });
  }
  function o(s) {
    let a;
    try {
      a = n.statSync(s);
    } catch {
    }
    if (a && a.isFile()) return;
    const c = t.dirname(s);
    try {
      n.statSync(c).isDirectory() || n.readdirSync(c);
    } catch (d) {
      if (d && d.code === "ENOENT") r.mkdirsSync(c);
      else throw d;
    }
    n.writeFileSync(s, "");
  }
  return Ko = {
    createFile: e(i),
    createFileSync: o
  }, Ko;
}
var Yo, Rd;
function a0() {
  if (Rd) return Yo;
  Rd = 1;
  const e = Ct().fromCallback, t = z, n = wt(), r = /* @__PURE__ */ Ht(), i = $n().pathExists, { areIdentical: o } = /* @__PURE__ */ yr();
  function s(c, d, l) {
    function f(u, p) {
      n.link(u, p, (g) => {
        if (g) return l(g);
        l(null);
      });
    }
    n.lstat(d, (u, p) => {
      n.lstat(c, (g, y) => {
        if (g)
          return g.message = g.message.replace("lstat", "ensureLink"), l(g);
        if (p && o(y, p)) return l(null);
        const m = t.dirname(d);
        i(m, (E, T) => {
          if (E) return l(E);
          if (T) return f(c, d);
          r.mkdirs(m, (A) => {
            if (A) return l(A);
            f(c, d);
          });
        });
      });
    });
  }
  function a(c, d) {
    let l;
    try {
      l = n.lstatSync(d);
    } catch {
    }
    try {
      const p = n.lstatSync(c);
      if (l && o(p, l)) return;
    } catch (p) {
      throw p.message = p.message.replace("lstat", "ensureLink"), p;
    }
    const f = t.dirname(d);
    return n.existsSync(f) || r.mkdirsSync(f), n.linkSync(c, d);
  }
  return Yo = {
    createLink: e(s),
    createLinkSync: a
  }, Yo;
}
var Xo, Ad;
function c0() {
  if (Ad) return Xo;
  Ad = 1;
  const e = z, t = wt(), n = $n().pathExists;
  function r(o, s, a) {
    if (e.isAbsolute(o))
      return t.lstat(o, (c) => c ? (c.message = c.message.replace("lstat", "ensureSymlink"), a(c)) : a(null, {
        toCwd: o,
        toDst: o
      }));
    {
      const c = e.dirname(s), d = e.join(c, o);
      return n(d, (l, f) => l ? a(l) : f ? a(null, {
        toCwd: d,
        toDst: o
      }) : t.lstat(o, (u) => u ? (u.message = u.message.replace("lstat", "ensureSymlink"), a(u)) : a(null, {
        toCwd: o,
        toDst: e.relative(c, o)
      })));
    }
  }
  function i(o, s) {
    let a;
    if (e.isAbsolute(o)) {
      if (a = t.existsSync(o), !a) throw new Error("absolute srcpath does not exist");
      return {
        toCwd: o,
        toDst: o
      };
    } else {
      const c = e.dirname(s), d = e.join(c, o);
      if (a = t.existsSync(d), a)
        return {
          toCwd: d,
          toDst: o
        };
      if (a = t.existsSync(o), !a) throw new Error("relative srcpath does not exist");
      return {
        toCwd: o,
        toDst: e.relative(c, o)
      };
    }
  }
  return Xo = {
    symlinkPaths: r,
    symlinkPathsSync: i
  }, Xo;
}
var Jo, Pd;
function l0() {
  if (Pd) return Jo;
  Pd = 1;
  const e = wt();
  function t(r, i, o) {
    if (o = typeof i == "function" ? i : o, i = typeof i == "function" ? !1 : i, i) return o(null, i);
    e.lstat(r, (s, a) => {
      if (s) return o(null, "file");
      i = a && a.isDirectory() ? "dir" : "file", o(null, i);
    });
  }
  function n(r, i) {
    let o;
    if (i) return i;
    try {
      o = e.lstatSync(r);
    } catch {
      return "file";
    }
    return o && o.isDirectory() ? "dir" : "file";
  }
  return Jo = {
    symlinkType: t,
    symlinkTypeSync: n
  }, Jo;
}
var Qo, Id;
function u0() {
  if (Id) return Qo;
  Id = 1;
  const e = Ct().fromCallback, t = z, n = /* @__PURE__ */ gr(), r = /* @__PURE__ */ Ht(), i = r.mkdirs, o = r.mkdirsSync, s = /* @__PURE__ */ c0(), a = s.symlinkPaths, c = s.symlinkPathsSync, d = /* @__PURE__ */ l0(), l = d.symlinkType, f = d.symlinkTypeSync, u = $n().pathExists, { areIdentical: p } = /* @__PURE__ */ yr();
  function g(E, T, A, D) {
    D = typeof A == "function" ? A : D, A = typeof A == "function" ? !1 : A, n.lstat(T, (w, b) => {
      !w && b.isSymbolicLink() ? Promise.all([
        n.stat(E),
        n.stat(T)
      ]).then(([_, v]) => {
        if (p(_, v)) return D(null);
        y(E, T, A, D);
      }) : y(E, T, A, D);
    });
  }
  function y(E, T, A, D) {
    a(E, T, (w, b) => {
      if (w) return D(w);
      E = b.toDst, l(b.toCwd, A, (_, v) => {
        if (_) return D(_);
        const P = t.dirname(T);
        u(P, (C, U) => {
          if (C) return D(C);
          if (U) return n.symlink(E, T, v, D);
          i(P, (F) => {
            if (F) return D(F);
            n.symlink(E, T, v, D);
          });
        });
      });
    });
  }
  function m(E, T, A) {
    let D;
    try {
      D = n.lstatSync(T);
    } catch {
    }
    if (D && D.isSymbolicLink()) {
      const v = n.statSync(E), P = n.statSync(T);
      if (p(v, P)) return;
    }
    const w = c(E, T);
    E = w.toDst, A = f(w.toCwd, A);
    const b = t.dirname(T);
    return n.existsSync(b) || o(b), n.symlinkSync(E, T, A);
  }
  return Qo = {
    createSymlink: e(g),
    createSymlinkSync: m
  }, Qo;
}
var Zo, Dd;
function d0() {
  if (Dd) return Zo;
  Dd = 1;
  const { createFile: e, createFileSync: t } = /* @__PURE__ */ o0(), { createLink: n, createLinkSync: r } = /* @__PURE__ */ a0(), { createSymlink: i, createSymlinkSync: o } = /* @__PURE__ */ u0();
  return Zo = {
    // file
    createFile: e,
    createFileSync: t,
    ensureFile: e,
    ensureFileSync: t,
    // link
    createLink: n,
    createLinkSync: r,
    ensureLink: n,
    ensureLinkSync: r,
    // symlink
    createSymlink: i,
    createSymlinkSync: o,
    ensureSymlink: i,
    ensureSymlinkSync: o
  }, Zo;
}
var ea, xd;
function vl() {
  if (xd) return ea;
  xd = 1;
  function e(n, { EOL: r = `
`, finalEOL: i = !0, replacer: o = null, spaces: s } = {}) {
    const a = i ? r : "";
    return JSON.stringify(n, o, s).replace(/\n/g, r) + a;
  }
  function t(n) {
    return Buffer.isBuffer(n) && (n = n.toString("utf8")), n.replace(/^\uFEFF/, "");
  }
  return ea = { stringify: e, stripBom: t }, ea;
}
var ta, Nd;
function f0() {
  if (Nd) return ta;
  Nd = 1;
  let e;
  try {
    e = wt();
  } catch {
    e = ge;
  }
  const t = Ct(), { stringify: n, stripBom: r } = vl();
  async function i(l, f = {}) {
    typeof f == "string" && (f = { encoding: f });
    const u = f.fs || e, p = "throws" in f ? f.throws : !0;
    let g = await t.fromCallback(u.readFile)(l, f);
    g = r(g);
    let y;
    try {
      y = JSON.parse(g, f ? f.reviver : null);
    } catch (m) {
      if (p)
        throw m.message = `${l}: ${m.message}`, m;
      return null;
    }
    return y;
  }
  const o = t.fromPromise(i);
  function s(l, f = {}) {
    typeof f == "string" && (f = { encoding: f });
    const u = f.fs || e, p = "throws" in f ? f.throws : !0;
    try {
      let g = u.readFileSync(l, f);
      return g = r(g), JSON.parse(g, f.reviver);
    } catch (g) {
      if (p)
        throw g.message = `${l}: ${g.message}`, g;
      return null;
    }
  }
  async function a(l, f, u = {}) {
    const p = u.fs || e, g = n(f, u);
    await t.fromCallback(p.writeFile)(l, g, u);
  }
  const c = t.fromPromise(a);
  function d(l, f, u = {}) {
    const p = u.fs || e, g = n(f, u);
    return p.writeFileSync(l, g, u);
  }
  return ta = {
    readFile: o,
    readFileSync: s,
    writeFile: c,
    writeFileSync: d
  }, ta;
}
var na, Od;
function h0() {
  if (Od) return na;
  Od = 1;
  const e = f0();
  return na = {
    // jsonfile exports
    readJson: e.readFile,
    readJsonSync: e.readFileSync,
    writeJson: e.writeFile,
    writeJsonSync: e.writeFileSync
  }, na;
}
var ra, Ld;
function wl() {
  if (Ld) return ra;
  Ld = 1;
  const e = Ct().fromCallback, t = wt(), n = z, r = /* @__PURE__ */ Ht(), i = $n().pathExists;
  function o(a, c, d, l) {
    typeof d == "function" && (l = d, d = "utf8");
    const f = n.dirname(a);
    i(f, (u, p) => {
      if (u) return l(u);
      if (p) return t.writeFile(a, c, d, l);
      r.mkdirs(f, (g) => {
        if (g) return l(g);
        t.writeFile(a, c, d, l);
      });
    });
  }
  function s(a, ...c) {
    const d = n.dirname(a);
    if (t.existsSync(d))
      return t.writeFileSync(a, ...c);
    r.mkdirsSync(d), t.writeFileSync(a, ...c);
  }
  return ra = {
    outputFile: e(o),
    outputFileSync: s
  }, ra;
}
var ia, kd;
function p0() {
  if (kd) return ia;
  kd = 1;
  const { stringify: e } = vl(), { outputFile: t } = /* @__PURE__ */ wl();
  async function n(r, i, o = {}) {
    const s = e(i, o);
    await t(r, s, o);
  }
  return ia = n, ia;
}
var sa, Fd;
function m0() {
  if (Fd) return sa;
  Fd = 1;
  const { stringify: e } = vl(), { outputFileSync: t } = /* @__PURE__ */ wl();
  function n(r, i, o) {
    const s = e(i, o);
    t(r, s, o);
  }
  return sa = n, sa;
}
var oa, Ud;
function g0() {
  if (Ud) return oa;
  Ud = 1;
  const e = Ct().fromPromise, t = /* @__PURE__ */ h0();
  return t.outputJson = e(/* @__PURE__ */ p0()), t.outputJsonSync = /* @__PURE__ */ m0(), t.outputJSON = t.outputJson, t.outputJSONSync = t.outputJsonSync, t.writeJSON = t.writeJson, t.writeJSONSync = t.writeJsonSync, t.readJSON = t.readJson, t.readJSONSync = t.readJsonSync, oa = t, oa;
}
var aa, Md;
function y0() {
  if (Md) return aa;
  Md = 1;
  const e = wt(), t = z, n = yl().copy, r = Ys().remove, i = Ht().mkdirp, o = $n().pathExists, s = /* @__PURE__ */ yr();
  function a(u, p, g, y) {
    typeof g == "function" && (y = g, g = {}), g = g || {};
    const m = g.overwrite || g.clobber || !1;
    s.checkPaths(u, p, "move", g, (E, T) => {
      if (E) return y(E);
      const { srcStat: A, isChangingCase: D = !1 } = T;
      s.checkParentPaths(u, A, p, "move", (w) => {
        if (w) return y(w);
        if (c(p)) return d(u, p, m, D, y);
        i(t.dirname(p), (b) => b ? y(b) : d(u, p, m, D, y));
      });
    });
  }
  function c(u) {
    const p = t.dirname(u);
    return t.parse(p).root === p;
  }
  function d(u, p, g, y, m) {
    if (y) return l(u, p, g, m);
    if (g)
      return r(p, (E) => E ? m(E) : l(u, p, g, m));
    o(p, (E, T) => E ? m(E) : T ? m(new Error("dest already exists.")) : l(u, p, g, m));
  }
  function l(u, p, g, y) {
    e.rename(u, p, (m) => m ? m.code !== "EXDEV" ? y(m) : f(u, p, g, y) : y());
  }
  function f(u, p, g, y) {
    n(u, p, {
      overwrite: g,
      errorOnExist: !0
    }, (E) => E ? y(E) : r(u, y));
  }
  return aa = a, aa;
}
var ca, Bd;
function v0() {
  if (Bd) return ca;
  Bd = 1;
  const e = wt(), t = z, n = yl().copySync, r = Ys().removeSync, i = Ht().mkdirpSync, o = /* @__PURE__ */ yr();
  function s(f, u, p) {
    p = p || {};
    const g = p.overwrite || p.clobber || !1, { srcStat: y, isChangingCase: m = !1 } = o.checkPathsSync(f, u, "move", p);
    return o.checkParentPathsSync(f, y, u, "move"), a(u) || i(t.dirname(u)), c(f, u, g, m);
  }
  function a(f) {
    const u = t.dirname(f);
    return t.parse(u).root === u;
  }
  function c(f, u, p, g) {
    if (g) return d(f, u, p);
    if (p)
      return r(u), d(f, u, p);
    if (e.existsSync(u)) throw new Error("dest already exists.");
    return d(f, u, p);
  }
  function d(f, u, p) {
    try {
      e.renameSync(f, u);
    } catch (g) {
      if (g.code !== "EXDEV") throw g;
      return l(f, u, p);
    }
  }
  function l(f, u, p) {
    return n(f, u, {
      overwrite: p,
      errorOnExist: !0
    }), r(f);
  }
  return ca = s, ca;
}
var la, $d;
function w0() {
  if ($d) return la;
  $d = 1;
  const e = Ct().fromCallback;
  return la = {
    move: e(/* @__PURE__ */ y0()),
    moveSync: /* @__PURE__ */ v0()
  }, la;
}
var ua, qd;
function En() {
  return qd || (qd = 1, ua = {
    // Export promiseified graceful-fs:
    .../* @__PURE__ */ gr(),
    // Export extra methods:
    .../* @__PURE__ */ yl(),
    .../* @__PURE__ */ s0(),
    .../* @__PURE__ */ d0(),
    .../* @__PURE__ */ g0(),
    .../* @__PURE__ */ Ht(),
    .../* @__PURE__ */ w0(),
    .../* @__PURE__ */ wl(),
    .../* @__PURE__ */ $n(),
    .../* @__PURE__ */ Ys()
  }), ua;
}
var Mr = {}, Dn = {}, da = {}, xn = {}, Wd;
function El() {
  if (Wd) return xn;
  Wd = 1, Object.defineProperty(xn, "__esModule", { value: !0 }), xn.CancellationError = xn.CancellationToken = void 0;
  const e = ks;
  let t = class extends e.EventEmitter {
    get cancelled() {
      return this._cancelled || this._parent != null && this._parent.cancelled;
    }
    set parent(i) {
      this.removeParentCancelHandler(), this._parent = i, this.parentCancelHandler = () => this.cancel(), this._parent.onCancel(this.parentCancelHandler);
    }
    // babel cannot compile ... correctly for super calls
    constructor(i) {
      super(), this.parentCancelHandler = null, this._parent = null, this._cancelled = !1, i != null && (this.parent = i);
    }
    cancel() {
      this._cancelled = !0, this.emit("cancel");
    }
    onCancel(i) {
      this.cancelled ? i() : this.once("cancel", i);
    }
    createPromise(i) {
      if (this.cancelled)
        return Promise.reject(new n());
      const o = () => {
        if (s != null)
          try {
            this.removeListener("cancel", s), s = null;
          } catch {
          }
      };
      let s = null;
      return new Promise((a, c) => {
        let d = null;
        if (s = () => {
          try {
            d != null && (d(), d = null);
          } finally {
            c(new n());
          }
        }, this.cancelled) {
          s();
          return;
        }
        this.onCancel(s), i(a, c, (l) => {
          d = l;
        });
      }).then((a) => (o(), a)).catch((a) => {
        throw o(), a;
      });
    }
    removeParentCancelHandler() {
      const i = this._parent;
      i != null && this.parentCancelHandler != null && (i.removeListener("cancel", this.parentCancelHandler), this.parentCancelHandler = null);
    }
    dispose() {
      try {
        this.removeParentCancelHandler();
      } finally {
        this.removeAllListeners(), this._parent = null;
      }
    }
  };
  xn.CancellationToken = t;
  class n extends Error {
    constructor() {
      super("cancelled");
    }
  }
  return xn.CancellationError = n, xn;
}
var Xi = {}, Hd;
function Xs() {
  if (Hd) return Xi;
  Hd = 1, Object.defineProperty(Xi, "__esModule", { value: !0 }), Xi.newError = e;
  function e(t, n) {
    const r = new Error(t);
    return r.code = n, r;
  }
  return Xi;
}
var at = {}, Ji = { exports: {} }, Qi = { exports: {} }, fa, jd;
function E0() {
  if (jd) return fa;
  jd = 1;
  var e = 1e3, t = e * 60, n = t * 60, r = n * 24, i = r * 7, o = r * 365.25;
  fa = function(l, f) {
    f = f || {};
    var u = typeof l;
    if (u === "string" && l.length > 0)
      return s(l);
    if (u === "number" && isFinite(l))
      return f.long ? c(l) : a(l);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(l)
    );
  };
  function s(l) {
    if (l = String(l), !(l.length > 100)) {
      var f = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        l
      );
      if (f) {
        var u = parseFloat(f[1]), p = (f[2] || "ms").toLowerCase();
        switch (p) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return u * o;
          case "weeks":
          case "week":
          case "w":
            return u * i;
          case "days":
          case "day":
          case "d":
            return u * r;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return u * n;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return u * t;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return u * e;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return u;
          default:
            return;
        }
      }
    }
  }
  function a(l) {
    var f = Math.abs(l);
    return f >= r ? Math.round(l / r) + "d" : f >= n ? Math.round(l / n) + "h" : f >= t ? Math.round(l / t) + "m" : f >= e ? Math.round(l / e) + "s" : l + "ms";
  }
  function c(l) {
    var f = Math.abs(l);
    return f >= r ? d(l, f, r, "day") : f >= n ? d(l, f, n, "hour") : f >= t ? d(l, f, t, "minute") : f >= e ? d(l, f, e, "second") : l + " ms";
  }
  function d(l, f, u, p) {
    var g = f >= u * 1.5;
    return Math.round(l / u) + " " + p + (g ? "s" : "");
  }
  return fa;
}
var ha, Gd;
function Fm() {
  if (Gd) return ha;
  Gd = 1;
  function e(t) {
    r.debug = r, r.default = r, r.coerce = d, r.disable = a, r.enable = o, r.enabled = c, r.humanize = E0(), r.destroy = l, Object.keys(t).forEach((f) => {
      r[f] = t[f];
    }), r.names = [], r.skips = [], r.formatters = {};
    function n(f) {
      let u = 0;
      for (let p = 0; p < f.length; p++)
        u = (u << 5) - u + f.charCodeAt(p), u |= 0;
      return r.colors[Math.abs(u) % r.colors.length];
    }
    r.selectColor = n;
    function r(f) {
      let u, p = null, g, y;
      function m(...E) {
        if (!m.enabled)
          return;
        const T = m, A = Number(/* @__PURE__ */ new Date()), D = A - (u || A);
        T.diff = D, T.prev = u, T.curr = A, u = A, E[0] = r.coerce(E[0]), typeof E[0] != "string" && E.unshift("%O");
        let w = 0;
        E[0] = E[0].replace(/%([a-zA-Z%])/g, (_, v) => {
          if (_ === "%%")
            return "%";
          w++;
          const P = r.formatters[v];
          if (typeof P == "function") {
            const C = E[w];
            _ = P.call(T, C), E.splice(w, 1), w--;
          }
          return _;
        }), r.formatArgs.call(T, E), (T.log || r.log).apply(T, E);
      }
      return m.namespace = f, m.useColors = r.useColors(), m.color = r.selectColor(f), m.extend = i, m.destroy = r.destroy, Object.defineProperty(m, "enabled", {
        enumerable: !0,
        configurable: !1,
        get: () => p !== null ? p : (g !== r.namespaces && (g = r.namespaces, y = r.enabled(f)), y),
        set: (E) => {
          p = E;
        }
      }), typeof r.init == "function" && r.init(m), m;
    }
    function i(f, u) {
      const p = r(this.namespace + (typeof u > "u" ? ":" : u) + f);
      return p.log = this.log, p;
    }
    function o(f) {
      r.save(f), r.namespaces = f, r.names = [], r.skips = [];
      const u = (typeof f == "string" ? f : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
      for (const p of u)
        p[0] === "-" ? r.skips.push(p.slice(1)) : r.names.push(p);
    }
    function s(f, u) {
      let p = 0, g = 0, y = -1, m = 0;
      for (; p < f.length; )
        if (g < u.length && (u[g] === f[p] || u[g] === "*"))
          u[g] === "*" ? (y = g, m = p, g++) : (p++, g++);
        else if (y !== -1)
          g = y + 1, m++, p = m;
        else
          return !1;
      for (; g < u.length && u[g] === "*"; )
        g++;
      return g === u.length;
    }
    function a() {
      const f = [
        ...r.names,
        ...r.skips.map((u) => "-" + u)
      ].join(",");
      return r.enable(""), f;
    }
    function c(f) {
      for (const u of r.skips)
        if (s(f, u))
          return !1;
      for (const u of r.names)
        if (s(f, u))
          return !0;
      return !1;
    }
    function d(f) {
      return f instanceof Error ? f.stack || f.message : f;
    }
    function l() {
      console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    }
    return r.enable(r.load()), r;
  }
  return ha = e, ha;
}
var zd;
function _0() {
  return zd || (zd = 1, (function(e, t) {
    t.formatArgs = r, t.save = i, t.load = o, t.useColors = n, t.storage = s(), t.destroy = /* @__PURE__ */ (() => {
      let c = !1;
      return () => {
        c || (c = !0, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."));
      };
    })(), t.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function n() {
      if (typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs))
        return !0;
      if (typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/))
        return !1;
      let c;
      return typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && (c = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(c[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function r(c) {
      if (c[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + c[0] + (this.useColors ? "%c " : " ") + "+" + e.exports.humanize(this.diff), !this.useColors)
        return;
      const d = "color: " + this.color;
      c.splice(1, 0, d, "color: inherit");
      let l = 0, f = 0;
      c[0].replace(/%[a-zA-Z%]/g, (u) => {
        u !== "%%" && (l++, u === "%c" && (f = l));
      }), c.splice(f, 0, d);
    }
    t.log = console.debug || console.log || (() => {
    });
    function i(c) {
      try {
        c ? t.storage.setItem("debug", c) : t.storage.removeItem("debug");
      } catch {
      }
    }
    function o() {
      let c;
      try {
        c = t.storage.getItem("debug") || t.storage.getItem("DEBUG");
      } catch {
      }
      return !c && typeof process < "u" && "env" in process && (c = process.env.DEBUG), c;
    }
    function s() {
      try {
        return localStorage;
      } catch {
      }
    }
    e.exports = Fm()(t);
    const { formatters: a } = e.exports;
    a.j = function(c) {
      try {
        return JSON.stringify(c);
      } catch (d) {
        return "[UnexpectedJSONParseError]: " + d.message;
      }
    };
  })(Qi, Qi.exports)), Qi.exports;
}
var Zi = { exports: {} }, pa, Vd;
function b0() {
  return Vd || (Vd = 1, pa = (e, t = process.argv) => {
    const n = e.startsWith("-") ? "" : e.length === 1 ? "-" : "--", r = t.indexOf(n + e), i = t.indexOf("--");
    return r !== -1 && (i === -1 || r < i);
  }), pa;
}
var ma, Kd;
function S0() {
  if (Kd) return ma;
  Kd = 1;
  const e = Ei, t = Cp, n = b0(), { env: r } = process;
  let i;
  n("no-color") || n("no-colors") || n("color=false") || n("color=never") ? i = 0 : (n("color") || n("colors") || n("color=true") || n("color=always")) && (i = 1);
  function o() {
    if ("FORCE_COLOR" in r)
      return r.FORCE_COLOR === "true" ? 1 : r.FORCE_COLOR === "false" ? 0 : r.FORCE_COLOR.length === 0 ? 1 : Math.min(Number.parseInt(r.FORCE_COLOR, 10), 3);
  }
  function s(d) {
    return d === 0 ? !1 : {
      level: d,
      hasBasic: !0,
      has256: d >= 2,
      has16m: d >= 3
    };
  }
  function a(d, { streamIsTTY: l, sniffFlags: f = !0 } = {}) {
    const u = o();
    u !== void 0 && (i = u);
    const p = f ? i : u;
    if (p === 0)
      return 0;
    if (f) {
      if (n("color=16m") || n("color=full") || n("color=truecolor"))
        return 3;
      if (n("color=256"))
        return 2;
    }
    if (d && !l && p === void 0)
      return 0;
    const g = p || 0;
    if (r.TERM === "dumb")
      return g;
    if (process.platform === "win32") {
      const y = e.release().split(".");
      return Number(y[0]) >= 10 && Number(y[2]) >= 10586 ? Number(y[2]) >= 14931 ? 3 : 2 : 1;
    }
    if ("CI" in r)
      return ["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE", "DRONE"].some((y) => y in r) || r.CI_NAME === "codeship" ? 1 : g;
    if ("TEAMCITY_VERSION" in r)
      return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(r.TEAMCITY_VERSION) ? 1 : 0;
    if (r.COLORTERM === "truecolor")
      return 3;
    if ("TERM_PROGRAM" in r) {
      const y = Number.parseInt((r.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
      switch (r.TERM_PROGRAM) {
        case "iTerm.app":
          return y >= 3 ? 3 : 2;
        case "Apple_Terminal":
          return 2;
      }
    }
    return /-256(color)?$/i.test(r.TERM) ? 2 : /^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(r.TERM) || "COLORTERM" in r ? 1 : g;
  }
  function c(d, l = {}) {
    const f = a(d, {
      streamIsTTY: d && d.isTTY,
      ...l
    });
    return s(f);
  }
  return ma = {
    supportsColor: c,
    stdout: c({ isTTY: t.isatty(1) }),
    stderr: c({ isTTY: t.isatty(2) })
  }, ma;
}
var Yd;
function C0() {
  return Yd || (Yd = 1, (function(e, t) {
    const n = Cp, r = Xc;
    t.init = l, t.log = a, t.formatArgs = o, t.save = c, t.load = d, t.useColors = i, t.destroy = r.deprecate(
      () => {
      },
      "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
    ), t.colors = [6, 2, 3, 4, 5, 1];
    try {
      const u = S0();
      u && (u.stderr || u).level >= 2 && (t.colors = [
        20,
        21,
        26,
        27,
        32,
        33,
        38,
        39,
        40,
        41,
        42,
        43,
        44,
        45,
        56,
        57,
        62,
        63,
        68,
        69,
        74,
        75,
        76,
        77,
        78,
        79,
        80,
        81,
        92,
        93,
        98,
        99,
        112,
        113,
        128,
        129,
        134,
        135,
        148,
        149,
        160,
        161,
        162,
        163,
        164,
        165,
        166,
        167,
        168,
        169,
        170,
        171,
        172,
        173,
        178,
        179,
        184,
        185,
        196,
        197,
        198,
        199,
        200,
        201,
        202,
        203,
        204,
        205,
        206,
        207,
        208,
        209,
        214,
        215,
        220,
        221
      ]);
    } catch {
    }
    t.inspectOpts = Object.keys(process.env).filter((u) => /^debug_/i.test(u)).reduce((u, p) => {
      const g = p.substring(6).toLowerCase().replace(/_([a-z])/g, (m, E) => E.toUpperCase());
      let y = process.env[p];
      return /^(yes|on|true|enabled)$/i.test(y) ? y = !0 : /^(no|off|false|disabled)$/i.test(y) ? y = !1 : y === "null" ? y = null : y = Number(y), u[g] = y, u;
    }, {});
    function i() {
      return "colors" in t.inspectOpts ? !!t.inspectOpts.colors : n.isatty(process.stderr.fd);
    }
    function o(u) {
      const { namespace: p, useColors: g } = this;
      if (g) {
        const y = this.color, m = "\x1B[3" + (y < 8 ? y : "8;5;" + y), E = `  ${m};1m${p} \x1B[0m`;
        u[0] = E + u[0].split(`
`).join(`
` + E), u.push(m + "m+" + e.exports.humanize(this.diff) + "\x1B[0m");
      } else
        u[0] = s() + p + " " + u[0];
    }
    function s() {
      return t.inspectOpts.hideDate ? "" : (/* @__PURE__ */ new Date()).toISOString() + " ";
    }
    function a(...u) {
      return process.stderr.write(r.formatWithOptions(t.inspectOpts, ...u) + `
`);
    }
    function c(u) {
      u ? process.env.DEBUG = u : delete process.env.DEBUG;
    }
    function d() {
      return process.env.DEBUG;
    }
    function l(u) {
      u.inspectOpts = {};
      const p = Object.keys(t.inspectOpts);
      for (let g = 0; g < p.length; g++)
        u.inspectOpts[p[g]] = t.inspectOpts[p[g]];
    }
    e.exports = Fm()(t);
    const { formatters: f } = e.exports;
    f.o = function(u) {
      return this.inspectOpts.colors = this.useColors, r.inspect(u, this.inspectOpts).split(`
`).map((p) => p.trim()).join(" ");
    }, f.O = function(u) {
      return this.inspectOpts.colors = this.useColors, r.inspect(u, this.inspectOpts);
    };
  })(Zi, Zi.exports)), Zi.exports;
}
var Xd;
function T0() {
  return Xd || (Xd = 1, typeof process > "u" || process.type === "renderer" || process.browser === !0 || process.__nwjs ? Ji.exports = _0() : Ji.exports = C0()), Ji.exports;
}
var Br = {}, Jd;
function Um() {
  if (Jd) return Br;
  Jd = 1, Object.defineProperty(Br, "__esModule", { value: !0 }), Br.ProgressCallbackTransform = void 0;
  const e = Wt;
  let t = class extends e.Transform {
    constructor(r, i, o) {
      super(), this.total = r, this.cancellationToken = i, this.onProgress = o, this.start = Date.now(), this.transferred = 0, this.delta = 0, this.nextUpdate = this.start + 1e3;
    }
    _transform(r, i, o) {
      if (this.cancellationToken.cancelled) {
        o(new Error("cancelled"), null);
        return;
      }
      this.transferred += r.length, this.delta += r.length;
      const s = Date.now();
      s >= this.nextUpdate && this.transferred !== this.total && (this.nextUpdate = s + 1e3, this.onProgress({
        total: this.total,
        delta: this.delta,
        transferred: this.transferred,
        percent: this.transferred / this.total * 100,
        bytesPerSecond: Math.round(this.transferred / ((s - this.start) / 1e3))
      }), this.delta = 0), o(null, r);
    }
    _flush(r) {
      if (this.cancellationToken.cancelled) {
        r(new Error("cancelled"));
        return;
      }
      this.onProgress({
        total: this.total,
        delta: this.delta,
        transferred: this.total,
        percent: 100,
        bytesPerSecond: Math.round(this.transferred / ((Date.now() - this.start) / 1e3))
      }), this.delta = 0, r(null);
    }
  };
  return Br.ProgressCallbackTransform = t, Br;
}
var Qd;
function R0() {
  if (Qd) return at;
  Qd = 1, Object.defineProperty(at, "__esModule", { value: !0 }), at.DigestTransform = at.HttpExecutor = at.HttpError = void 0, at.createHttpError = d, at.parseJson = u, at.configureRequestOptionsFromUrl = y, at.configureRequestUrl = m, at.safeGetHeader = A, at.configureRequestOptions = w, at.safeStringifyJson = b;
  const e = St, t = T0(), n = ge, r = Wt, i = nn, o = El(), s = Xs(), a = Um(), c = (0, t.default)("electron-builder");
  function d(_, v = null) {
    return new f(_.statusCode || -1, `${_.statusCode} ${_.statusMessage}` + (v == null ? "" : `
` + JSON.stringify(v, null, "  ")) + `
Headers: ` + b(_.headers), v);
  }
  const l = /* @__PURE__ */ new Map([
    [429, "Too many requests"],
    [400, "Bad request"],
    [403, "Forbidden"],
    [404, "Not found"],
    [405, "Method not allowed"],
    [406, "Not acceptable"],
    [408, "Request timeout"],
    [413, "Request entity too large"],
    [500, "Internal server error"],
    [502, "Bad gateway"],
    [503, "Service unavailable"],
    [504, "Gateway timeout"],
    [505, "HTTP version not supported"]
  ]);
  class f extends Error {
    constructor(v, P = `HTTP error: ${l.get(v) || v}`, C = null) {
      super(P), this.statusCode = v, this.description = C, this.name = "HttpError", this.code = `HTTP_ERROR_${v}`;
    }
    isServerError() {
      return this.statusCode >= 500 && this.statusCode <= 599;
    }
  }
  at.HttpError = f;
  function u(_) {
    return _.then((v) => v == null || v.length === 0 ? null : JSON.parse(v));
  }
  class p {
    constructor() {
      this.maxRedirects = 10;
    }
    request(v, P = new o.CancellationToken(), C) {
      w(v);
      const U = C == null ? void 0 : JSON.stringify(C), F = U ? Buffer.from(U) : void 0;
      if (F != null) {
        c(U);
        const { headers: M, ...N } = v;
        v = {
          method: "post",
          headers: {
            "Content-Type": "application/json",
            "Content-Length": F.length,
            ...M
          },
          ...N
        };
      }
      return this.doApiRequest(v, P, (M) => M.end(F));
    }
    doApiRequest(v, P, C, U = 0) {
      return c.enabled && c(`Request: ${b(v)}`), P.createPromise((F, M, N) => {
        const k = this.createRequest(v, (B) => {
          try {
            this.handleResponse(B, v, P, F, M, U, C);
          } catch (O) {
            M(O);
          }
        });
        this.addErrorAndTimeoutHandlers(k, M, v.timeout), this.addRedirectHandlers(k, v, M, U, (B) => {
          this.doApiRequest(B, P, C, U).then(F).catch(M);
        }), C(k, M), N(() => k.abort());
      });
    }
    // noinspection JSUnusedLocalSymbols
    // eslint-disable-next-line
    addRedirectHandlers(v, P, C, U, F) {
    }
    addErrorAndTimeoutHandlers(v, P, C = 60 * 1e3) {
      this.addTimeOutHandler(v, P, C), v.on("error", P), v.on("aborted", () => {
        P(new Error("Request has been aborted by the server"));
      });
    }
    handleResponse(v, P, C, U, F, M, N) {
      var k;
      if (c.enabled && c(`Response: ${v.statusCode} ${v.statusMessage}, request options: ${b(P)}`), v.statusCode === 404) {
        F(d(v, `method: ${P.method || "GET"} url: ${P.protocol || "https:"}//${P.hostname}${P.port ? `:${P.port}` : ""}${P.path}

Please double check that your authentication token is correct. Due to security reasons, actual status maybe not reported, but 404.
`));
        return;
      } else if (v.statusCode === 204) {
        U();
        return;
      }
      const B = (k = v.statusCode) !== null && k !== void 0 ? k : 0, O = B >= 300 && B < 400, G = A(v, "location");
      if (O && G != null) {
        if (M > this.maxRedirects) {
          F(this.createMaxRedirectError());
          return;
        }
        this.doApiRequest(p.prepareRedirectUrlOptions(G, P), C, N, M).then(U).catch(F);
        return;
      }
      v.setEncoding("utf8");
      let Y = "";
      v.on("error", F), v.on("data", (se) => Y += se), v.on("end", () => {
        try {
          if (v.statusCode != null && v.statusCode >= 400) {
            const se = A(v, "content-type"), Ee = se != null && (Array.isArray(se) ? se.find((re) => re.includes("json")) != null : se.includes("json"));
            F(d(v, `method: ${P.method || "GET"} url: ${P.protocol || "https:"}//${P.hostname}${P.port ? `:${P.port}` : ""}${P.path}

          Data:
          ${Ee ? JSON.stringify(JSON.parse(Y)) : Y}
          `));
          } else
            U(Y.length === 0 ? null : Y);
        } catch (se) {
          F(se);
        }
      });
    }
    async downloadToBuffer(v, P) {
      return await P.cancellationToken.createPromise((C, U, F) => {
        const M = [], N = {
          headers: P.headers || void 0,
          // because PrivateGitHubProvider requires HttpExecutor.prepareRedirectUrlOptions logic, so, we need to redirect manually
          redirect: "manual"
        };
        m(v, N), w(N), this.doDownload(N, {
          destination: null,
          options: P,
          onCancel: F,
          callback: (k) => {
            k == null ? C(Buffer.concat(M)) : U(k);
          },
          responseHandler: (k, B) => {
            let O = 0;
            k.on("data", (G) => {
              if (O += G.length, O > 524288e3) {
                B(new Error("Maximum allowed size is 500 MB"));
                return;
              }
              M.push(G);
            }), k.on("end", () => {
              B(null);
            });
          }
        }, 0);
      });
    }
    doDownload(v, P, C) {
      const U = this.createRequest(v, (F) => {
        if (F.statusCode >= 400) {
          P.callback(new Error(`Cannot download "${v.protocol || "https:"}//${v.hostname}${v.path}", status ${F.statusCode}: ${F.statusMessage}`));
          return;
        }
        F.on("error", P.callback);
        const M = A(F, "location");
        if (M != null) {
          C < this.maxRedirects ? this.doDownload(p.prepareRedirectUrlOptions(M, v), P, C++) : P.callback(this.createMaxRedirectError());
          return;
        }
        P.responseHandler == null ? D(P, F) : P.responseHandler(F, P.callback);
      });
      this.addErrorAndTimeoutHandlers(U, P.callback, v.timeout), this.addRedirectHandlers(U, v, P.callback, C, (F) => {
        this.doDownload(F, P, C++);
      }), U.end();
    }
    createMaxRedirectError() {
      return new Error(`Too many redirects (> ${this.maxRedirects})`);
    }
    addTimeOutHandler(v, P, C) {
      v.on("socket", (U) => {
        U.setTimeout(C, () => {
          v.abort(), P(new Error("Request timed out"));
        });
      });
    }
    static prepareRedirectUrlOptions(v, P) {
      const C = y(v, { ...P }), U = C.headers;
      if (U != null && U.authorization) {
        const F = p.reconstructOriginalUrl(P), M = g(v, P);
        p.isCrossOriginRedirect(F, M) && (c.enabled && c(`Given the cross-origin redirect (from ${F.host} to ${M.host}), the Authorization header will be stripped out.`), delete U.authorization);
      }
      return C;
    }
    static reconstructOriginalUrl(v) {
      const P = v.protocol || "https:";
      if (!v.hostname)
        throw new Error("Missing hostname in request options");
      const C = v.hostname, U = v.port ? `:${v.port}` : "", F = v.path || "/";
      return new i.URL(`${P}//${C}${U}${F}`);
    }
    static isCrossOriginRedirect(v, P) {
      if (v.hostname.toLowerCase() !== P.hostname.toLowerCase())
        return !0;
      if (v.protocol === "http:" && // This can be replaced with `!originalUrl.port`, but for the sake of clarity.
      ["80", ""].includes(v.port) && P.protocol === "https:" && // This can be replaced with `!redirectUrl.port`, but for the sake of clarity.
      ["443", ""].includes(P.port))
        return !1;
      if (v.protocol !== P.protocol)
        return !0;
      const C = v.port, U = P.port;
      return C !== U;
    }
    static retryOnServerError(v, P = 3) {
      for (let C = 0; ; C++)
        try {
          return v();
        } catch (U) {
          if (C < P && (U instanceof f && U.isServerError() || U.code === "EPIPE"))
            continue;
          throw U;
        }
    }
  }
  at.HttpExecutor = p;
  function g(_, v) {
    try {
      return new i.URL(_);
    } catch {
      const P = v.hostname, C = v.protocol || "https:", U = v.port ? `:${v.port}` : "", F = `${C}//${P}${U}`;
      return new i.URL(_, F);
    }
  }
  function y(_, v) {
    const P = w(v), C = g(_, v);
    return m(C, P), P;
  }
  function m(_, v) {
    v.protocol = _.protocol, v.hostname = _.hostname, _.port ? v.port = _.port : v.port && delete v.port, v.path = _.pathname + _.search;
  }
  class E extends r.Transform {
    // noinspection JSUnusedGlobalSymbols
    get actual() {
      return this._actual;
    }
    constructor(v, P = "sha512", C = "base64") {
      super(), this.expected = v, this.algorithm = P, this.encoding = C, this._actual = null, this.isValidateOnEnd = !0, this.digester = (0, e.createHash)(P);
    }
    // noinspection JSUnusedGlobalSymbols
    _transform(v, P, C) {
      this.digester.update(v), C(null, v);
    }
    // noinspection JSUnusedGlobalSymbols
    _flush(v) {
      if (this._actual = this.digester.digest(this.encoding), this.isValidateOnEnd)
        try {
          this.validate();
        } catch (P) {
          v(P);
          return;
        }
      v(null);
    }
    validate() {
      if (this._actual == null)
        throw (0, s.newError)("Not finished yet", "ERR_STREAM_NOT_FINISHED");
      if (this._actual !== this.expected)
        throw (0, s.newError)(`${this.algorithm} checksum mismatch, expected ${this.expected}, got ${this._actual}`, "ERR_CHECKSUM_MISMATCH");
      return null;
    }
  }
  at.DigestTransform = E;
  function T(_, v, P) {
    return _ != null && v != null && _ !== v ? (P(new Error(`checksum mismatch: expected ${v} but got ${_} (X-Checksum-Sha2 header)`)), !1) : !0;
  }
  function A(_, v) {
    const P = _.headers[v];
    return P == null ? null : Array.isArray(P) ? P.length === 0 ? null : P[P.length - 1] : P;
  }
  function D(_, v) {
    if (!T(A(v, "X-Checksum-Sha2"), _.options.sha2, _.callback))
      return;
    const P = [];
    if (_.options.onProgress != null) {
      const M = A(v, "content-length");
      M != null && P.push(new a.ProgressCallbackTransform(parseInt(M, 10), _.options.cancellationToken, _.options.onProgress));
    }
    const C = _.options.sha512;
    C != null ? P.push(new E(C, "sha512", C.length === 128 && !C.includes("+") && !C.includes("Z") && !C.includes("=") ? "hex" : "base64")) : _.options.sha2 != null && P.push(new E(_.options.sha2, "sha256", "hex"));
    const U = (0, n.createWriteStream)(_.destination);
    P.push(U);
    let F = v;
    for (const M of P)
      M.on("error", (N) => {
        U.close(), _.options.cancellationToken.cancelled || _.callback(N);
      }), F = F.pipe(M);
    U.on("finish", () => {
      U.close(_.callback);
    });
  }
  function w(_, v, P) {
    P != null && (_.method = P), _.headers = { ..._.headers };
    const C = _.headers;
    return v != null && (C.authorization = v.startsWith("Basic") || v.startsWith("Bearer") ? v : `token ${v}`), C["User-Agent"] == null && (C["User-Agent"] = "electron-builder"), (P == null || P === "GET" || C["Cache-Control"] == null) && (C["Cache-Control"] = "no-cache"), _.protocol == null && process.versions.electron != null && (_.protocol = "https:"), _;
  }
  function b(_, v) {
    return JSON.stringify(_, (P, C) => P.endsWith("Authorization") || P.endsWith("authorization") || P.endsWith("Password") || P.endsWith("PASSWORD") || P.endsWith("Token") || P.includes("password") || P.includes("token") || v != null && v.has(P) ? "<stripped sensitive data>" : C, 2);
  }
  return at;
}
var $r = {}, Zd;
function A0() {
  if (Zd) return $r;
  Zd = 1, Object.defineProperty($r, "__esModule", { value: !0 }), $r.MemoLazy = void 0;
  let e = class {
    constructor(r, i) {
      this.selector = r, this.creator = i, this.selected = void 0, this._value = void 0;
    }
    get hasValue() {
      return this._value !== void 0;
    }
    get value() {
      const r = this.selector();
      if (this._value !== void 0 && t(this.selected, r))
        return this._value;
      this.selected = r;
      const i = this.creator(r);
      return this.value = i, i;
    }
    set value(r) {
      this._value = r;
    }
  };
  $r.MemoLazy = e;
  function t(n, r) {
    if (typeof n == "object" && n !== null && (typeof r == "object" && r !== null)) {
      const s = Object.keys(n), a = Object.keys(r);
      return s.length === a.length && s.every((c) => t(n[c], r[c]));
    }
    return n === r;
  }
  return $r;
}
var Kn = {}, ef;
function P0() {
  if (ef) return Kn;
  ef = 1, Object.defineProperty(Kn, "__esModule", { value: !0 }), Kn.githubUrl = e, Kn.githubTagPrefix = t, Kn.getS3LikeProviderBaseUrl = n;
  function e(s, a = "github.com") {
    return `${s.protocol || "https"}://${s.host || a}`;
  }
  function t(s) {
    var a;
    return s.tagNamePrefix ? s.tagNamePrefix : !((a = s.vPrefixedTagName) !== null && a !== void 0) || a ? "v" : "";
  }
  function n(s) {
    const a = s.provider;
    if (a === "s3")
      return r(s);
    if (a === "spaces")
      return o(s);
    throw new Error(`Not supported provider: ${a}`);
  }
  function r(s) {
    let a;
    if (s.accelerate == !0)
      a = `https://${s.bucket}.s3-accelerate.amazonaws.com`;
    else if (s.endpoint != null)
      a = `${s.endpoint}/${s.bucket}`;
    else if (s.bucket.includes(".")) {
      if (s.region == null)
        throw new Error(`Bucket name "${s.bucket}" includes a dot, but S3 region is missing`);
      s.region === "us-east-1" ? a = `https://s3.amazonaws.com/${s.bucket}` : a = `https://s3-${s.region}.amazonaws.com/${s.bucket}`;
    } else s.region === "cn-north-1" ? a = `https://${s.bucket}.s3.${s.region}.amazonaws.com.cn` : a = `https://${s.bucket}.s3.amazonaws.com`;
    return i(a, s.path);
  }
  function i(s, a) {
    return a != null && a.length > 0 && (a.startsWith("/") || (s += "/"), s += a), s;
  }
  function o(s) {
    if (s.name == null)
      throw new Error("name is missing");
    if (s.region == null)
      throw new Error("region is missing");
    return i(`https://${s.name}.${s.region}.digitaloceanspaces.com`, s.path);
  }
  return Kn;
}
var es = {}, tf;
function I0() {
  if (tf) return es;
  tf = 1, Object.defineProperty(es, "__esModule", { value: !0 }), es.retry = t;
  const e = El();
  async function t(n, r) {
    var i;
    const { retries: o, interval: s, backoff: a = 0, attempt: c = 0, shouldRetry: d, cancellationToken: l = new e.CancellationToken() } = r;
    try {
      return await n();
    } catch (f) {
      if (await Promise.resolve((i = d == null ? void 0 : d(f)) !== null && i !== void 0 ? i : !0) && o > 0 && !l.cancelled)
        return await new Promise((u) => setTimeout(u, s + a * c)), await t(n, { ...r, retries: o - 1, attempt: c + 1 });
      throw f;
    }
  }
  return es;
}
var ts = {}, nf;
function D0() {
  if (nf) return ts;
  nf = 1, Object.defineProperty(ts, "__esModule", { value: !0 }), ts.parseDn = e;
  function e(t) {
    let n = !1, r = null, i = "", o = 0;
    t = t.trim();
    const s = /* @__PURE__ */ new Map();
    for (let a = 0; a <= t.length; a++) {
      if (a === t.length) {
        r !== null && s.set(r, i);
        break;
      }
      const c = t[a];
      if (n) {
        if (c === '"') {
          n = !1;
          continue;
        }
      } else {
        if (c === '"') {
          n = !0;
          continue;
        }
        if (c === "\\") {
          a++;
          const d = parseInt(t.slice(a, a + 2), 16);
          Number.isNaN(d) ? i += t[a] : (a++, i += String.fromCharCode(d));
          continue;
        }
        if (r === null && c === "=") {
          r = i, i = "";
          continue;
        }
        if (c === "," || c === ";" || c === "+") {
          r !== null && s.set(r, i), r = null, i = "";
          continue;
        }
      }
      if (c === " " && !n) {
        if (i.length === 0)
          continue;
        if (a > o) {
          let d = a;
          for (; t[d] === " "; )
            d++;
          o = d;
        }
        if (o >= t.length || t[o] === "," || t[o] === ";" || r === null && t[o] === "=" || r !== null && t[o] === "+") {
          a = o - 1;
          continue;
        }
      }
      i += c;
    }
    return s;
  }
  return ts;
}
var Nn = {}, rf;
function x0() {
  if (rf) return Nn;
  rf = 1, Object.defineProperty(Nn, "__esModule", { value: !0 }), Nn.nil = Nn.UUID = void 0;
  const e = St, t = Xs(), n = "options.name must be either a string or a Buffer", r = (0, e.randomBytes)(16);
  r[0] = r[0] | 1;
  const i = {}, o = [];
  for (let f = 0; f < 256; f++) {
    const u = (f + 256).toString(16).substr(1);
    i[u] = f, o[f] = u;
  }
  class s {
    constructor(u) {
      this.ascii = null, this.binary = null;
      const p = s.check(u);
      if (!p)
        throw new Error("not a UUID");
      this.version = p.version, p.format === "ascii" ? this.ascii = u : this.binary = u;
    }
    static v5(u, p) {
      return d(u, "sha1", 80, p);
    }
    toString() {
      return this.ascii == null && (this.ascii = l(this.binary)), this.ascii;
    }
    inspect() {
      return `UUID v${this.version} ${this.toString()}`;
    }
    static check(u, p = 0) {
      if (typeof u == "string")
        return u = u.toLowerCase(), /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-([a-f0-9]{12})$/.test(u) ? u === "00000000-0000-0000-0000-000000000000" ? { version: void 0, variant: "nil", format: "ascii" } : {
          version: (i[u[14] + u[15]] & 240) >> 4,
          variant: a((i[u[19] + u[20]] & 224) >> 5),
          format: "ascii"
        } : !1;
      if (Buffer.isBuffer(u)) {
        if (u.length < p + 16)
          return !1;
        let g = 0;
        for (; g < 16 && u[p + g] === 0; g++)
          ;
        return g === 16 ? { version: void 0, variant: "nil", format: "binary" } : {
          version: (u[p + 6] & 240) >> 4,
          variant: a((u[p + 8] & 224) >> 5),
          format: "binary"
        };
      }
      throw (0, t.newError)("Unknown type of uuid", "ERR_UNKNOWN_UUID_TYPE");
    }
    // read stringified uuid into a Buffer
    static parse(u) {
      const p = Buffer.allocUnsafe(16);
      let g = 0;
      for (let y = 0; y < 16; y++)
        p[y] = i[u[g++] + u[g++]], (y === 3 || y === 5 || y === 7 || y === 9) && (g += 1);
      return p;
    }
  }
  Nn.UUID = s, s.OID = s.parse("6ba7b812-9dad-11d1-80b4-00c04fd430c8");
  function a(f) {
    switch (f) {
      case 0:
      case 1:
      case 3:
        return "ncs";
      case 4:
      case 5:
        return "rfc4122";
      case 6:
        return "microsoft";
      default:
        return "future";
    }
  }
  var c;
  (function(f) {
    f[f.ASCII = 0] = "ASCII", f[f.BINARY = 1] = "BINARY", f[f.OBJECT = 2] = "OBJECT";
  })(c || (c = {}));
  function d(f, u, p, g, y = c.ASCII) {
    const m = (0, e.createHash)(u);
    if (typeof f != "string" && !Buffer.isBuffer(f))
      throw (0, t.newError)(n, "ERR_INVALID_UUID_NAME");
    m.update(g), m.update(f);
    const T = m.digest();
    let A;
    switch (y) {
      case c.BINARY:
        T[6] = T[6] & 15 | p, T[8] = T[8] & 63 | 128, A = T;
        break;
      case c.OBJECT:
        T[6] = T[6] & 15 | p, T[8] = T[8] & 63 | 128, A = new s(T);
        break;
      default:
        A = o[T[0]] + o[T[1]] + o[T[2]] + o[T[3]] + "-" + o[T[4]] + o[T[5]] + "-" + o[T[6] & 15 | p] + o[T[7]] + "-" + o[T[8] & 63 | 128] + o[T[9]] + "-" + o[T[10]] + o[T[11]] + o[T[12]] + o[T[13]] + o[T[14]] + o[T[15]];
        break;
    }
    return A;
  }
  function l(f) {
    return o[f[0]] + o[f[1]] + o[f[2]] + o[f[3]] + "-" + o[f[4]] + o[f[5]] + "-" + o[f[6]] + o[f[7]] + "-" + o[f[8]] + o[f[9]] + "-" + o[f[10]] + o[f[11]] + o[f[12]] + o[f[13]] + o[f[14]] + o[f[15]];
  }
  return Nn.nil = new s("00000000-0000-0000-0000-000000000000"), Nn;
}
var Yn = {}, ga = {}, sf;
function N0() {
  return sf || (sf = 1, (function(e) {
    (function(t) {
      t.parser = function(R, S) {
        return new r(R, S);
      }, t.SAXParser = r, t.SAXStream = f, t.createStream = d, t.MAX_BUFFER_LENGTH = 64 * 1024;
      var n = [
        "comment",
        "sgmlDecl",
        "textNode",
        "tagName",
        "doctype",
        "procInstName",
        "procInstBody",
        "entity",
        "attribName",
        "attribValue",
        "cdata",
        "script"
      ];
      t.EVENTS = [
        "text",
        "processinginstruction",
        "sgmldeclaration",
        "doctype",
        "comment",
        "opentagstart",
        "attribute",
        "opentag",
        "closetag",
        "opencdata",
        "cdata",
        "closecdata",
        "error",
        "end",
        "ready",
        "script",
        "opennamespace",
        "closenamespace"
      ];
      function r(R, S) {
        if (!(this instanceof r))
          return new r(R, S);
        var q = this;
        o(q), q.q = q.c = "", q.bufferCheckPosition = t.MAX_BUFFER_LENGTH, q.encoding = null, q.opt = S || {}, q.opt.lowercase = q.opt.lowercase || q.opt.lowercasetags, q.looseCase = q.opt.lowercase ? "toLowerCase" : "toUpperCase", q.opt.maxEntityCount = q.opt.maxEntityCount || 512, q.opt.maxEntityDepth = q.opt.maxEntityDepth || 4, q.entityCount = q.entityDepth = 0, q.tags = [], q.closed = q.closedRoot = q.sawRoot = !1, q.tag = q.error = null, q.strict = !!R, q.noscript = !!(R || q.opt.noscript), q.state = C.BEGIN, q.strictEntities = q.opt.strictEntities, q.ENTITIES = q.strictEntities ? Object.create(t.XML_ENTITIES) : Object.create(t.ENTITIES), q.attribList = [], q.opt.xmlns && (q.ns = Object.create(m)), q.opt.unquotedAttributeValues === void 0 && (q.opt.unquotedAttributeValues = !R), q.trackPosition = q.opt.position !== !1, q.trackPosition && (q.position = q.line = q.column = 0), F(q, "onready");
      }
      Object.create || (Object.create = function(R) {
        function S() {
        }
        S.prototype = R;
        var q = new S();
        return q;
      }), Object.keys || (Object.keys = function(R) {
        var S = [];
        for (var q in R) R.hasOwnProperty(q) && S.push(q);
        return S;
      });
      function i(R) {
        for (var S = Math.max(t.MAX_BUFFER_LENGTH, 10), q = 0, L = 0, Oe = n.length; L < Oe; L++) {
          var W = R[n[L]].length;
          if (W > S)
            switch (n[L]) {
              case "textNode":
                G(R);
                break;
              case "cdata":
                O(R, "oncdata", R.cdata), R.cdata = "";
                break;
              case "script":
                O(R, "onscript", R.script), R.script = "";
                break;
              default:
                se(R, "Max buffer length exceeded: " + n[L]);
            }
          q = Math.max(q, W);
        }
        var V = t.MAX_BUFFER_LENGTH - q;
        R.bufferCheckPosition = V + R.position;
      }
      function o(R) {
        for (var S = 0, q = n.length; S < q; S++)
          R[n[S]] = "";
      }
      function s(R) {
        G(R), R.cdata !== "" && (O(R, "oncdata", R.cdata), R.cdata = ""), R.script !== "" && (O(R, "onscript", R.script), R.script = "");
      }
      r.prototype = {
        end: function() {
          Ee(this);
        },
        write: Fe,
        resume: function() {
          return this.error = null, this;
        },
        close: function() {
          return this.write(null);
        },
        flush: function() {
          s(this);
        }
      };
      var a;
      try {
        a = require("stream").Stream;
      } catch {
        a = function() {
        };
      }
      a || (a = function() {
      });
      var c = t.EVENTS.filter(function(R) {
        return R !== "error" && R !== "end";
      });
      function d(R, S) {
        return new f(R, S);
      }
      function l(R, S) {
        if (R.length >= 2) {
          if (R[0] === 255 && R[1] === 254)
            return "utf-16le";
          if (R[0] === 254 && R[1] === 255)
            return "utf-16be";
        }
        return R.length >= 3 && R[0] === 239 && R[1] === 187 && R[2] === 191 ? "utf8" : R.length >= 4 ? R[0] === 60 && R[1] === 0 && R[2] === 63 && R[3] === 0 ? "utf-16le" : R[0] === 0 && R[1] === 60 && R[2] === 0 && R[3] === 63 ? "utf-16be" : "utf8" : S ? "utf8" : null;
      }
      function f(R, S) {
        if (!(this instanceof f))
          return new f(R, S);
        a.apply(this), this._parser = new r(R, S), this.writable = !0, this.readable = !0;
        var q = this;
        this._parser.onend = function() {
          q.emit("end");
        }, this._parser.onerror = function(L) {
          q.emit("error", L), q._parser.error = null;
        }, this._decoder = null, this._decoderBuffer = null, c.forEach(function(L) {
          Object.defineProperty(q, "on" + L, {
            get: function() {
              return q._parser["on" + L];
            },
            set: function(Oe) {
              if (!Oe)
                return q.removeAllListeners(L), q._parser["on" + L] = Oe, Oe;
              q.on(L, Oe);
            },
            enumerable: !0,
            configurable: !1
          });
        });
      }
      f.prototype = Object.create(a.prototype, {
        constructor: {
          value: f
        }
      }), f.prototype._decodeBuffer = function(R, S) {
        if (this._decoderBuffer && (R = Buffer.concat([this._decoderBuffer, R]), this._decoderBuffer = null), !this._decoder) {
          var q = l(R, S);
          if (!q)
            return this._decoderBuffer = R, "";
          this._parser.encoding = q, this._decoder = new TextDecoder(q);
        }
        return this._decoder.decode(R, { stream: !S });
      }, f.prototype.write = function(R) {
        if (typeof Buffer == "function" && typeof Buffer.isBuffer == "function" && Buffer.isBuffer(R))
          R = this._decodeBuffer(R, !1);
        else if (this._decoderBuffer) {
          var S = this._decodeBuffer(Buffer.alloc(0), !0);
          S && (this._parser.write(S), this.emit("data", S));
        }
        return this._parser.write(R.toString()), this.emit("data", R), !0;
      }, f.prototype.end = function(R) {
        if (R && R.length && this.write(R), this._decoderBuffer) {
          var S = this._decodeBuffer(Buffer.alloc(0), !0);
          S && (this._parser.write(S), this.emit("data", S));
        } else if (this._decoder) {
          var q = this._decoder.decode();
          q && (this._parser.write(q), this.emit("data", q));
        }
        return this._parser.end(), !0;
      }, f.prototype.on = function(R, S) {
        var q = this;
        return !q._parser["on" + R] && c.indexOf(R) !== -1 && (q._parser["on" + R] = function() {
          var L = arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments);
          L.splice(0, 0, R), q.emit.apply(q, L);
        }), a.prototype.on.call(q, R, S);
      };
      var u = "[CDATA[", p = "DOCTYPE", g = "http://www.w3.org/XML/1998/namespace", y = "http://www.w3.org/2000/xmlns/", m = { xml: g, xmlns: y }, E = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, T = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/, A = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, D = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
      function w(R) {
        return R === " " || R === `
` || R === "\r" || R === "	";
      }
      function b(R) {
        return R === '"' || R === "'";
      }
      function _(R) {
        return R === ">" || w(R);
      }
      function v(R, S) {
        return R.test(S);
      }
      function P(R, S) {
        return !v(R, S);
      }
      var C = 0;
      t.STATE = {
        BEGIN: C++,
        // leading byte order mark or whitespace
        BEGIN_WHITESPACE: C++,
        // leading whitespace
        TEXT: C++,
        // general stuff
        TEXT_ENTITY: C++,
        // &amp and such.
        OPEN_WAKA: C++,
        // <
        SGML_DECL: C++,
        // <!BLARG
        SGML_DECL_QUOTED: C++,
        // <!BLARG foo "bar
        DOCTYPE: C++,
        // <!DOCTYPE
        DOCTYPE_QUOTED: C++,
        // <!DOCTYPE "//blah
        DOCTYPE_DTD: C++,
        // <!DOCTYPE "//blah" [ ...
        DOCTYPE_DTD_QUOTED: C++,
        // <!DOCTYPE "//blah" [ "foo
        COMMENT_STARTING: C++,
        // <!-
        COMMENT: C++,
        // <!--
        COMMENT_ENDING: C++,
        // <!-- blah -
        COMMENT_ENDED: C++,
        // <!-- blah --
        CDATA: C++,
        // <![CDATA[ something
        CDATA_ENDING: C++,
        // ]
        CDATA_ENDING_2: C++,
        // ]]
        PROC_INST: C++,
        // <?hi
        PROC_INST_BODY: C++,
        // <?hi there
        PROC_INST_ENDING: C++,
        // <?hi "there" ?
        OPEN_TAG: C++,
        // <strong
        OPEN_TAG_SLASH: C++,
        // <strong /
        ATTRIB: C++,
        // <a
        ATTRIB_NAME: C++,
        // <a foo
        ATTRIB_NAME_SAW_WHITE: C++,
        // <a foo _
        ATTRIB_VALUE: C++,
        // <a foo=
        ATTRIB_VALUE_QUOTED: C++,
        // <a foo="bar
        ATTRIB_VALUE_CLOSED: C++,
        // <a foo="bar"
        ATTRIB_VALUE_UNQUOTED: C++,
        // <a foo=bar
        ATTRIB_VALUE_ENTITY_Q: C++,
        // <foo bar="&quot;"
        ATTRIB_VALUE_ENTITY_U: C++,
        // <foo bar=&quot
        CLOSE_TAG: C++,
        // </a
        CLOSE_TAG_SAW_WHITE: C++,
        // </a   >
        SCRIPT: C++,
        // <script> ...
        SCRIPT_ENDING: C++
        // <script> ... <
      }, t.XML_ENTITIES = {
        amp: "&",
        gt: ">",
        lt: "<",
        quot: '"',
        apos: "'"
      }, t.ENTITIES = {
        amp: "&",
        gt: ">",
        lt: "<",
        quot: '"',
        apos: "'",
        AElig: 198,
        Aacute: 193,
        Acirc: 194,
        Agrave: 192,
        Aring: 197,
        Atilde: 195,
        Auml: 196,
        Ccedil: 199,
        ETH: 208,
        Eacute: 201,
        Ecirc: 202,
        Egrave: 200,
        Euml: 203,
        Iacute: 205,
        Icirc: 206,
        Igrave: 204,
        Iuml: 207,
        Ntilde: 209,
        Oacute: 211,
        Ocirc: 212,
        Ograve: 210,
        Oslash: 216,
        Otilde: 213,
        Ouml: 214,
        THORN: 222,
        Uacute: 218,
        Ucirc: 219,
        Ugrave: 217,
        Uuml: 220,
        Yacute: 221,
        aacute: 225,
        acirc: 226,
        aelig: 230,
        agrave: 224,
        aring: 229,
        atilde: 227,
        auml: 228,
        ccedil: 231,
        eacute: 233,
        ecirc: 234,
        egrave: 232,
        eth: 240,
        euml: 235,
        iacute: 237,
        icirc: 238,
        igrave: 236,
        iuml: 239,
        ntilde: 241,
        oacute: 243,
        ocirc: 244,
        ograve: 242,
        oslash: 248,
        otilde: 245,
        ouml: 246,
        szlig: 223,
        thorn: 254,
        uacute: 250,
        ucirc: 251,
        ugrave: 249,
        uuml: 252,
        yacute: 253,
        yuml: 255,
        copy: 169,
        reg: 174,
        nbsp: 160,
        iexcl: 161,
        cent: 162,
        pound: 163,
        curren: 164,
        yen: 165,
        brvbar: 166,
        sect: 167,
        uml: 168,
        ordf: 170,
        laquo: 171,
        not: 172,
        shy: 173,
        macr: 175,
        deg: 176,
        plusmn: 177,
        sup1: 185,
        sup2: 178,
        sup3: 179,
        acute: 180,
        micro: 181,
        para: 182,
        middot: 183,
        cedil: 184,
        ordm: 186,
        raquo: 187,
        frac14: 188,
        frac12: 189,
        frac34: 190,
        iquest: 191,
        times: 215,
        divide: 247,
        OElig: 338,
        oelig: 339,
        Scaron: 352,
        scaron: 353,
        Yuml: 376,
        fnof: 402,
        circ: 710,
        tilde: 732,
        Alpha: 913,
        Beta: 914,
        Gamma: 915,
        Delta: 916,
        Epsilon: 917,
        Zeta: 918,
        Eta: 919,
        Theta: 920,
        Iota: 921,
        Kappa: 922,
        Lambda: 923,
        Mu: 924,
        Nu: 925,
        Xi: 926,
        Omicron: 927,
        Pi: 928,
        Rho: 929,
        Sigma: 931,
        Tau: 932,
        Upsilon: 933,
        Phi: 934,
        Chi: 935,
        Psi: 936,
        Omega: 937,
        alpha: 945,
        beta: 946,
        gamma: 947,
        delta: 948,
        epsilon: 949,
        zeta: 950,
        eta: 951,
        theta: 952,
        iota: 953,
        kappa: 954,
        lambda: 955,
        mu: 956,
        nu: 957,
        xi: 958,
        omicron: 959,
        pi: 960,
        rho: 961,
        sigmaf: 962,
        sigma: 963,
        tau: 964,
        upsilon: 965,
        phi: 966,
        chi: 967,
        psi: 968,
        omega: 969,
        thetasym: 977,
        upsih: 978,
        piv: 982,
        ensp: 8194,
        emsp: 8195,
        thinsp: 8201,
        zwnj: 8204,
        zwj: 8205,
        lrm: 8206,
        rlm: 8207,
        ndash: 8211,
        mdash: 8212,
        lsquo: 8216,
        rsquo: 8217,
        sbquo: 8218,
        ldquo: 8220,
        rdquo: 8221,
        bdquo: 8222,
        dagger: 8224,
        Dagger: 8225,
        bull: 8226,
        hellip: 8230,
        permil: 8240,
        prime: 8242,
        Prime: 8243,
        lsaquo: 8249,
        rsaquo: 8250,
        oline: 8254,
        frasl: 8260,
        euro: 8364,
        image: 8465,
        weierp: 8472,
        real: 8476,
        trade: 8482,
        alefsym: 8501,
        larr: 8592,
        uarr: 8593,
        rarr: 8594,
        darr: 8595,
        harr: 8596,
        crarr: 8629,
        lArr: 8656,
        uArr: 8657,
        rArr: 8658,
        dArr: 8659,
        hArr: 8660,
        forall: 8704,
        part: 8706,
        exist: 8707,
        empty: 8709,
        nabla: 8711,
        isin: 8712,
        notin: 8713,
        ni: 8715,
        prod: 8719,
        sum: 8721,
        minus: 8722,
        lowast: 8727,
        radic: 8730,
        prop: 8733,
        infin: 8734,
        ang: 8736,
        and: 8743,
        or: 8744,
        cap: 8745,
        cup: 8746,
        int: 8747,
        there4: 8756,
        sim: 8764,
        cong: 8773,
        asymp: 8776,
        ne: 8800,
        equiv: 8801,
        le: 8804,
        ge: 8805,
        sub: 8834,
        sup: 8835,
        nsub: 8836,
        sube: 8838,
        supe: 8839,
        oplus: 8853,
        otimes: 8855,
        perp: 8869,
        sdot: 8901,
        lceil: 8968,
        rceil: 8969,
        lfloor: 8970,
        rfloor: 8971,
        lang: 9001,
        rang: 9002,
        loz: 9674,
        spades: 9824,
        clubs: 9827,
        hearts: 9829,
        diams: 9830
      }, Object.keys(t.ENTITIES).forEach(function(R) {
        var S = t.ENTITIES[R], q = typeof S == "number" ? String.fromCharCode(S) : S;
        t.ENTITIES[R] = q;
      });
      for (var U in t.STATE)
        t.STATE[t.STATE[U]] = U;
      C = t.STATE;
      function F(R, S, q) {
        R[S] && R[S](q);
      }
      function M(R) {
        var S = R && R.match(/(?:^|\s)encoding\s*=\s*(['"])([^'"]+)\1/i);
        return S ? S[2] : null;
      }
      function N(R) {
        return R ? R.toLowerCase().replace(/[^a-z0-9]/g, "") : null;
      }
      function k(R, S) {
        const q = N(R), L = N(S);
        return !q || !L ? !0 : L === "utf16" ? q === "utf16le" || q === "utf16be" : q === L;
      }
      function B(R, S) {
        if (!(!R.strict || !R.encoding || !S || S.name !== "xml")) {
          var q = M(S.body);
          q && !k(R.encoding, q) && re(
            R,
            "XML declaration encoding " + q + " does not match detected stream encoding " + R.encoding.toUpperCase()
          );
        }
      }
      function O(R, S, q) {
        R.textNode && G(R), F(R, S, q);
      }
      function G(R) {
        R.textNode = Y(R.opt, R.textNode), R.textNode && F(R, "ontext", R.textNode), R.textNode = "";
      }
      function Y(R, S) {
        return R.trim && (S = S.trim()), R.normalize && (S = S.replace(/\s+/g, " ")), S;
      }
      function se(R, S) {
        return G(R), R.trackPosition && (S += `
Line: ` + R.line + `
Column: ` + R.column + `
Char: ` + R.c), S = new Error(S), R.error = S, F(R, "onerror", S), R;
      }
      function Ee(R) {
        return R.sawRoot && !R.closedRoot && re(R, "Unclosed root tag"), R.state !== C.BEGIN && R.state !== C.BEGIN_WHITESPACE && R.state !== C.TEXT && se(R, "Unexpected end"), G(R), R.c = "", R.closed = !0, F(R, "onend"), r.call(R, R.strict, R.opt), R;
      }
      function re(R, S) {
        if (typeof R != "object" || !(R instanceof r))
          throw new Error("bad call to strictFail");
        R.strict && se(R, S);
      }
      function Ie(R) {
        R.strict || (R.tagName = R.tagName[R.looseCase]());
        var S = R.tags[R.tags.length - 1] || R, q = R.tag = { name: R.tagName, attributes: {} };
        R.opt.xmlns && (q.ns = S.ns), R.attribList.length = 0, O(R, "onopentagstart", q);
      }
      function Re(R, S) {
        var q = R.indexOf(":"), L = q < 0 ? ["", R] : R.split(":"), Oe = L[0], W = L[1];
        return S && R === "xmlns" && (Oe = "xmlns", W = ""), { prefix: Oe, local: W };
      }
      function te(R) {
        if (R.strict || (R.attribName = R.attribName[R.looseCase]()), R.attribList.indexOf(R.attribName) !== -1 || R.tag.attributes.hasOwnProperty(R.attribName)) {
          R.attribName = R.attribValue = "";
          return;
        }
        if (R.opt.xmlns) {
          var S = Re(R.attribName, !0), q = S.prefix, L = S.local;
          if (q === "xmlns")
            if (L === "xml" && R.attribValue !== g)
              re(
                R,
                "xml: prefix must be bound to " + g + `
Actual: ` + R.attribValue
              );
            else if (L === "xmlns" && R.attribValue !== y)
              re(
                R,
                "xmlns: prefix must be bound to " + y + `
Actual: ` + R.attribValue
              );
            else {
              var Oe = R.tag, W = R.tags[R.tags.length - 1] || R;
              Oe.ns === W.ns && (Oe.ns = Object.create(W.ns)), Oe.ns[L] = R.attribValue;
            }
          R.attribList.push([R.attribName, R.attribValue]);
        } else
          R.tag.attributes[R.attribName] = R.attribValue, O(R, "onattribute", {
            name: R.attribName,
            value: R.attribValue
          });
        R.attribName = R.attribValue = "";
      }
      function Se(R, S) {
        if (R.opt.xmlns) {
          var q = R.tag, L = Re(R.tagName);
          q.prefix = L.prefix, q.local = L.local, q.uri = q.ns[L.prefix] || "", q.prefix && !q.uri && (re(
            R,
            "Unbound namespace prefix: " + JSON.stringify(R.tagName)
          ), q.uri = L.prefix);
          var Oe = R.tags[R.tags.length - 1] || R;
          q.ns && Oe.ns !== q.ns && Object.keys(q.ns).forEach(function(ce) {
            O(R, "onopennamespace", {
              prefix: ce,
              uri: q.ns[ce]
            });
          });
          for (var W = 0, V = R.attribList.length; W < V; W++) {
            var ue = R.attribList[W], ve = ue[0], de = ue[1], h = Re(ve, !0), H = h.prefix, K = h.local, le = H === "" ? "" : q.ns[H] || "", X = {
              name: ve,
              value: de,
              prefix: H,
              local: K,
              uri: le
            };
            H && H !== "xmlns" && !le && (re(
              R,
              "Unbound namespace prefix: " + JSON.stringify(H)
            ), X.uri = H), R.tag.attributes[ve] = X, O(R, "onattribute", X);
          }
          R.attribList.length = 0;
        }
        R.tag.isSelfClosing = !!S, R.sawRoot = !0, R.tags.push(R.tag), O(R, "onopentag", R.tag), S || (!R.noscript && R.tagName.toLowerCase() === "script" ? R.state = C.SCRIPT : R.state = C.TEXT, R.tag = null, R.tagName = ""), R.attribName = R.attribValue = "", R.attribList.length = 0;
      }
      function De(R) {
        if (!R.tagName) {
          re(R, "Weird empty close tag."), R.textNode += "</>", R.state = C.TEXT;
          return;
        }
        if (R.script) {
          if (R.tagName !== "script") {
            R.script += "</" + R.tagName + ">", R.tagName = "", R.state = C.SCRIPT;
            return;
          }
          O(R, "onscript", R.script), R.script = "";
        }
        var S = R.tags.length, q = R.tagName;
        R.strict || (q = q[R.looseCase]());
        for (var L = q; S--; ) {
          var Oe = R.tags[S];
          if (Oe.name !== L)
            re(R, "Unexpected close tag");
          else
            break;
        }
        if (S < 0) {
          re(R, "Unmatched closing tag: " + R.tagName), R.textNode += "</" + R.tagName + ">", R.state = C.TEXT;
          return;
        }
        R.tagName = q;
        for (var W = R.tags.length; W-- > S; ) {
          var V = R.tag = R.tags.pop();
          R.tagName = R.tag.name, O(R, "onclosetag", R.tagName);
          var ue = {};
          for (var ve in V.ns)
            ue[ve] = V.ns[ve];
          var de = R.tags[R.tags.length - 1] || R;
          R.opt.xmlns && V.ns !== de.ns && Object.keys(V.ns).forEach(function(h) {
            var H = V.ns[h];
            O(R, "onclosenamespace", { prefix: h, uri: H });
          });
        }
        S === 0 && (R.closedRoot = !0), R.tagName = R.attribValue = R.attribName = "", R.attribList.length = 0, R.state = C.TEXT;
      }
      function Ue(R) {
        var S = R.entity, q = S.toLowerCase(), L, Oe = "";
        return R.ENTITIES[S] ? R.ENTITIES[S] : R.ENTITIES[q] ? R.ENTITIES[q] : (S = q, S.charAt(0) === "#" && (S.charAt(1) === "x" ? (S = S.slice(2), L = parseInt(S, 16), Oe = L.toString(16)) : (S = S.slice(1), L = parseInt(S, 10), Oe = L.toString(10))), S = S.replace(/^0+/, ""), isNaN(L) || Oe.toLowerCase() !== S || L < 0 || L > 1114111 ? (re(R, "Invalid character entity"), "&" + R.entity + ";") : String.fromCodePoint(L));
      }
      function We(R, S) {
        S === "<" ? (R.state = C.OPEN_WAKA, R.startTagPosition = R.position) : w(S) || (re(R, "Non-whitespace before first tag."), R.textNode = S, R.state = C.TEXT);
      }
      function $e(R, S) {
        var q = "";
        return S < R.length && (q = R.charAt(S)), q;
      }
      function Fe(R) {
        var S = this;
        if (this.error)
          throw this.error;
        if (S.closed)
          return se(
            S,
            "Cannot write after close. Assign an onready handler."
          );
        if (R === null)
          return Ee(S);
        typeof R == "object" && (R = R.toString());
        for (var q = 0, L = ""; L = $e(R, q++), S.c = L, !!L; )
          switch (S.trackPosition && (S.position++, L === `
` ? (S.line++, S.column = 0) : S.column++), S.state) {
            case C.BEGIN:
              if (S.state = C.BEGIN_WHITESPACE, L === "\uFEFF")
                continue;
              We(S, L);
              continue;
            case C.BEGIN_WHITESPACE:
              We(S, L);
              continue;
            case C.TEXT:
              if (S.sawRoot && !S.closedRoot) {
                for (var W = q - 1; L && L !== "<" && L !== "&"; )
                  L = $e(R, q++), L && S.trackPosition && (S.position++, L === `
` ? (S.line++, S.column = 0) : S.column++);
                S.textNode += R.substring(W, q - 1);
              }
              L === "<" && !(S.sawRoot && S.closedRoot && !S.strict) ? (S.state = C.OPEN_WAKA, S.startTagPosition = S.position) : (!w(L) && (!S.sawRoot || S.closedRoot) && re(S, "Text data outside of root node."), L === "&" ? S.state = C.TEXT_ENTITY : S.textNode += L);
              continue;
            case C.SCRIPT:
              L === "<" ? S.state = C.SCRIPT_ENDING : S.script += L;
              continue;
            case C.SCRIPT_ENDING:
              L === "/" ? S.state = C.CLOSE_TAG : (S.script += "<" + L, S.state = C.SCRIPT);
              continue;
            case C.OPEN_WAKA:
              if (L === "!")
                S.state = C.SGML_DECL, S.sgmlDecl = "";
              else if (!w(L)) if (v(E, L))
                S.state = C.OPEN_TAG, S.tagName = L;
              else if (L === "/")
                S.state = C.CLOSE_TAG, S.tagName = "";
              else if (L === "?")
                S.state = C.PROC_INST, S.procInstName = S.procInstBody = "";
              else {
                if (re(S, "Unencoded <"), S.startTagPosition + 1 < S.position) {
                  var Oe = S.position - S.startTagPosition;
                  L = new Array(Oe).join(" ") + L;
                }
                S.textNode += "<" + L, S.state = C.TEXT;
              }
              continue;
            case C.SGML_DECL:
              if (S.sgmlDecl + L === "--") {
                S.state = C.COMMENT, S.comment = "", S.sgmlDecl = "";
                continue;
              }
              S.doctype && S.doctype !== !0 && S.sgmlDecl ? (S.state = C.DOCTYPE_DTD, S.doctype += "<!" + S.sgmlDecl + L, S.sgmlDecl = "") : (S.sgmlDecl + L).toUpperCase() === u ? (O(S, "onopencdata"), S.state = C.CDATA, S.sgmlDecl = "", S.cdata = "") : (S.sgmlDecl + L).toUpperCase() === p ? (S.state = C.DOCTYPE, (S.doctype || S.sawRoot) && re(
                S,
                "Inappropriately located doctype declaration"
              ), S.doctype = "", S.sgmlDecl = "") : L === ">" ? (O(S, "onsgmldeclaration", S.sgmlDecl), S.sgmlDecl = "", S.state = C.TEXT) : (b(L) && (S.state = C.SGML_DECL_QUOTED), S.sgmlDecl += L);
              continue;
            case C.SGML_DECL_QUOTED:
              L === S.q && (S.state = C.SGML_DECL, S.q = ""), S.sgmlDecl += L;
              continue;
            case C.DOCTYPE:
              L === ">" ? (S.state = C.TEXT, O(S, "ondoctype", S.doctype), S.doctype = !0) : (S.doctype += L, L === "[" ? S.state = C.DOCTYPE_DTD : b(L) && (S.state = C.DOCTYPE_QUOTED, S.q = L));
              continue;
            case C.DOCTYPE_QUOTED:
              S.doctype += L, L === S.q && (S.q = "", S.state = C.DOCTYPE);
              continue;
            case C.DOCTYPE_DTD:
              L === "]" ? (S.doctype += L, S.state = C.DOCTYPE) : L === "<" ? (S.state = C.OPEN_WAKA, S.startTagPosition = S.position) : b(L) ? (S.doctype += L, S.state = C.DOCTYPE_DTD_QUOTED, S.q = L) : S.doctype += L;
              continue;
            case C.DOCTYPE_DTD_QUOTED:
              S.doctype += L, L === S.q && (S.state = C.DOCTYPE_DTD, S.q = "");
              continue;
            case C.COMMENT:
              L === "-" ? S.state = C.COMMENT_ENDING : S.comment += L;
              continue;
            case C.COMMENT_ENDING:
              L === "-" ? (S.state = C.COMMENT_ENDED, S.comment = Y(S.opt, S.comment), S.comment && O(S, "oncomment", S.comment), S.comment = "") : (S.comment += "-" + L, S.state = C.COMMENT);
              continue;
            case C.COMMENT_ENDED:
              L !== ">" ? (re(S, "Malformed comment"), S.comment += "--" + L, S.state = C.COMMENT) : S.doctype && S.doctype !== !0 ? S.state = C.DOCTYPE_DTD : S.state = C.TEXT;
              continue;
            case C.CDATA:
              for (var W = q - 1; L && L !== "]"; )
                L = $e(R, q++), L && S.trackPosition && (S.position++, L === `
` ? (S.line++, S.column = 0) : S.column++);
              S.cdata += R.substring(W, q - 1), L === "]" && (S.state = C.CDATA_ENDING);
              continue;
            case C.CDATA_ENDING:
              L === "]" ? S.state = C.CDATA_ENDING_2 : (S.cdata += "]" + L, S.state = C.CDATA);
              continue;
            case C.CDATA_ENDING_2:
              L === ">" ? (S.cdata && O(S, "oncdata", S.cdata), O(S, "onclosecdata"), S.cdata = "", S.state = C.TEXT) : L === "]" ? S.cdata += "]" : (S.cdata += "]]" + L, S.state = C.CDATA);
              continue;
            case C.PROC_INST:
              L === "?" ? S.state = C.PROC_INST_ENDING : w(L) ? S.state = C.PROC_INST_BODY : S.procInstName += L;
              continue;
            case C.PROC_INST_BODY:
              if (!S.procInstBody && w(L))
                continue;
              L === "?" ? S.state = C.PROC_INST_ENDING : S.procInstBody += L;
              continue;
            case C.PROC_INST_ENDING:
              if (L === ">") {
                const de = {
                  name: S.procInstName,
                  body: S.procInstBody
                };
                B(S, de), O(S, "onprocessinginstruction", de), S.procInstName = S.procInstBody = "", S.state = C.TEXT;
              } else
                S.procInstBody += "?" + L, S.state = C.PROC_INST_BODY;
              continue;
            case C.OPEN_TAG:
              v(T, L) ? S.tagName += L : (Ie(S), L === ">" ? Se(S) : L === "/" ? S.state = C.OPEN_TAG_SLASH : (w(L) || re(S, "Invalid character in tag name"), S.state = C.ATTRIB));
              continue;
            case C.OPEN_TAG_SLASH:
              L === ">" ? (Se(S, !0), De(S)) : (re(
                S,
                "Forward-slash in opening tag not followed by >"
              ), S.state = C.ATTRIB);
              continue;
            case C.ATTRIB:
              if (w(L))
                continue;
              L === ">" ? Se(S) : L === "/" ? S.state = C.OPEN_TAG_SLASH : v(E, L) ? (S.attribName = L, S.attribValue = "", S.state = C.ATTRIB_NAME) : re(S, "Invalid attribute name");
              continue;
            case C.ATTRIB_NAME:
              L === "=" ? S.state = C.ATTRIB_VALUE : L === ">" ? (re(S, "Attribute without value"), S.attribValue = S.attribName, te(S), Se(S)) : w(L) ? S.state = C.ATTRIB_NAME_SAW_WHITE : v(T, L) ? S.attribName += L : re(S, "Invalid attribute name");
              continue;
            case C.ATTRIB_NAME_SAW_WHITE:
              if (L === "=")
                S.state = C.ATTRIB_VALUE;
              else {
                if (w(L))
                  continue;
                re(S, "Attribute without value"), S.tag.attributes[S.attribName] = "", S.attribValue = "", O(S, "onattribute", {
                  name: S.attribName,
                  value: ""
                }), S.attribName = "", L === ">" ? Se(S) : v(E, L) ? (S.attribName = L, S.state = C.ATTRIB_NAME) : (re(S, "Invalid attribute name"), S.state = C.ATTRIB);
              }
              continue;
            case C.ATTRIB_VALUE:
              if (w(L))
                continue;
              b(L) ? (S.q = L, S.state = C.ATTRIB_VALUE_QUOTED) : (S.opt.unquotedAttributeValues || se(S, "Unquoted attribute value"), S.state = C.ATTRIB_VALUE_UNQUOTED, S.attribValue = L);
              continue;
            case C.ATTRIB_VALUE_QUOTED:
              if (L !== S.q) {
                L === "&" ? S.state = C.ATTRIB_VALUE_ENTITY_Q : S.attribValue += L;
                continue;
              }
              te(S), S.q = "", S.state = C.ATTRIB_VALUE_CLOSED;
              continue;
            case C.ATTRIB_VALUE_CLOSED:
              w(L) ? S.state = C.ATTRIB : L === ">" ? Se(S) : L === "/" ? S.state = C.OPEN_TAG_SLASH : v(E, L) ? (re(S, "No whitespace between attributes"), S.attribName = L, S.attribValue = "", S.state = C.ATTRIB_NAME) : re(S, "Invalid attribute name");
              continue;
            case C.ATTRIB_VALUE_UNQUOTED:
              if (!_(L)) {
                L === "&" ? S.state = C.ATTRIB_VALUE_ENTITY_U : S.attribValue += L;
                continue;
              }
              te(S), L === ">" ? Se(S) : S.state = C.ATTRIB;
              continue;
            case C.CLOSE_TAG:
              if (S.tagName)
                L === ">" ? De(S) : v(T, L) ? S.tagName += L : S.script ? (S.script += "</" + S.tagName + L, S.tagName = "", S.state = C.SCRIPT) : (w(L) || re(S, "Invalid tagname in closing tag"), S.state = C.CLOSE_TAG_SAW_WHITE);
              else {
                if (w(L))
                  continue;
                P(E, L) ? S.script ? (S.script += "</" + L, S.state = C.SCRIPT) : re(S, "Invalid tagname in closing tag.") : S.tagName = L;
              }
              continue;
            case C.CLOSE_TAG_SAW_WHITE:
              if (w(L))
                continue;
              L === ">" ? De(S) : re(S, "Invalid characters in closing tag");
              continue;
            case C.TEXT_ENTITY:
            case C.ATTRIB_VALUE_ENTITY_Q:
            case C.ATTRIB_VALUE_ENTITY_U:
              var V, ue;
              switch (S.state) {
                case C.TEXT_ENTITY:
                  V = C.TEXT, ue = "textNode";
                  break;
                case C.ATTRIB_VALUE_ENTITY_Q:
                  V = C.ATTRIB_VALUE_QUOTED, ue = "attribValue";
                  break;
                case C.ATTRIB_VALUE_ENTITY_U:
                  V = C.ATTRIB_VALUE_UNQUOTED, ue = "attribValue";
                  break;
              }
              if (L === ";") {
                var ve = Ue(S);
                S.opt.unparsedEntities && !Object.values(t.XML_ENTITIES).includes(ve) ? ((S.entityCount += 1) > S.opt.maxEntityCount && se(
                  S,
                  "Parsed entity count exceeds max entity count"
                ), (S.entityDepth += 1) > S.opt.maxEntityDepth && se(
                  S,
                  "Parsed entity depth exceeds max entity depth"
                ), S.entity = "", S.state = V, S.write(ve), S.entityDepth -= 1) : (S[ue] += ve, S.entity = "", S.state = V);
              } else v(S.entity.length ? D : A, L) ? S.entity += L : (re(S, "Invalid character in entity name"), S[ue] += "&" + S.entity + L, S.entity = "", S.state = V);
              continue;
            default:
              throw new Error(S, "Unknown state: " + S.state);
          }
        return S.position >= S.bufferCheckPosition && i(S), S;
      }
      /*! http://mths.be/fromcodepoint v0.1.0 by @mathias */
      String.fromCodePoint || (function() {
        var R = String.fromCharCode, S = Math.floor, q = function() {
          var L = 16384, Oe = [], W, V, ue = -1, ve = arguments.length;
          if (!ve)
            return "";
          for (var de = ""; ++ue < ve; ) {
            var h = Number(arguments[ue]);
            if (!isFinite(h) || // `NaN`, `+Infinity`, or `-Infinity`
            h < 0 || // not a valid Unicode code point
            h > 1114111 || // not a valid Unicode code point
            S(h) !== h)
              throw RangeError("Invalid code point: " + h);
            h <= 65535 ? Oe.push(h) : (h -= 65536, W = (h >> 10) + 55296, V = h % 1024 + 56320, Oe.push(W, V)), (ue + 1 === ve || Oe.length > L) && (de += R.apply(null, Oe), Oe.length = 0);
          }
          return de;
        };
        Object.defineProperty ? Object.defineProperty(String, "fromCodePoint", {
          value: q,
          configurable: !0,
          writable: !0
        }) : String.fromCodePoint = q;
      })();
    })(e);
  })(ga)), ga;
}
var of;
function O0() {
  if (of) return Yn;
  of = 1, Object.defineProperty(Yn, "__esModule", { value: !0 }), Yn.XElement = void 0, Yn.parseXml = s;
  const e = N0(), t = Xs();
  class n {
    constructor(c) {
      if (this.name = c, this.value = "", this.attributes = null, this.isCData = !1, this.elements = null, !c)
        throw (0, t.newError)("Element name cannot be empty", "ERR_XML_ELEMENT_NAME_EMPTY");
      if (!i(c))
        throw (0, t.newError)(`Invalid element name: ${c}`, "ERR_XML_ELEMENT_INVALID_NAME");
    }
    attribute(c) {
      const d = this.attributes === null ? null : this.attributes[c];
      if (d == null)
        throw (0, t.newError)(`No attribute "${c}"`, "ERR_XML_MISSED_ATTRIBUTE");
      return d;
    }
    removeAttribute(c) {
      this.attributes !== null && delete this.attributes[c];
    }
    element(c, d = !1, l = null) {
      const f = this.elementOrNull(c, d);
      if (f === null)
        throw (0, t.newError)(l || `No element "${c}"`, "ERR_XML_MISSED_ELEMENT");
      return f;
    }
    elementOrNull(c, d = !1) {
      if (this.elements === null)
        return null;
      for (const l of this.elements)
        if (o(l, c, d))
          return l;
      return null;
    }
    getElements(c, d = !1) {
      return this.elements === null ? [] : this.elements.filter((l) => o(l, c, d));
    }
    elementValueOrEmpty(c, d = !1) {
      const l = this.elementOrNull(c, d);
      return l === null ? "" : l.value;
    }
  }
  Yn.XElement = n;
  const r = new RegExp(/^[A-Za-z_][:A-Za-z0-9_-]*$/i);
  function i(a) {
    return r.test(a);
  }
  function o(a, c, d) {
    const l = a.name;
    return l === c || d === !0 && l.length === c.length && l.toLowerCase() === c.toLowerCase();
  }
  function s(a) {
    let c = null;
    const d = e.parser(!0, {}), l = [];
    return d.onopentag = (f) => {
      const u = new n(f.name);
      if (u.attributes = f.attributes, c === null)
        c = u;
      else {
        const p = l[l.length - 1];
        p.elements == null && (p.elements = []), p.elements.push(u);
      }
      l.push(u);
    }, d.onclosetag = () => {
      l.pop();
    }, d.ontext = (f) => {
      l.length > 0 && (l[l.length - 1].value = f);
    }, d.oncdata = (f) => {
      const u = l[l.length - 1];
      u.value = f, u.isCData = !0;
    }, d.onerror = (f) => {
      throw f;
    }, d.write(a), c;
  }
  return Yn;
}
var af;
function nt() {
  return af || (af = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.CURRENT_APP_PACKAGE_FILE_NAME = e.CURRENT_APP_INSTALLER_FILE_NAME = e.XElement = e.parseXml = e.UUID = e.parseDn = e.retry = e.githubTagPrefix = e.githubUrl = e.getS3LikeProviderBaseUrl = e.ProgressCallbackTransform = e.MemoLazy = e.safeStringifyJson = e.safeGetHeader = e.parseJson = e.HttpExecutor = e.HttpError = e.DigestTransform = e.createHttpError = e.configureRequestUrl = e.configureRequestOptionsFromUrl = e.configureRequestOptions = e.newError = e.CancellationToken = e.CancellationError = void 0, e.asArray = f;
    var t = El();
    Object.defineProperty(e, "CancellationError", { enumerable: !0, get: function() {
      return t.CancellationError;
    } }), Object.defineProperty(e, "CancellationToken", { enumerable: !0, get: function() {
      return t.CancellationToken;
    } });
    var n = Xs();
    Object.defineProperty(e, "newError", { enumerable: !0, get: function() {
      return n.newError;
    } });
    var r = R0();
    Object.defineProperty(e, "configureRequestOptions", { enumerable: !0, get: function() {
      return r.configureRequestOptions;
    } }), Object.defineProperty(e, "configureRequestOptionsFromUrl", { enumerable: !0, get: function() {
      return r.configureRequestOptionsFromUrl;
    } }), Object.defineProperty(e, "configureRequestUrl", { enumerable: !0, get: function() {
      return r.configureRequestUrl;
    } }), Object.defineProperty(e, "createHttpError", { enumerable: !0, get: function() {
      return r.createHttpError;
    } }), Object.defineProperty(e, "DigestTransform", { enumerable: !0, get: function() {
      return r.DigestTransform;
    } }), Object.defineProperty(e, "HttpError", { enumerable: !0, get: function() {
      return r.HttpError;
    } }), Object.defineProperty(e, "HttpExecutor", { enumerable: !0, get: function() {
      return r.HttpExecutor;
    } }), Object.defineProperty(e, "parseJson", { enumerable: !0, get: function() {
      return r.parseJson;
    } }), Object.defineProperty(e, "safeGetHeader", { enumerable: !0, get: function() {
      return r.safeGetHeader;
    } }), Object.defineProperty(e, "safeStringifyJson", { enumerable: !0, get: function() {
      return r.safeStringifyJson;
    } });
    var i = A0();
    Object.defineProperty(e, "MemoLazy", { enumerable: !0, get: function() {
      return i.MemoLazy;
    } });
    var o = Um();
    Object.defineProperty(e, "ProgressCallbackTransform", { enumerable: !0, get: function() {
      return o.ProgressCallbackTransform;
    } });
    var s = P0();
    Object.defineProperty(e, "getS3LikeProviderBaseUrl", { enumerable: !0, get: function() {
      return s.getS3LikeProviderBaseUrl;
    } }), Object.defineProperty(e, "githubUrl", { enumerable: !0, get: function() {
      return s.githubUrl;
    } }), Object.defineProperty(e, "githubTagPrefix", { enumerable: !0, get: function() {
      return s.githubTagPrefix;
    } });
    var a = I0();
    Object.defineProperty(e, "retry", { enumerable: !0, get: function() {
      return a.retry;
    } });
    var c = D0();
    Object.defineProperty(e, "parseDn", { enumerable: !0, get: function() {
      return c.parseDn;
    } });
    var d = x0();
    Object.defineProperty(e, "UUID", { enumerable: !0, get: function() {
      return d.UUID;
    } });
    var l = O0();
    Object.defineProperty(e, "parseXml", { enumerable: !0, get: function() {
      return l.parseXml;
    } }), Object.defineProperty(e, "XElement", { enumerable: !0, get: function() {
      return l.XElement;
    } }), e.CURRENT_APP_INSTALLER_FILE_NAME = "installer.exe", e.CURRENT_APP_PACKAGE_FILE_NAME = "package.7z";
    function f(u) {
      return u == null ? [] : Array.isArray(u) ? u : [u];
    }
  })(da)), da;
}
var ct = {}, ns = {}, un = {}, cf;
function Ti() {
  if (cf) return un;
  cf = 1;
  function e(s) {
    return typeof s > "u" || s === null;
  }
  function t(s) {
    return typeof s == "object" && s !== null;
  }
  function n(s) {
    return Array.isArray(s) ? s : e(s) ? [] : [s];
  }
  function r(s, a) {
    var c, d, l, f;
    if (a)
      for (f = Object.keys(a), c = 0, d = f.length; c < d; c += 1)
        l = f[c], s[l] = a[l];
    return s;
  }
  function i(s, a) {
    var c = "", d;
    for (d = 0; d < a; d += 1)
      c += s;
    return c;
  }
  function o(s) {
    return s === 0 && Number.NEGATIVE_INFINITY === 1 / s;
  }
  return un.isNothing = e, un.isObject = t, un.toArray = n, un.repeat = i, un.isNegativeZero = o, un.extend = r, un;
}
var ya, lf;
function Ri() {
  if (lf) return ya;
  lf = 1;
  function e(n, r) {
    var i = "", o = n.reason || "(unknown reason)";
    return n.mark ? (n.mark.name && (i += 'in "' + n.mark.name + '" '), i += "(" + (n.mark.line + 1) + ":" + (n.mark.column + 1) + ")", !r && n.mark.snippet && (i += `

` + n.mark.snippet), o + " " + i) : o;
  }
  function t(n, r) {
    Error.call(this), this.name = "YAMLException", this.reason = n, this.mark = r, this.message = e(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
  }
  return t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t.prototype.toString = function(r) {
    return this.name + ": " + e(this, r);
  }, ya = t, ya;
}
var va, uf;
function L0() {
  if (uf) return va;
  uf = 1;
  var e = Ti();
  function t(i, o, s, a, c) {
    var d = "", l = "", f = Math.floor(c / 2) - 1;
    return a - o > f && (d = " ... ", o = a - f + d.length), s - a > f && (l = " ...", s = a + f - l.length), {
      str: d + i.slice(o, s).replace(/\t/g, "→") + l,
      pos: a - o + d.length
      // relative position
    };
  }
  function n(i, o) {
    return e.repeat(" ", o - i.length) + i;
  }
  function r(i, o) {
    if (o = Object.create(o || null), !i.buffer) return null;
    o.maxLength || (o.maxLength = 79), typeof o.indent != "number" && (o.indent = 1), typeof o.linesBefore != "number" && (o.linesBefore = 3), typeof o.linesAfter != "number" && (o.linesAfter = 2);
    for (var s = /\r?\n|\r|\0/g, a = [0], c = [], d, l = -1; d = s.exec(i.buffer); )
      c.push(d.index), a.push(d.index + d[0].length), i.position <= d.index && l < 0 && (l = a.length - 2);
    l < 0 && (l = a.length - 1);
    var f = "", u, p, g = Math.min(i.line + o.linesAfter, c.length).toString().length, y = o.maxLength - (o.indent + g + 3);
    for (u = 1; u <= o.linesBefore && !(l - u < 0); u++)
      p = t(
        i.buffer,
        a[l - u],
        c[l - u],
        i.position - (a[l] - a[l - u]),
        y
      ), f = e.repeat(" ", o.indent) + n((i.line - u + 1).toString(), g) + " | " + p.str + `
` + f;
    for (p = t(i.buffer, a[l], c[l], i.position, y), f += e.repeat(" ", o.indent) + n((i.line + 1).toString(), g) + " | " + p.str + `
`, f += e.repeat("-", o.indent + g + 3 + p.pos) + `^
`, u = 1; u <= o.linesAfter && !(l + u >= c.length); u++)
      p = t(
        i.buffer,
        a[l + u],
        c[l + u],
        i.position - (a[l] - a[l + u]),
        y
      ), f += e.repeat(" ", o.indent) + n((i.line + u + 1).toString(), g) + " | " + p.str + `
`;
    return f.replace(/\n$/, "");
  }
  return va = r, va;
}
var wa, df;
function ft() {
  if (df) return wa;
  df = 1;
  var e = Ri(), t = [
    "kind",
    "multi",
    "resolve",
    "construct",
    "instanceOf",
    "predicate",
    "represent",
    "representName",
    "defaultStyle",
    "styleAliases"
  ], n = [
    "scalar",
    "sequence",
    "mapping"
  ];
  function r(o) {
    var s = {};
    return o !== null && Object.keys(o).forEach(function(a) {
      o[a].forEach(function(c) {
        s[String(c)] = a;
      });
    }), s;
  }
  function i(o, s) {
    if (s = s || {}, Object.keys(s).forEach(function(a) {
      if (t.indexOf(a) === -1)
        throw new e('Unknown option "' + a + '" is met in definition of "' + o + '" YAML type.');
    }), this.options = s, this.tag = o, this.kind = s.kind || null, this.resolve = s.resolve || function() {
      return !0;
    }, this.construct = s.construct || function(a) {
      return a;
    }, this.instanceOf = s.instanceOf || null, this.predicate = s.predicate || null, this.represent = s.represent || null, this.representName = s.representName || null, this.defaultStyle = s.defaultStyle || null, this.multi = s.multi || !1, this.styleAliases = r(s.styleAliases || null), n.indexOf(this.kind) === -1)
      throw new e('Unknown kind "' + this.kind + '" is specified for "' + o + '" YAML type.');
  }
  return wa = i, wa;
}
var Ea, ff;
function Mm() {
  if (ff) return Ea;
  ff = 1;
  var e = Ri(), t = ft();
  function n(o, s) {
    var a = [];
    return o[s].forEach(function(c) {
      var d = a.length;
      a.forEach(function(l, f) {
        l.tag === c.tag && l.kind === c.kind && l.multi === c.multi && (d = f);
      }), a[d] = c;
    }), a;
  }
  function r() {
    var o = {
      scalar: {},
      sequence: {},
      mapping: {},
      fallback: {},
      multi: {
        scalar: [],
        sequence: [],
        mapping: [],
        fallback: []
      }
    }, s, a;
    function c(d) {
      d.multi ? (o.multi[d.kind].push(d), o.multi.fallback.push(d)) : o[d.kind][d.tag] = o.fallback[d.tag] = d;
    }
    for (s = 0, a = arguments.length; s < a; s += 1)
      arguments[s].forEach(c);
    return o;
  }
  function i(o) {
    return this.extend(o);
  }
  return i.prototype.extend = function(s) {
    var a = [], c = [];
    if (s instanceof t)
      c.push(s);
    else if (Array.isArray(s))
      c = c.concat(s);
    else if (s && (Array.isArray(s.implicit) || Array.isArray(s.explicit)))
      s.implicit && (a = a.concat(s.implicit)), s.explicit && (c = c.concat(s.explicit));
    else
      throw new e("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
    a.forEach(function(l) {
      if (!(l instanceof t))
        throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
      if (l.loadKind && l.loadKind !== "scalar")
        throw new e("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
      if (l.multi)
        throw new e("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
    }), c.forEach(function(l) {
      if (!(l instanceof t))
        throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
    });
    var d = Object.create(i.prototype);
    return d.implicit = (this.implicit || []).concat(a), d.explicit = (this.explicit || []).concat(c), d.compiledImplicit = n(d, "implicit"), d.compiledExplicit = n(d, "explicit"), d.compiledTypeMap = r(d.compiledImplicit, d.compiledExplicit), d;
  }, Ea = i, Ea;
}
var _a, hf;
function Bm() {
  if (hf) return _a;
  hf = 1;
  var e = ft();
  return _a = new e("tag:yaml.org,2002:str", {
    kind: "scalar",
    construct: function(t) {
      return t !== null ? t : "";
    }
  }), _a;
}
var ba, pf;
function $m() {
  if (pf) return ba;
  pf = 1;
  var e = ft();
  return ba = new e("tag:yaml.org,2002:seq", {
    kind: "sequence",
    construct: function(t) {
      return t !== null ? t : [];
    }
  }), ba;
}
var Sa, mf;
function qm() {
  if (mf) return Sa;
  mf = 1;
  var e = ft();
  return Sa = new e("tag:yaml.org,2002:map", {
    kind: "mapping",
    construct: function(t) {
      return t !== null ? t : {};
    }
  }), Sa;
}
var Ca, gf;
function Wm() {
  if (gf) return Ca;
  gf = 1;
  var e = Mm();
  return Ca = new e({
    explicit: [
      Bm(),
      $m(),
      qm()
    ]
  }), Ca;
}
var Ta, yf;
function Hm() {
  if (yf) return Ta;
  yf = 1;
  var e = ft();
  function t(i) {
    if (i === null) return !0;
    var o = i.length;
    return o === 1 && i === "~" || o === 4 && (i === "null" || i === "Null" || i === "NULL");
  }
  function n() {
    return null;
  }
  function r(i) {
    return i === null;
  }
  return Ta = new e("tag:yaml.org,2002:null", {
    kind: "scalar",
    resolve: t,
    construct: n,
    predicate: r,
    represent: {
      canonical: function() {
        return "~";
      },
      lowercase: function() {
        return "null";
      },
      uppercase: function() {
        return "NULL";
      },
      camelcase: function() {
        return "Null";
      },
      empty: function() {
        return "";
      }
    },
    defaultStyle: "lowercase"
  }), Ta;
}
var Ra, vf;
function jm() {
  if (vf) return Ra;
  vf = 1;
  var e = ft();
  function t(i) {
    if (i === null) return !1;
    var o = i.length;
    return o === 4 && (i === "true" || i === "True" || i === "TRUE") || o === 5 && (i === "false" || i === "False" || i === "FALSE");
  }
  function n(i) {
    return i === "true" || i === "True" || i === "TRUE";
  }
  function r(i) {
    return Object.prototype.toString.call(i) === "[object Boolean]";
  }
  return Ra = new e("tag:yaml.org,2002:bool", {
    kind: "scalar",
    resolve: t,
    construct: n,
    predicate: r,
    represent: {
      lowercase: function(i) {
        return i ? "true" : "false";
      },
      uppercase: function(i) {
        return i ? "TRUE" : "FALSE";
      },
      camelcase: function(i) {
        return i ? "True" : "False";
      }
    },
    defaultStyle: "lowercase"
  }), Ra;
}
var Aa, wf;
function Gm() {
  if (wf) return Aa;
  wf = 1;
  var e = Ti(), t = ft();
  function n(c) {
    return 48 <= c && c <= 57 || 65 <= c && c <= 70 || 97 <= c && c <= 102;
  }
  function r(c) {
    return 48 <= c && c <= 55;
  }
  function i(c) {
    return 48 <= c && c <= 57;
  }
  function o(c) {
    if (c === null) return !1;
    var d = c.length, l = 0, f = !1, u;
    if (!d) return !1;
    if (u = c[l], (u === "-" || u === "+") && (u = c[++l]), u === "0") {
      if (l + 1 === d) return !0;
      if (u = c[++l], u === "b") {
        for (l++; l < d; l++)
          if (u = c[l], u !== "_") {
            if (u !== "0" && u !== "1") return !1;
            f = !0;
          }
        return f && u !== "_";
      }
      if (u === "x") {
        for (l++; l < d; l++)
          if (u = c[l], u !== "_") {
            if (!n(c.charCodeAt(l))) return !1;
            f = !0;
          }
        return f && u !== "_";
      }
      if (u === "o") {
        for (l++; l < d; l++)
          if (u = c[l], u !== "_") {
            if (!r(c.charCodeAt(l))) return !1;
            f = !0;
          }
        return f && u !== "_";
      }
    }
    if (u === "_") return !1;
    for (; l < d; l++)
      if (u = c[l], u !== "_") {
        if (!i(c.charCodeAt(l)))
          return !1;
        f = !0;
      }
    return !(!f || u === "_");
  }
  function s(c) {
    var d = c, l = 1, f;
    if (d.indexOf("_") !== -1 && (d = d.replace(/_/g, "")), f = d[0], (f === "-" || f === "+") && (f === "-" && (l = -1), d = d.slice(1), f = d[0]), d === "0") return 0;
    if (f === "0") {
      if (d[1] === "b") return l * parseInt(d.slice(2), 2);
      if (d[1] === "x") return l * parseInt(d.slice(2), 16);
      if (d[1] === "o") return l * parseInt(d.slice(2), 8);
    }
    return l * parseInt(d, 10);
  }
  function a(c) {
    return Object.prototype.toString.call(c) === "[object Number]" && c % 1 === 0 && !e.isNegativeZero(c);
  }
  return Aa = new t("tag:yaml.org,2002:int", {
    kind: "scalar",
    resolve: o,
    construct: s,
    predicate: a,
    represent: {
      binary: function(c) {
        return c >= 0 ? "0b" + c.toString(2) : "-0b" + c.toString(2).slice(1);
      },
      octal: function(c) {
        return c >= 0 ? "0o" + c.toString(8) : "-0o" + c.toString(8).slice(1);
      },
      decimal: function(c) {
        return c.toString(10);
      },
      /* eslint-disable max-len */
      hexadecimal: function(c) {
        return c >= 0 ? "0x" + c.toString(16).toUpperCase() : "-0x" + c.toString(16).toUpperCase().slice(1);
      }
    },
    defaultStyle: "decimal",
    styleAliases: {
      binary: [2, "bin"],
      octal: [8, "oct"],
      decimal: [10, "dec"],
      hexadecimal: [16, "hex"]
    }
  }), Aa;
}
var Pa, Ef;
function zm() {
  if (Ef) return Pa;
  Ef = 1;
  var e = Ti(), t = ft(), n = new RegExp(
    // 2.5e4, 2.5 and integers
    "^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  );
  function r(c) {
    return !(c === null || !n.test(c) || // Quick hack to not allow integers end with `_`
    // Probably should update regexp & check speed
    c[c.length - 1] === "_");
  }
  function i(c) {
    var d, l;
    return d = c.replace(/_/g, "").toLowerCase(), l = d[0] === "-" ? -1 : 1, "+-".indexOf(d[0]) >= 0 && (d = d.slice(1)), d === ".inf" ? l === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : d === ".nan" ? NaN : l * parseFloat(d, 10);
  }
  var o = /^[-+]?[0-9]+e/;
  function s(c, d) {
    var l;
    if (isNaN(c))
      switch (d) {
        case "lowercase":
          return ".nan";
        case "uppercase":
          return ".NAN";
        case "camelcase":
          return ".NaN";
      }
    else if (Number.POSITIVE_INFINITY === c)
      switch (d) {
        case "lowercase":
          return ".inf";
        case "uppercase":
          return ".INF";
        case "camelcase":
          return ".Inf";
      }
    else if (Number.NEGATIVE_INFINITY === c)
      switch (d) {
        case "lowercase":
          return "-.inf";
        case "uppercase":
          return "-.INF";
        case "camelcase":
          return "-.Inf";
      }
    else if (e.isNegativeZero(c))
      return "-0.0";
    return l = c.toString(10), o.test(l) ? l.replace("e", ".e") : l;
  }
  function a(c) {
    return Object.prototype.toString.call(c) === "[object Number]" && (c % 1 !== 0 || e.isNegativeZero(c));
  }
  return Pa = new t("tag:yaml.org,2002:float", {
    kind: "scalar",
    resolve: r,
    construct: i,
    predicate: a,
    represent: s,
    defaultStyle: "lowercase"
  }), Pa;
}
var Ia, _f;
function Vm() {
  return _f || (_f = 1, Ia = Wm().extend({
    implicit: [
      Hm(),
      jm(),
      Gm(),
      zm()
    ]
  })), Ia;
}
var Da, bf;
function Km() {
  return bf || (bf = 1, Da = Vm()), Da;
}
var xa, Sf;
function Ym() {
  if (Sf) return xa;
  Sf = 1;
  var e = ft(), t = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"
  ), n = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"
  );
  function r(s) {
    return s === null ? !1 : t.exec(s) !== null || n.exec(s) !== null;
  }
  function i(s) {
    var a, c, d, l, f, u, p, g = 0, y = null, m, E, T;
    if (a = t.exec(s), a === null && (a = n.exec(s)), a === null) throw new Error("Date resolve error");
    if (c = +a[1], d = +a[2] - 1, l = +a[3], !a[4])
      return new Date(Date.UTC(c, d, l));
    if (f = +a[4], u = +a[5], p = +a[6], a[7]) {
      for (g = a[7].slice(0, 3); g.length < 3; )
        g += "0";
      g = +g;
    }
    return a[9] && (m = +a[10], E = +(a[11] || 0), y = (m * 60 + E) * 6e4, a[9] === "-" && (y = -y)), T = new Date(Date.UTC(c, d, l, f, u, p, g)), y && T.setTime(T.getTime() - y), T;
  }
  function o(s) {
    return s.toISOString();
  }
  return xa = new e("tag:yaml.org,2002:timestamp", {
    kind: "scalar",
    resolve: r,
    construct: i,
    instanceOf: Date,
    represent: o
  }), xa;
}
var Na, Cf;
function Xm() {
  if (Cf) return Na;
  Cf = 1;
  var e = ft();
  function t(n) {
    return n === "<<" || n === null;
  }
  return Na = new e("tag:yaml.org,2002:merge", {
    kind: "scalar",
    resolve: t
  }), Na;
}
var Oa, Tf;
function Jm() {
  if (Tf) return Oa;
  Tf = 1;
  var e = ft(), t = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;
  function n(s) {
    if (s === null) return !1;
    var a, c, d = 0, l = s.length, f = t;
    for (c = 0; c < l; c++)
      if (a = f.indexOf(s.charAt(c)), !(a > 64)) {
        if (a < 0) return !1;
        d += 6;
      }
    return d % 8 === 0;
  }
  function r(s) {
    var a, c, d = s.replace(/[\r\n=]/g, ""), l = d.length, f = t, u = 0, p = [];
    for (a = 0; a < l; a++)
      a % 4 === 0 && a && (p.push(u >> 16 & 255), p.push(u >> 8 & 255), p.push(u & 255)), u = u << 6 | f.indexOf(d.charAt(a));
    return c = l % 4 * 6, c === 0 ? (p.push(u >> 16 & 255), p.push(u >> 8 & 255), p.push(u & 255)) : c === 18 ? (p.push(u >> 10 & 255), p.push(u >> 2 & 255)) : c === 12 && p.push(u >> 4 & 255), new Uint8Array(p);
  }
  function i(s) {
    var a = "", c = 0, d, l, f = s.length, u = t;
    for (d = 0; d < f; d++)
      d % 3 === 0 && d && (a += u[c >> 18 & 63], a += u[c >> 12 & 63], a += u[c >> 6 & 63], a += u[c & 63]), c = (c << 8) + s[d];
    return l = f % 3, l === 0 ? (a += u[c >> 18 & 63], a += u[c >> 12 & 63], a += u[c >> 6 & 63], a += u[c & 63]) : l === 2 ? (a += u[c >> 10 & 63], a += u[c >> 4 & 63], a += u[c << 2 & 63], a += u[64]) : l === 1 && (a += u[c >> 2 & 63], a += u[c << 4 & 63], a += u[64], a += u[64]), a;
  }
  function o(s) {
    return Object.prototype.toString.call(s) === "[object Uint8Array]";
  }
  return Oa = new e("tag:yaml.org,2002:binary", {
    kind: "scalar",
    resolve: n,
    construct: r,
    predicate: o,
    represent: i
  }), Oa;
}
var La, Rf;
function Qm() {
  if (Rf) return La;
  Rf = 1;
  var e = ft(), t = Object.prototype.hasOwnProperty, n = Object.prototype.toString;
  function r(o) {
    if (o === null) return !0;
    var s = [], a, c, d, l, f, u = o;
    for (a = 0, c = u.length; a < c; a += 1) {
      if (d = u[a], f = !1, n.call(d) !== "[object Object]") return !1;
      for (l in d)
        if (t.call(d, l))
          if (!f) f = !0;
          else return !1;
      if (!f) return !1;
      if (s.indexOf(l) === -1) s.push(l);
      else return !1;
    }
    return !0;
  }
  function i(o) {
    return o !== null ? o : [];
  }
  return La = new e("tag:yaml.org,2002:omap", {
    kind: "sequence",
    resolve: r,
    construct: i
  }), La;
}
var ka, Af;
function Zm() {
  if (Af) return ka;
  Af = 1;
  var e = ft(), t = Object.prototype.toString;
  function n(i) {
    if (i === null) return !0;
    var o, s, a, c, d, l = i;
    for (d = new Array(l.length), o = 0, s = l.length; o < s; o += 1) {
      if (a = l[o], t.call(a) !== "[object Object]" || (c = Object.keys(a), c.length !== 1)) return !1;
      d[o] = [c[0], a[c[0]]];
    }
    return !0;
  }
  function r(i) {
    if (i === null) return [];
    var o, s, a, c, d, l = i;
    for (d = new Array(l.length), o = 0, s = l.length; o < s; o += 1)
      a = l[o], c = Object.keys(a), d[o] = [c[0], a[c[0]]];
    return d;
  }
  return ka = new e("tag:yaml.org,2002:pairs", {
    kind: "sequence",
    resolve: n,
    construct: r
  }), ka;
}
var Fa, Pf;
function eg() {
  if (Pf) return Fa;
  Pf = 1;
  var e = ft(), t = Object.prototype.hasOwnProperty;
  function n(i) {
    if (i === null) return !0;
    var o, s = i;
    for (o in s)
      if (t.call(s, o) && s[o] !== null)
        return !1;
    return !0;
  }
  function r(i) {
    return i !== null ? i : {};
  }
  return Fa = new e("tag:yaml.org,2002:set", {
    kind: "mapping",
    resolve: n,
    construct: r
  }), Fa;
}
var Ua, If;
function _l() {
  return If || (If = 1, Ua = Km().extend({
    implicit: [
      Ym(),
      Xm()
    ],
    explicit: [
      Jm(),
      Qm(),
      Zm(),
      eg()
    ]
  })), Ua;
}
var Df;
function k0() {
  if (Df) return ns;
  Df = 1;
  var e = Ti(), t = Ri(), n = L0(), r = _l(), i = Object.prototype.hasOwnProperty, o = 1, s = 2, a = 3, c = 4, d = 1, l = 2, f = 3, u = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, p = /[\x85\u2028\u2029]/, g = /[,\[\]\{\}]/, y = /^(?:!|!!|![a-z\-]+!)$/i, m = /^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;
  function E(h) {
    return Object.prototype.toString.call(h);
  }
  function T(h) {
    return h === 10 || h === 13;
  }
  function A(h) {
    return h === 9 || h === 32;
  }
  function D(h) {
    return h === 9 || h === 32 || h === 10 || h === 13;
  }
  function w(h) {
    return h === 44 || h === 91 || h === 93 || h === 123 || h === 125;
  }
  function b(h) {
    var H;
    return 48 <= h && h <= 57 ? h - 48 : (H = h | 32, 97 <= H && H <= 102 ? H - 97 + 10 : -1);
  }
  function _(h) {
    return h === 120 ? 2 : h === 117 ? 4 : h === 85 ? 8 : 0;
  }
  function v(h) {
    return 48 <= h && h <= 57 ? h - 48 : -1;
  }
  function P(h) {
    return h === 48 ? "\0" : h === 97 ? "\x07" : h === 98 ? "\b" : h === 116 || h === 9 ? "	" : h === 110 ? `
` : h === 118 ? "\v" : h === 102 ? "\f" : h === 114 ? "\r" : h === 101 ? "\x1B" : h === 32 ? " " : h === 34 ? '"' : h === 47 ? "/" : h === 92 ? "\\" : h === 78 ? "" : h === 95 ? " " : h === 76 ? "\u2028" : h === 80 ? "\u2029" : "";
  }
  function C(h) {
    return h <= 65535 ? String.fromCharCode(h) : String.fromCharCode(
      (h - 65536 >> 10) + 55296,
      (h - 65536 & 1023) + 56320
    );
  }
  function U(h, H, K) {
    H === "__proto__" ? Object.defineProperty(h, H, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: K
    }) : h[H] = K;
  }
  for (var F = new Array(256), M = new Array(256), N = 0; N < 256; N++)
    F[N] = P(N) ? 1 : 0, M[N] = P(N);
  function k(h, H) {
    this.input = h, this.filename = H.filename || null, this.schema = H.schema || r, this.onWarning = H.onWarning || null, this.legacy = H.legacy || !1, this.json = H.json || !1, this.listener = H.listener || null, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = h.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.firstTabInLine = -1, this.documents = [];
  }
  function B(h, H) {
    var K = {
      name: h.filename,
      buffer: h.input.slice(0, -1),
      // omit trailing \0
      position: h.position,
      line: h.line,
      column: h.position - h.lineStart
    };
    return K.snippet = n(K), new t(H, K);
  }
  function O(h, H) {
    throw B(h, H);
  }
  function G(h, H) {
    h.onWarning && h.onWarning.call(null, B(h, H));
  }
  var Y = {
    YAML: function(H, K, le) {
      var X, ce, oe;
      H.version !== null && O(H, "duplication of %YAML directive"), le.length !== 1 && O(H, "YAML directive accepts exactly one argument"), X = /^([0-9]+)\.([0-9]+)$/.exec(le[0]), X === null && O(H, "ill-formed argument of the YAML directive"), ce = parseInt(X[1], 10), oe = parseInt(X[2], 10), ce !== 1 && O(H, "unacceptable YAML version of the document"), H.version = le[0], H.checkLineBreaks = oe < 2, oe !== 1 && oe !== 2 && G(H, "unsupported YAML version of the document");
    },
    TAG: function(H, K, le) {
      var X, ce;
      le.length !== 2 && O(H, "TAG directive accepts exactly two arguments"), X = le[0], ce = le[1], y.test(X) || O(H, "ill-formed tag handle (first argument) of the TAG directive"), i.call(H.tagMap, X) && O(H, 'there is a previously declared suffix for "' + X + '" tag handle'), m.test(ce) || O(H, "ill-formed tag prefix (second argument) of the TAG directive");
      try {
        ce = decodeURIComponent(ce);
      } catch {
        O(H, "tag prefix is malformed: " + ce);
      }
      H.tagMap[X] = ce;
    }
  };
  function se(h, H, K, le) {
    var X, ce, oe, fe;
    if (H < K) {
      if (fe = h.input.slice(H, K), le)
        for (X = 0, ce = fe.length; X < ce; X += 1)
          oe = fe.charCodeAt(X), oe === 9 || 32 <= oe && oe <= 1114111 || O(h, "expected valid JSON character");
      else u.test(fe) && O(h, "the stream contains non-printable characters");
      h.result += fe;
    }
  }
  function Ee(h, H, K, le) {
    var X, ce, oe, fe;
    for (e.isObject(K) || O(h, "cannot merge mappings; the provided source object is unacceptable"), X = Object.keys(K), oe = 0, fe = X.length; oe < fe; oe += 1)
      ce = X[oe], i.call(H, ce) || (U(H, ce, K[ce]), le[ce] = !0);
  }
  function re(h, H, K, le, X, ce, oe, fe, pe) {
    var Te, _e;
    if (Array.isArray(X))
      for (X = Array.prototype.slice.call(X), Te = 0, _e = X.length; Te < _e; Te += 1)
        Array.isArray(X[Te]) && O(h, "nested arrays are not supported inside keys"), typeof X == "object" && E(X[Te]) === "[object Object]" && (X[Te] = "[object Object]");
    if (typeof X == "object" && E(X) === "[object Object]" && (X = "[object Object]"), X = String(X), H === null && (H = {}), le === "tag:yaml.org,2002:merge")
      if (Array.isArray(ce))
        for (Te = 0, _e = ce.length; Te < _e; Te += 1)
          Ee(h, H, ce[Te], K);
      else
        Ee(h, H, ce, K);
    else
      !h.json && !i.call(K, X) && i.call(H, X) && (h.line = oe || h.line, h.lineStart = fe || h.lineStart, h.position = pe || h.position, O(h, "duplicated mapping key")), U(H, X, ce), delete K[X];
    return H;
  }
  function Ie(h) {
    var H;
    H = h.input.charCodeAt(h.position), H === 10 ? h.position++ : H === 13 ? (h.position++, h.input.charCodeAt(h.position) === 10 && h.position++) : O(h, "a line break is expected"), h.line += 1, h.lineStart = h.position, h.firstTabInLine = -1;
  }
  function Re(h, H, K) {
    for (var le = 0, X = h.input.charCodeAt(h.position); X !== 0; ) {
      for (; A(X); )
        X === 9 && h.firstTabInLine === -1 && (h.firstTabInLine = h.position), X = h.input.charCodeAt(++h.position);
      if (H && X === 35)
        do
          X = h.input.charCodeAt(++h.position);
        while (X !== 10 && X !== 13 && X !== 0);
      if (T(X))
        for (Ie(h), X = h.input.charCodeAt(h.position), le++, h.lineIndent = 0; X === 32; )
          h.lineIndent++, X = h.input.charCodeAt(++h.position);
      else
        break;
    }
    return K !== -1 && le !== 0 && h.lineIndent < K && G(h, "deficient indentation"), le;
  }
  function te(h) {
    var H = h.position, K;
    return K = h.input.charCodeAt(H), !!((K === 45 || K === 46) && K === h.input.charCodeAt(H + 1) && K === h.input.charCodeAt(H + 2) && (H += 3, K = h.input.charCodeAt(H), K === 0 || D(K)));
  }
  function Se(h, H) {
    H === 1 ? h.result += " " : H > 1 && (h.result += e.repeat(`
`, H - 1));
  }
  function De(h, H, K) {
    var le, X, ce, oe, fe, pe, Te, _e, ye = h.kind, I = h.result, j;
    if (j = h.input.charCodeAt(h.position), D(j) || w(j) || j === 35 || j === 38 || j === 42 || j === 33 || j === 124 || j === 62 || j === 39 || j === 34 || j === 37 || j === 64 || j === 96 || (j === 63 || j === 45) && (X = h.input.charCodeAt(h.position + 1), D(X) || K && w(X)))
      return !1;
    for (h.kind = "scalar", h.result = "", ce = oe = h.position, fe = !1; j !== 0; ) {
      if (j === 58) {
        if (X = h.input.charCodeAt(h.position + 1), D(X) || K && w(X))
          break;
      } else if (j === 35) {
        if (le = h.input.charCodeAt(h.position - 1), D(le))
          break;
      } else {
        if (h.position === h.lineStart && te(h) || K && w(j))
          break;
        if (T(j))
          if (pe = h.line, Te = h.lineStart, _e = h.lineIndent, Re(h, !1, -1), h.lineIndent >= H) {
            fe = !0, j = h.input.charCodeAt(h.position);
            continue;
          } else {
            h.position = oe, h.line = pe, h.lineStart = Te, h.lineIndent = _e;
            break;
          }
      }
      fe && (se(h, ce, oe, !1), Se(h, h.line - pe), ce = oe = h.position, fe = !1), A(j) || (oe = h.position + 1), j = h.input.charCodeAt(++h.position);
    }
    return se(h, ce, oe, !1), h.result ? !0 : (h.kind = ye, h.result = I, !1);
  }
  function Ue(h, H) {
    var K, le, X;
    if (K = h.input.charCodeAt(h.position), K !== 39)
      return !1;
    for (h.kind = "scalar", h.result = "", h.position++, le = X = h.position; (K = h.input.charCodeAt(h.position)) !== 0; )
      if (K === 39)
        if (se(h, le, h.position, !0), K = h.input.charCodeAt(++h.position), K === 39)
          le = h.position, h.position++, X = h.position;
        else
          return !0;
      else T(K) ? (se(h, le, X, !0), Se(h, Re(h, !1, H)), le = X = h.position) : h.position === h.lineStart && te(h) ? O(h, "unexpected end of the document within a single quoted scalar") : (h.position++, X = h.position);
    O(h, "unexpected end of the stream within a single quoted scalar");
  }
  function We(h, H) {
    var K, le, X, ce, oe, fe;
    if (fe = h.input.charCodeAt(h.position), fe !== 34)
      return !1;
    for (h.kind = "scalar", h.result = "", h.position++, K = le = h.position; (fe = h.input.charCodeAt(h.position)) !== 0; ) {
      if (fe === 34)
        return se(h, K, h.position, !0), h.position++, !0;
      if (fe === 92) {
        if (se(h, K, h.position, !0), fe = h.input.charCodeAt(++h.position), T(fe))
          Re(h, !1, H);
        else if (fe < 256 && F[fe])
          h.result += M[fe], h.position++;
        else if ((oe = _(fe)) > 0) {
          for (X = oe, ce = 0; X > 0; X--)
            fe = h.input.charCodeAt(++h.position), (oe = b(fe)) >= 0 ? ce = (ce << 4) + oe : O(h, "expected hexadecimal character");
          h.result += C(ce), h.position++;
        } else
          O(h, "unknown escape sequence");
        K = le = h.position;
      } else T(fe) ? (se(h, K, le, !0), Se(h, Re(h, !1, H)), K = le = h.position) : h.position === h.lineStart && te(h) ? O(h, "unexpected end of the document within a double quoted scalar") : (h.position++, le = h.position);
    }
    O(h, "unexpected end of the stream within a double quoted scalar");
  }
  function $e(h, H) {
    var K = !0, le, X, ce, oe = h.tag, fe, pe = h.anchor, Te, _e, ye, I, j, Z = /* @__PURE__ */ Object.create(null), J, ee, he, ae;
    if (ae = h.input.charCodeAt(h.position), ae === 91)
      _e = 93, j = !1, fe = [];
    else if (ae === 123)
      _e = 125, j = !0, fe = {};
    else
      return !1;
    for (h.anchor !== null && (h.anchorMap[h.anchor] = fe), ae = h.input.charCodeAt(++h.position); ae !== 0; ) {
      if (Re(h, !0, H), ae = h.input.charCodeAt(h.position), ae === _e)
        return h.position++, h.tag = oe, h.anchor = pe, h.kind = j ? "mapping" : "sequence", h.result = fe, !0;
      K ? ae === 44 && O(h, "expected the node content, but found ','") : O(h, "missed comma between flow collection entries"), ee = J = he = null, ye = I = !1, ae === 63 && (Te = h.input.charCodeAt(h.position + 1), D(Te) && (ye = I = !0, h.position++, Re(h, !0, H))), le = h.line, X = h.lineStart, ce = h.position, W(h, H, o, !1, !0), ee = h.tag, J = h.result, Re(h, !0, H), ae = h.input.charCodeAt(h.position), (I || h.line === le) && ae === 58 && (ye = !0, ae = h.input.charCodeAt(++h.position), Re(h, !0, H), W(h, H, o, !1, !0), he = h.result), j ? re(h, fe, Z, ee, J, he, le, X, ce) : ye ? fe.push(re(h, null, Z, ee, J, he, le, X, ce)) : fe.push(J), Re(h, !0, H), ae = h.input.charCodeAt(h.position), ae === 44 ? (K = !0, ae = h.input.charCodeAt(++h.position)) : K = !1;
    }
    O(h, "unexpected end of the stream within a flow collection");
  }
  function Fe(h, H) {
    var K, le, X = d, ce = !1, oe = !1, fe = H, pe = 0, Te = !1, _e, ye;
    if (ye = h.input.charCodeAt(h.position), ye === 124)
      le = !1;
    else if (ye === 62)
      le = !0;
    else
      return !1;
    for (h.kind = "scalar", h.result = ""; ye !== 0; )
      if (ye = h.input.charCodeAt(++h.position), ye === 43 || ye === 45)
        d === X ? X = ye === 43 ? f : l : O(h, "repeat of a chomping mode identifier");
      else if ((_e = v(ye)) >= 0)
        _e === 0 ? O(h, "bad explicit indentation width of a block scalar; it cannot be less than one") : oe ? O(h, "repeat of an indentation width identifier") : (fe = H + _e - 1, oe = !0);
      else
        break;
    if (A(ye)) {
      do
        ye = h.input.charCodeAt(++h.position);
      while (A(ye));
      if (ye === 35)
        do
          ye = h.input.charCodeAt(++h.position);
        while (!T(ye) && ye !== 0);
    }
    for (; ye !== 0; ) {
      for (Ie(h), h.lineIndent = 0, ye = h.input.charCodeAt(h.position); (!oe || h.lineIndent < fe) && ye === 32; )
        h.lineIndent++, ye = h.input.charCodeAt(++h.position);
      if (!oe && h.lineIndent > fe && (fe = h.lineIndent), T(ye)) {
        pe++;
        continue;
      }
      if (h.lineIndent < fe) {
        X === f ? h.result += e.repeat(`
`, ce ? 1 + pe : pe) : X === d && ce && (h.result += `
`);
        break;
      }
      for (le ? A(ye) ? (Te = !0, h.result += e.repeat(`
`, ce ? 1 + pe : pe)) : Te ? (Te = !1, h.result += e.repeat(`
`, pe + 1)) : pe === 0 ? ce && (h.result += " ") : h.result += e.repeat(`
`, pe) : h.result += e.repeat(`
`, ce ? 1 + pe : pe), ce = !0, oe = !0, pe = 0, K = h.position; !T(ye) && ye !== 0; )
        ye = h.input.charCodeAt(++h.position);
      se(h, K, h.position, !1);
    }
    return !0;
  }
  function R(h, H) {
    var K, le = h.tag, X = h.anchor, ce = [], oe, fe = !1, pe;
    if (h.firstTabInLine !== -1) return !1;
    for (h.anchor !== null && (h.anchorMap[h.anchor] = ce), pe = h.input.charCodeAt(h.position); pe !== 0 && (h.firstTabInLine !== -1 && (h.position = h.firstTabInLine, O(h, "tab characters must not be used in indentation")), !(pe !== 45 || (oe = h.input.charCodeAt(h.position + 1), !D(oe)))); ) {
      if (fe = !0, h.position++, Re(h, !0, -1) && h.lineIndent <= H) {
        ce.push(null), pe = h.input.charCodeAt(h.position);
        continue;
      }
      if (K = h.line, W(h, H, a, !1, !0), ce.push(h.result), Re(h, !0, -1), pe = h.input.charCodeAt(h.position), (h.line === K || h.lineIndent > H) && pe !== 0)
        O(h, "bad indentation of a sequence entry");
      else if (h.lineIndent < H)
        break;
    }
    return fe ? (h.tag = le, h.anchor = X, h.kind = "sequence", h.result = ce, !0) : !1;
  }
  function S(h, H, K) {
    var le, X, ce, oe, fe, pe, Te = h.tag, _e = h.anchor, ye = {}, I = /* @__PURE__ */ Object.create(null), j = null, Z = null, J = null, ee = !1, he = !1, ae;
    if (h.firstTabInLine !== -1) return !1;
    for (h.anchor !== null && (h.anchorMap[h.anchor] = ye), ae = h.input.charCodeAt(h.position); ae !== 0; ) {
      if (!ee && h.firstTabInLine !== -1 && (h.position = h.firstTabInLine, O(h, "tab characters must not be used in indentation")), le = h.input.charCodeAt(h.position + 1), ce = h.line, (ae === 63 || ae === 58) && D(le))
        ae === 63 ? (ee && (re(h, ye, I, j, Z, null, oe, fe, pe), j = Z = J = null), he = !0, ee = !0, X = !0) : ee ? (ee = !1, X = !0) : O(h, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), h.position += 1, ae = le;
      else {
        if (oe = h.line, fe = h.lineStart, pe = h.position, !W(h, K, s, !1, !0))
          break;
        if (h.line === ce) {
          for (ae = h.input.charCodeAt(h.position); A(ae); )
            ae = h.input.charCodeAt(++h.position);
          if (ae === 58)
            ae = h.input.charCodeAt(++h.position), D(ae) || O(h, "a whitespace character is expected after the key-value separator within a block mapping"), ee && (re(h, ye, I, j, Z, null, oe, fe, pe), j = Z = J = null), he = !0, ee = !1, X = !1, j = h.tag, Z = h.result;
          else if (he)
            O(h, "can not read an implicit mapping pair; a colon is missed");
          else
            return h.tag = Te, h.anchor = _e, !0;
        } else if (he)
          O(h, "can not read a block mapping entry; a multiline key may not be an implicit key");
        else
          return h.tag = Te, h.anchor = _e, !0;
      }
      if ((h.line === ce || h.lineIndent > H) && (ee && (oe = h.line, fe = h.lineStart, pe = h.position), W(h, H, c, !0, X) && (ee ? Z = h.result : J = h.result), ee || (re(h, ye, I, j, Z, J, oe, fe, pe), j = Z = J = null), Re(h, !0, -1), ae = h.input.charCodeAt(h.position)), (h.line === ce || h.lineIndent > H) && ae !== 0)
        O(h, "bad indentation of a mapping entry");
      else if (h.lineIndent < H)
        break;
    }
    return ee && re(h, ye, I, j, Z, null, oe, fe, pe), he && (h.tag = Te, h.anchor = _e, h.kind = "mapping", h.result = ye), he;
  }
  function q(h) {
    var H, K = !1, le = !1, X, ce, oe;
    if (oe = h.input.charCodeAt(h.position), oe !== 33) return !1;
    if (h.tag !== null && O(h, "duplication of a tag property"), oe = h.input.charCodeAt(++h.position), oe === 60 ? (K = !0, oe = h.input.charCodeAt(++h.position)) : oe === 33 ? (le = !0, X = "!!", oe = h.input.charCodeAt(++h.position)) : X = "!", H = h.position, K) {
      do
        oe = h.input.charCodeAt(++h.position);
      while (oe !== 0 && oe !== 62);
      h.position < h.length ? (ce = h.input.slice(H, h.position), oe = h.input.charCodeAt(++h.position)) : O(h, "unexpected end of the stream within a verbatim tag");
    } else {
      for (; oe !== 0 && !D(oe); )
        oe === 33 && (le ? O(h, "tag suffix cannot contain exclamation marks") : (X = h.input.slice(H - 1, h.position + 1), y.test(X) || O(h, "named tag handle cannot contain such characters"), le = !0, H = h.position + 1)), oe = h.input.charCodeAt(++h.position);
      ce = h.input.slice(H, h.position), g.test(ce) && O(h, "tag suffix cannot contain flow indicator characters");
    }
    ce && !m.test(ce) && O(h, "tag name cannot contain such characters: " + ce);
    try {
      ce = decodeURIComponent(ce);
    } catch {
      O(h, "tag name is malformed: " + ce);
    }
    return K ? h.tag = ce : i.call(h.tagMap, X) ? h.tag = h.tagMap[X] + ce : X === "!" ? h.tag = "!" + ce : X === "!!" ? h.tag = "tag:yaml.org,2002:" + ce : O(h, 'undeclared tag handle "' + X + '"'), !0;
  }
  function L(h) {
    var H, K;
    if (K = h.input.charCodeAt(h.position), K !== 38) return !1;
    for (h.anchor !== null && O(h, "duplication of an anchor property"), K = h.input.charCodeAt(++h.position), H = h.position; K !== 0 && !D(K) && !w(K); )
      K = h.input.charCodeAt(++h.position);
    return h.position === H && O(h, "name of an anchor node must contain at least one character"), h.anchor = h.input.slice(H, h.position), !0;
  }
  function Oe(h) {
    var H, K, le;
    if (le = h.input.charCodeAt(h.position), le !== 42) return !1;
    for (le = h.input.charCodeAt(++h.position), H = h.position; le !== 0 && !D(le) && !w(le); )
      le = h.input.charCodeAt(++h.position);
    return h.position === H && O(h, "name of an alias node must contain at least one character"), K = h.input.slice(H, h.position), i.call(h.anchorMap, K) || O(h, 'unidentified alias "' + K + '"'), h.result = h.anchorMap[K], Re(h, !0, -1), !0;
  }
  function W(h, H, K, le, X) {
    var ce, oe, fe, pe = 1, Te = !1, _e = !1, ye, I, j, Z, J, ee;
    if (h.listener !== null && h.listener("open", h), h.tag = null, h.anchor = null, h.kind = null, h.result = null, ce = oe = fe = c === K || a === K, le && Re(h, !0, -1) && (Te = !0, h.lineIndent > H ? pe = 1 : h.lineIndent === H ? pe = 0 : h.lineIndent < H && (pe = -1)), pe === 1)
      for (; q(h) || L(h); )
        Re(h, !0, -1) ? (Te = !0, fe = ce, h.lineIndent > H ? pe = 1 : h.lineIndent === H ? pe = 0 : h.lineIndent < H && (pe = -1)) : fe = !1;
    if (fe && (fe = Te || X), (pe === 1 || c === K) && (o === K || s === K ? J = H : J = H + 1, ee = h.position - h.lineStart, pe === 1 ? fe && (R(h, ee) || S(h, ee, J)) || $e(h, J) ? _e = !0 : (oe && Fe(h, J) || Ue(h, J) || We(h, J) ? _e = !0 : Oe(h) ? (_e = !0, (h.tag !== null || h.anchor !== null) && O(h, "alias node should not have any properties")) : De(h, J, o === K) && (_e = !0, h.tag === null && (h.tag = "?")), h.anchor !== null && (h.anchorMap[h.anchor] = h.result)) : pe === 0 && (_e = fe && R(h, ee))), h.tag === null)
      h.anchor !== null && (h.anchorMap[h.anchor] = h.result);
    else if (h.tag === "?") {
      for (h.result !== null && h.kind !== "scalar" && O(h, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + h.kind + '"'), ye = 0, I = h.implicitTypes.length; ye < I; ye += 1)
        if (Z = h.implicitTypes[ye], Z.resolve(h.result)) {
          h.result = Z.construct(h.result), h.tag = Z.tag, h.anchor !== null && (h.anchorMap[h.anchor] = h.result);
          break;
        }
    } else if (h.tag !== "!") {
      if (i.call(h.typeMap[h.kind || "fallback"], h.tag))
        Z = h.typeMap[h.kind || "fallback"][h.tag];
      else
        for (Z = null, j = h.typeMap.multi[h.kind || "fallback"], ye = 0, I = j.length; ye < I; ye += 1)
          if (h.tag.slice(0, j[ye].tag.length) === j[ye].tag) {
            Z = j[ye];
            break;
          }
      Z || O(h, "unknown tag !<" + h.tag + ">"), h.result !== null && Z.kind !== h.kind && O(h, "unacceptable node kind for !<" + h.tag + '> tag; it should be "' + Z.kind + '", not "' + h.kind + '"'), Z.resolve(h.result, h.tag) ? (h.result = Z.construct(h.result, h.tag), h.anchor !== null && (h.anchorMap[h.anchor] = h.result)) : O(h, "cannot resolve a node with !<" + h.tag + "> explicit tag");
    }
    return h.listener !== null && h.listener("close", h), h.tag !== null || h.anchor !== null || _e;
  }
  function V(h) {
    var H = h.position, K, le, X, ce = !1, oe;
    for (h.version = null, h.checkLineBreaks = h.legacy, h.tagMap = /* @__PURE__ */ Object.create(null), h.anchorMap = /* @__PURE__ */ Object.create(null); (oe = h.input.charCodeAt(h.position)) !== 0 && (Re(h, !0, -1), oe = h.input.charCodeAt(h.position), !(h.lineIndent > 0 || oe !== 37)); ) {
      for (ce = !0, oe = h.input.charCodeAt(++h.position), K = h.position; oe !== 0 && !D(oe); )
        oe = h.input.charCodeAt(++h.position);
      for (le = h.input.slice(K, h.position), X = [], le.length < 1 && O(h, "directive name must not be less than one character in length"); oe !== 0; ) {
        for (; A(oe); )
          oe = h.input.charCodeAt(++h.position);
        if (oe === 35) {
          do
            oe = h.input.charCodeAt(++h.position);
          while (oe !== 0 && !T(oe));
          break;
        }
        if (T(oe)) break;
        for (K = h.position; oe !== 0 && !D(oe); )
          oe = h.input.charCodeAt(++h.position);
        X.push(h.input.slice(K, h.position));
      }
      oe !== 0 && Ie(h), i.call(Y, le) ? Y[le](h, le, X) : G(h, 'unknown document directive "' + le + '"');
    }
    if (Re(h, !0, -1), h.lineIndent === 0 && h.input.charCodeAt(h.position) === 45 && h.input.charCodeAt(h.position + 1) === 45 && h.input.charCodeAt(h.position + 2) === 45 ? (h.position += 3, Re(h, !0, -1)) : ce && O(h, "directives end mark is expected"), W(h, h.lineIndent - 1, c, !1, !0), Re(h, !0, -1), h.checkLineBreaks && p.test(h.input.slice(H, h.position)) && G(h, "non-ASCII line breaks are interpreted as content"), h.documents.push(h.result), h.position === h.lineStart && te(h)) {
      h.input.charCodeAt(h.position) === 46 && (h.position += 3, Re(h, !0, -1));
      return;
    }
    if (h.position < h.length - 1)
      O(h, "end of the stream or a document separator is expected");
    else
      return;
  }
  function ue(h, H) {
    h = String(h), H = H || {}, h.length !== 0 && (h.charCodeAt(h.length - 1) !== 10 && h.charCodeAt(h.length - 1) !== 13 && (h += `
`), h.charCodeAt(0) === 65279 && (h = h.slice(1)));
    var K = new k(h, H), le = h.indexOf("\0");
    for (le !== -1 && (K.position = le, O(K, "null byte is not allowed in input")), K.input += "\0"; K.input.charCodeAt(K.position) === 32; )
      K.lineIndent += 1, K.position += 1;
    for (; K.position < K.length - 1; )
      V(K);
    return K.documents;
  }
  function ve(h, H, K) {
    H !== null && typeof H == "object" && typeof K > "u" && (K = H, H = null);
    var le = ue(h, K);
    if (typeof H != "function")
      return le;
    for (var X = 0, ce = le.length; X < ce; X += 1)
      H(le[X]);
  }
  function de(h, H) {
    var K = ue(h, H);
    if (K.length !== 0) {
      if (K.length === 1)
        return K[0];
      throw new t("expected a single document in the stream, but found more");
    }
  }
  return ns.loadAll = ve, ns.load = de, ns;
}
var Ma = {}, xf;
function F0() {
  if (xf) return Ma;
  xf = 1;
  var e = Ti(), t = Ri(), n = _l(), r = Object.prototype.toString, i = Object.prototype.hasOwnProperty, o = 65279, s = 9, a = 10, c = 13, d = 32, l = 33, f = 34, u = 35, p = 37, g = 38, y = 39, m = 42, E = 44, T = 45, A = 58, D = 61, w = 62, b = 63, _ = 64, v = 91, P = 93, C = 96, U = 123, F = 124, M = 125, N = {};
  N[0] = "\\0", N[7] = "\\a", N[8] = "\\b", N[9] = "\\t", N[10] = "\\n", N[11] = "\\v", N[12] = "\\f", N[13] = "\\r", N[27] = "\\e", N[34] = '\\"', N[92] = "\\\\", N[133] = "\\N", N[160] = "\\_", N[8232] = "\\L", N[8233] = "\\P";
  var k = [
    "y",
    "Y",
    "yes",
    "Yes",
    "YES",
    "on",
    "On",
    "ON",
    "n",
    "N",
    "no",
    "No",
    "NO",
    "off",
    "Off",
    "OFF"
  ], B = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
  function O(I, j) {
    var Z, J, ee, he, ae, me, Ce;
    if (j === null) return {};
    for (Z = {}, J = Object.keys(j), ee = 0, he = J.length; ee < he; ee += 1)
      ae = J[ee], me = String(j[ae]), ae.slice(0, 2) === "!!" && (ae = "tag:yaml.org,2002:" + ae.slice(2)), Ce = I.compiledTypeMap.fallback[ae], Ce && i.call(Ce.styleAliases, me) && (me = Ce.styleAliases[me]), Z[ae] = me;
    return Z;
  }
  function G(I) {
    var j, Z, J;
    if (j = I.toString(16).toUpperCase(), I <= 255)
      Z = "x", J = 2;
    else if (I <= 65535)
      Z = "u", J = 4;
    else if (I <= 4294967295)
      Z = "U", J = 8;
    else
      throw new t("code point within a string may not be greater than 0xFFFFFFFF");
    return "\\" + Z + e.repeat("0", J - j.length) + j;
  }
  var Y = 1, se = 2;
  function Ee(I) {
    this.schema = I.schema || n, this.indent = Math.max(1, I.indent || 2), this.noArrayIndent = I.noArrayIndent || !1, this.skipInvalid = I.skipInvalid || !1, this.flowLevel = e.isNothing(I.flowLevel) ? -1 : I.flowLevel, this.styleMap = O(this.schema, I.styles || null), this.sortKeys = I.sortKeys || !1, this.lineWidth = I.lineWidth || 80, this.noRefs = I.noRefs || !1, this.noCompatMode = I.noCompatMode || !1, this.condenseFlow = I.condenseFlow || !1, this.quotingType = I.quotingType === '"' ? se : Y, this.forceQuotes = I.forceQuotes || !1, this.replacer = typeof I.replacer == "function" ? I.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
  }
  function re(I, j) {
    for (var Z = e.repeat(" ", j), J = 0, ee = -1, he = "", ae, me = I.length; J < me; )
      ee = I.indexOf(`
`, J), ee === -1 ? (ae = I.slice(J), J = me) : (ae = I.slice(J, ee + 1), J = ee + 1), ae.length && ae !== `
` && (he += Z), he += ae;
    return he;
  }
  function Ie(I, j) {
    return `
` + e.repeat(" ", I.indent * j);
  }
  function Re(I, j) {
    var Z, J, ee;
    for (Z = 0, J = I.implicitTypes.length; Z < J; Z += 1)
      if (ee = I.implicitTypes[Z], ee.resolve(j))
        return !0;
    return !1;
  }
  function te(I) {
    return I === d || I === s;
  }
  function Se(I) {
    return 32 <= I && I <= 126 || 161 <= I && I <= 55295 && I !== 8232 && I !== 8233 || 57344 <= I && I <= 65533 && I !== o || 65536 <= I && I <= 1114111;
  }
  function De(I) {
    return Se(I) && I !== o && I !== c && I !== a;
  }
  function Ue(I, j, Z) {
    var J = De(I), ee = J && !te(I);
    return (
      // ns-plain-safe
      (Z ? (
        // c = flow-in
        J
      ) : J && I !== E && I !== v && I !== P && I !== U && I !== M) && I !== u && !(j === A && !ee) || De(j) && !te(j) && I === u || j === A && ee
    );
  }
  function We(I) {
    return Se(I) && I !== o && !te(I) && I !== T && I !== b && I !== A && I !== E && I !== v && I !== P && I !== U && I !== M && I !== u && I !== g && I !== m && I !== l && I !== F && I !== D && I !== w && I !== y && I !== f && I !== p && I !== _ && I !== C;
  }
  function $e(I) {
    return !te(I) && I !== A;
  }
  function Fe(I, j) {
    var Z = I.charCodeAt(j), J;
    return Z >= 55296 && Z <= 56319 && j + 1 < I.length && (J = I.charCodeAt(j + 1), J >= 56320 && J <= 57343) ? (Z - 55296) * 1024 + J - 56320 + 65536 : Z;
  }
  function R(I) {
    var j = /^\n* /;
    return j.test(I);
  }
  var S = 1, q = 2, L = 3, Oe = 4, W = 5;
  function V(I, j, Z, J, ee, he, ae, me) {
    var Ce, Ae = 0, Ge = null, Qe = !1, qe = !1, jn = J !== -1, xt = -1, bn = We(Fe(I, 0)) && $e(Fe(I, I.length - 1));
    if (j || ae)
      for (Ce = 0; Ce < I.length; Ae >= 65536 ? Ce += 2 : Ce++) {
        if (Ae = Fe(I, Ce), !Se(Ae))
          return W;
        bn = bn && Ue(Ae, Ge, me), Ge = Ae;
      }
    else {
      for (Ce = 0; Ce < I.length; Ae >= 65536 ? Ce += 2 : Ce++) {
        if (Ae = Fe(I, Ce), Ae === a)
          Qe = !0, jn && (qe = qe || // Foldable line = too long, and not more-indented.
          Ce - xt - 1 > J && I[xt + 1] !== " ", xt = Ce);
        else if (!Se(Ae))
          return W;
        bn = bn && Ue(Ae, Ge, me), Ge = Ae;
      }
      qe = qe || jn && Ce - xt - 1 > J && I[xt + 1] !== " ";
    }
    return !Qe && !qe ? bn && !ae && !ee(I) ? S : he === se ? W : q : Z > 9 && R(I) ? W : ae ? he === se ? W : q : qe ? Oe : L;
  }
  function ue(I, j, Z, J, ee) {
    I.dump = (function() {
      if (j.length === 0)
        return I.quotingType === se ? '""' : "''";
      if (!I.noCompatMode && (k.indexOf(j) !== -1 || B.test(j)))
        return I.quotingType === se ? '"' + j + '"' : "'" + j + "'";
      var he = I.indent * Math.max(1, Z), ae = I.lineWidth === -1 ? -1 : Math.max(Math.min(I.lineWidth, 40), I.lineWidth - he), me = J || I.flowLevel > -1 && Z >= I.flowLevel;
      function Ce(Ae) {
        return Re(I, Ae);
      }
      switch (V(
        j,
        me,
        I.indent,
        ae,
        Ce,
        I.quotingType,
        I.forceQuotes && !J,
        ee
      )) {
        case S:
          return j;
        case q:
          return "'" + j.replace(/'/g, "''") + "'";
        case L:
          return "|" + ve(j, I.indent) + de(re(j, he));
        case Oe:
          return ">" + ve(j, I.indent) + de(re(h(j, ae), he));
        case W:
          return '"' + K(j) + '"';
        default:
          throw new t("impossible error: invalid scalar style");
      }
    })();
  }
  function ve(I, j) {
    var Z = R(I) ? String(j) : "", J = I[I.length - 1] === `
`, ee = J && (I[I.length - 2] === `
` || I === `
`), he = ee ? "+" : J ? "" : "-";
    return Z + he + `
`;
  }
  function de(I) {
    return I[I.length - 1] === `
` ? I.slice(0, -1) : I;
  }
  function h(I, j) {
    for (var Z = /(\n+)([^\n]*)/g, J = (function() {
      var Ae = I.indexOf(`
`);
      return Ae = Ae !== -1 ? Ae : I.length, Z.lastIndex = Ae, H(I.slice(0, Ae), j);
    })(), ee = I[0] === `
` || I[0] === " ", he, ae; ae = Z.exec(I); ) {
      var me = ae[1], Ce = ae[2];
      he = Ce[0] === " ", J += me + (!ee && !he && Ce !== "" ? `
` : "") + H(Ce, j), ee = he;
    }
    return J;
  }
  function H(I, j) {
    if (I === "" || I[0] === " ") return I;
    for (var Z = / [^ ]/g, J, ee = 0, he, ae = 0, me = 0, Ce = ""; J = Z.exec(I); )
      me = J.index, me - ee > j && (he = ae > ee ? ae : me, Ce += `
` + I.slice(ee, he), ee = he + 1), ae = me;
    return Ce += `
`, I.length - ee > j && ae > ee ? Ce += I.slice(ee, ae) + `
` + I.slice(ae + 1) : Ce += I.slice(ee), Ce.slice(1);
  }
  function K(I) {
    for (var j = "", Z = 0, J, ee = 0; ee < I.length; Z >= 65536 ? ee += 2 : ee++)
      Z = Fe(I, ee), J = N[Z], !J && Se(Z) ? (j += I[ee], Z >= 65536 && (j += I[ee + 1])) : j += J || G(Z);
    return j;
  }
  function le(I, j, Z) {
    var J = "", ee = I.tag, he, ae, me;
    for (he = 0, ae = Z.length; he < ae; he += 1)
      me = Z[he], I.replacer && (me = I.replacer.call(Z, String(he), me)), (pe(I, j, me, !1, !1) || typeof me > "u" && pe(I, j, null, !1, !1)) && (J !== "" && (J += "," + (I.condenseFlow ? "" : " ")), J += I.dump);
    I.tag = ee, I.dump = "[" + J + "]";
  }
  function X(I, j, Z, J) {
    var ee = "", he = I.tag, ae, me, Ce;
    for (ae = 0, me = Z.length; ae < me; ae += 1)
      Ce = Z[ae], I.replacer && (Ce = I.replacer.call(Z, String(ae), Ce)), (pe(I, j + 1, Ce, !0, !0, !1, !0) || typeof Ce > "u" && pe(I, j + 1, null, !0, !0, !1, !0)) && ((!J || ee !== "") && (ee += Ie(I, j)), I.dump && a === I.dump.charCodeAt(0) ? ee += "-" : ee += "- ", ee += I.dump);
    I.tag = he, I.dump = ee || "[]";
  }
  function ce(I, j, Z) {
    var J = "", ee = I.tag, he = Object.keys(Z), ae, me, Ce, Ae, Ge;
    for (ae = 0, me = he.length; ae < me; ae += 1)
      Ge = "", J !== "" && (Ge += ", "), I.condenseFlow && (Ge += '"'), Ce = he[ae], Ae = Z[Ce], I.replacer && (Ae = I.replacer.call(Z, Ce, Ae)), pe(I, j, Ce, !1, !1) && (I.dump.length > 1024 && (Ge += "? "), Ge += I.dump + (I.condenseFlow ? '"' : "") + ":" + (I.condenseFlow ? "" : " "), pe(I, j, Ae, !1, !1) && (Ge += I.dump, J += Ge));
    I.tag = ee, I.dump = "{" + J + "}";
  }
  function oe(I, j, Z, J) {
    var ee = "", he = I.tag, ae = Object.keys(Z), me, Ce, Ae, Ge, Qe, qe;
    if (I.sortKeys === !0)
      ae.sort();
    else if (typeof I.sortKeys == "function")
      ae.sort(I.sortKeys);
    else if (I.sortKeys)
      throw new t("sortKeys must be a boolean or a function");
    for (me = 0, Ce = ae.length; me < Ce; me += 1)
      qe = "", (!J || ee !== "") && (qe += Ie(I, j)), Ae = ae[me], Ge = Z[Ae], I.replacer && (Ge = I.replacer.call(Z, Ae, Ge)), pe(I, j + 1, Ae, !0, !0, !0) && (Qe = I.tag !== null && I.tag !== "?" || I.dump && I.dump.length > 1024, Qe && (I.dump && a === I.dump.charCodeAt(0) ? qe += "?" : qe += "? "), qe += I.dump, Qe && (qe += Ie(I, j)), pe(I, j + 1, Ge, !0, Qe) && (I.dump && a === I.dump.charCodeAt(0) ? qe += ":" : qe += ": ", qe += I.dump, ee += qe));
    I.tag = he, I.dump = ee || "{}";
  }
  function fe(I, j, Z) {
    var J, ee, he, ae, me, Ce;
    for (ee = Z ? I.explicitTypes : I.implicitTypes, he = 0, ae = ee.length; he < ae; he += 1)
      if (me = ee[he], (me.instanceOf || me.predicate) && (!me.instanceOf || typeof j == "object" && j instanceof me.instanceOf) && (!me.predicate || me.predicate(j))) {
        if (Z ? me.multi && me.representName ? I.tag = me.representName(j) : I.tag = me.tag : I.tag = "?", me.represent) {
          if (Ce = I.styleMap[me.tag] || me.defaultStyle, r.call(me.represent) === "[object Function]")
            J = me.represent(j, Ce);
          else if (i.call(me.represent, Ce))
            J = me.represent[Ce](j, Ce);
          else
            throw new t("!<" + me.tag + '> tag resolver accepts not "' + Ce + '" style');
          I.dump = J;
        }
        return !0;
      }
    return !1;
  }
  function pe(I, j, Z, J, ee, he, ae) {
    I.tag = null, I.dump = Z, fe(I, Z, !1) || fe(I, Z, !0);
    var me = r.call(I.dump), Ce = J, Ae;
    J && (J = I.flowLevel < 0 || I.flowLevel > j);
    var Ge = me === "[object Object]" || me === "[object Array]", Qe, qe;
    if (Ge && (Qe = I.duplicates.indexOf(Z), qe = Qe !== -1), (I.tag !== null && I.tag !== "?" || qe || I.indent !== 2 && j > 0) && (ee = !1), qe && I.usedDuplicates[Qe])
      I.dump = "*ref_" + Qe;
    else {
      if (Ge && qe && !I.usedDuplicates[Qe] && (I.usedDuplicates[Qe] = !0), me === "[object Object]")
        J && Object.keys(I.dump).length !== 0 ? (oe(I, j, I.dump, ee), qe && (I.dump = "&ref_" + Qe + I.dump)) : (ce(I, j, I.dump), qe && (I.dump = "&ref_" + Qe + " " + I.dump));
      else if (me === "[object Array]")
        J && I.dump.length !== 0 ? (I.noArrayIndent && !ae && j > 0 ? X(I, j - 1, I.dump, ee) : X(I, j, I.dump, ee), qe && (I.dump = "&ref_" + Qe + I.dump)) : (le(I, j, I.dump), qe && (I.dump = "&ref_" + Qe + " " + I.dump));
      else if (me === "[object String]")
        I.tag !== "?" && ue(I, I.dump, j, he, Ce);
      else {
        if (me === "[object Undefined]")
          return !1;
        if (I.skipInvalid) return !1;
        throw new t("unacceptable kind of an object to dump " + me);
      }
      I.tag !== null && I.tag !== "?" && (Ae = encodeURI(
        I.tag[0] === "!" ? I.tag.slice(1) : I.tag
      ).replace(/!/g, "%21"), I.tag[0] === "!" ? Ae = "!" + Ae : Ae.slice(0, 18) === "tag:yaml.org,2002:" ? Ae = "!!" + Ae.slice(18) : Ae = "!<" + Ae + ">", I.dump = Ae + " " + I.dump);
    }
    return !0;
  }
  function Te(I, j) {
    var Z = [], J = [], ee, he;
    for (_e(I, Z, J), ee = 0, he = J.length; ee < he; ee += 1)
      j.duplicates.push(Z[J[ee]]);
    j.usedDuplicates = new Array(he);
  }
  function _e(I, j, Z) {
    var J, ee, he;
    if (I !== null && typeof I == "object")
      if (ee = j.indexOf(I), ee !== -1)
        Z.indexOf(ee) === -1 && Z.push(ee);
      else if (j.push(I), Array.isArray(I))
        for (ee = 0, he = I.length; ee < he; ee += 1)
          _e(I[ee], j, Z);
      else
        for (J = Object.keys(I), ee = 0, he = J.length; ee < he; ee += 1)
          _e(I[J[ee]], j, Z);
  }
  function ye(I, j) {
    j = j || {};
    var Z = new Ee(j);
    Z.noRefs || Te(I, Z);
    var J = I;
    return Z.replacer && (J = Z.replacer.call({ "": J }, "", J)), pe(Z, 0, J, !0, !0) ? Z.dump + `
` : "";
  }
  return Ma.dump = ye, Ma;
}
var Nf;
function bl() {
  if (Nf) return ct;
  Nf = 1;
  var e = k0(), t = F0();
  function n(r, i) {
    return function() {
      throw new Error("Function yaml." + r + " is removed in js-yaml 4. Use yaml." + i + " instead, which is now safe by default.");
    };
  }
  return ct.Type = ft(), ct.Schema = Mm(), ct.FAILSAFE_SCHEMA = Wm(), ct.JSON_SCHEMA = Vm(), ct.CORE_SCHEMA = Km(), ct.DEFAULT_SCHEMA = _l(), ct.load = e.load, ct.loadAll = e.loadAll, ct.dump = t.dump, ct.YAMLException = Ri(), ct.types = {
    binary: Jm(),
    float: zm(),
    map: qm(),
    null: Hm(),
    pairs: Zm(),
    set: eg(),
    timestamp: Ym(),
    bool: jm(),
    int: Gm(),
    merge: Xm(),
    omap: Qm(),
    seq: $m(),
    str: Bm()
  }, ct.safeLoad = n("safeLoad", "load"), ct.safeLoadAll = n("safeLoadAll", "loadAll"), ct.safeDump = n("safeDump", "dump"), ct;
}
var qr = {}, Of;
function U0() {
  if (Of) return qr;
  Of = 1, Object.defineProperty(qr, "__esModule", { value: !0 }), qr.Lazy = void 0;
  class e {
    constructor(n) {
      this._value = null, this.creator = n;
    }
    get hasValue() {
      return this.creator == null;
    }
    get value() {
      if (this.creator == null)
        return this._value;
      const n = this.creator();
      return this.value = n, n;
    }
    set value(n) {
      this._value = n, this.creator = null;
    }
  }
  return qr.Lazy = e, qr;
}
var rs = { exports: {} }, Ba, Lf;
function Js() {
  if (Lf) return Ba;
  Lf = 1;
  const e = "2.0.0", t = 256, n = Number.MAX_SAFE_INTEGER || /* istanbul ignore next */
  9007199254740991, r = 16, i = t - 6;
  return Ba = {
    MAX_LENGTH: t,
    MAX_SAFE_COMPONENT_LENGTH: r,
    MAX_SAFE_BUILD_LENGTH: i,
    MAX_SAFE_INTEGER: n,
    RELEASE_TYPES: [
      "major",
      "premajor",
      "minor",
      "preminor",
      "patch",
      "prepatch",
      "prerelease"
    ],
    SEMVER_SPEC_VERSION: e,
    FLAG_INCLUDE_PRERELEASE: 1,
    FLAG_LOOSE: 2
  }, Ba;
}
var $a, kf;
function Qs() {
  return kf || (kf = 1, $a = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...t) => console.error("SEMVER", ...t) : () => {
  }), $a;
}
var Ff;
function Ai() {
  return Ff || (Ff = 1, (function(e, t) {
    const {
      MAX_SAFE_COMPONENT_LENGTH: n,
      MAX_SAFE_BUILD_LENGTH: r,
      MAX_LENGTH: i
    } = Js(), o = Qs();
    t = e.exports = {};
    const s = t.re = [], a = t.safeRe = [], c = t.src = [], d = t.safeSrc = [], l = t.t = {};
    let f = 0;
    const u = "[a-zA-Z0-9-]", p = [
      ["\\s", 1],
      ["\\d", i],
      [u, r]
    ], g = (m) => {
      for (const [E, T] of p)
        m = m.split(`${E}*`).join(`${E}{0,${T}}`).split(`${E}+`).join(`${E}{1,${T}}`);
      return m;
    }, y = (m, E, T) => {
      const A = g(E), D = f++;
      o(m, D, E), l[m] = D, c[D] = E, d[D] = A, s[D] = new RegExp(E, T ? "g" : void 0), a[D] = new RegExp(A, T ? "g" : void 0);
    };
    y("NUMERICIDENTIFIER", "0|[1-9]\\d*"), y("NUMERICIDENTIFIERLOOSE", "\\d+"), y("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${u}*`), y("MAINVERSION", `(${c[l.NUMERICIDENTIFIER]})\\.(${c[l.NUMERICIDENTIFIER]})\\.(${c[l.NUMERICIDENTIFIER]})`), y("MAINVERSIONLOOSE", `(${c[l.NUMERICIDENTIFIERLOOSE]})\\.(${c[l.NUMERICIDENTIFIERLOOSE]})\\.(${c[l.NUMERICIDENTIFIERLOOSE]})`), y("PRERELEASEIDENTIFIER", `(?:${c[l.NONNUMERICIDENTIFIER]}|${c[l.NUMERICIDENTIFIER]})`), y("PRERELEASEIDENTIFIERLOOSE", `(?:${c[l.NONNUMERICIDENTIFIER]}|${c[l.NUMERICIDENTIFIERLOOSE]})`), y("PRERELEASE", `(?:-(${c[l.PRERELEASEIDENTIFIER]}(?:\\.${c[l.PRERELEASEIDENTIFIER]})*))`), y("PRERELEASELOOSE", `(?:-?(${c[l.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${c[l.PRERELEASEIDENTIFIERLOOSE]})*))`), y("BUILDIDENTIFIER", `${u}+`), y("BUILD", `(?:\\+(${c[l.BUILDIDENTIFIER]}(?:\\.${c[l.BUILDIDENTIFIER]})*))`), y("FULLPLAIN", `v?${c[l.MAINVERSION]}${c[l.PRERELEASE]}?${c[l.BUILD]}?`), y("FULL", `^${c[l.FULLPLAIN]}$`), y("LOOSEPLAIN", `[v=\\s]*${c[l.MAINVERSIONLOOSE]}${c[l.PRERELEASELOOSE]}?${c[l.BUILD]}?`), y("LOOSE", `^${c[l.LOOSEPLAIN]}$`), y("GTLT", "((?:<|>)?=?)"), y("XRANGEIDENTIFIERLOOSE", `${c[l.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`), y("XRANGEIDENTIFIER", `${c[l.NUMERICIDENTIFIER]}|x|X|\\*`), y("XRANGEPLAIN", `[v=\\s]*(${c[l.XRANGEIDENTIFIER]})(?:\\.(${c[l.XRANGEIDENTIFIER]})(?:\\.(${c[l.XRANGEIDENTIFIER]})(?:${c[l.PRERELEASE]})?${c[l.BUILD]}?)?)?`), y("XRANGEPLAINLOOSE", `[v=\\s]*(${c[l.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[l.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[l.XRANGEIDENTIFIERLOOSE]})(?:${c[l.PRERELEASELOOSE]})?${c[l.BUILD]}?)?)?`), y("XRANGE", `^${c[l.GTLT]}\\s*${c[l.XRANGEPLAIN]}$`), y("XRANGELOOSE", `^${c[l.GTLT]}\\s*${c[l.XRANGEPLAINLOOSE]}$`), y("COERCEPLAIN", `(^|[^\\d])(\\d{1,${n}})(?:\\.(\\d{1,${n}}))?(?:\\.(\\d{1,${n}}))?`), y("COERCE", `${c[l.COERCEPLAIN]}(?:$|[^\\d])`), y("COERCEFULL", c[l.COERCEPLAIN] + `(?:${c[l.PRERELEASE]})?(?:${c[l.BUILD]})?(?:$|[^\\d])`), y("COERCERTL", c[l.COERCE], !0), y("COERCERTLFULL", c[l.COERCEFULL], !0), y("LONETILDE", "(?:~>?)"), y("TILDETRIM", `(\\s*)${c[l.LONETILDE]}\\s+`, !0), t.tildeTrimReplace = "$1~", y("TILDE", `^${c[l.LONETILDE]}${c[l.XRANGEPLAIN]}$`), y("TILDELOOSE", `^${c[l.LONETILDE]}${c[l.XRANGEPLAINLOOSE]}$`), y("LONECARET", "(?:\\^)"), y("CARETTRIM", `(\\s*)${c[l.LONECARET]}\\s+`, !0), t.caretTrimReplace = "$1^", y("CARET", `^${c[l.LONECARET]}${c[l.XRANGEPLAIN]}$`), y("CARETLOOSE", `^${c[l.LONECARET]}${c[l.XRANGEPLAINLOOSE]}$`), y("COMPARATORLOOSE", `^${c[l.GTLT]}\\s*(${c[l.LOOSEPLAIN]})$|^$`), y("COMPARATOR", `^${c[l.GTLT]}\\s*(${c[l.FULLPLAIN]})$|^$`), y("COMPARATORTRIM", `(\\s*)${c[l.GTLT]}\\s*(${c[l.LOOSEPLAIN]}|${c[l.XRANGEPLAIN]})`, !0), t.comparatorTrimReplace = "$1$2$3", y("HYPHENRANGE", `^\\s*(${c[l.XRANGEPLAIN]})\\s+-\\s+(${c[l.XRANGEPLAIN]})\\s*$`), y("HYPHENRANGELOOSE", `^\\s*(${c[l.XRANGEPLAINLOOSE]})\\s+-\\s+(${c[l.XRANGEPLAINLOOSE]})\\s*$`), y("STAR", "(<|>)?=?\\s*\\*"), y("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$"), y("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
  })(rs, rs.exports)), rs.exports;
}
var qa, Uf;
function Sl() {
  if (Uf) return qa;
  Uf = 1;
  const e = Object.freeze({ loose: !0 }), t = Object.freeze({});
  return qa = (r) => r ? typeof r != "object" ? e : r : t, qa;
}
var Wa, Mf;
function tg() {
  if (Mf) return Wa;
  Mf = 1;
  const e = /^[0-9]+$/, t = (r, i) => {
    if (typeof r == "number" && typeof i == "number")
      return r === i ? 0 : r < i ? -1 : 1;
    const o = e.test(r), s = e.test(i);
    return o && s && (r = +r, i = +i), r === i ? 0 : o && !s ? -1 : s && !o ? 1 : r < i ? -1 : 1;
  };
  return Wa = {
    compareIdentifiers: t,
    rcompareIdentifiers: (r, i) => t(i, r)
  }, Wa;
}
var Ha, Bf;
function ht() {
  if (Bf) return Ha;
  Bf = 1;
  const e = Qs(), { MAX_LENGTH: t, MAX_SAFE_INTEGER: n } = Js(), { safeRe: r, t: i } = Ai(), o = Sl(), { compareIdentifiers: s } = tg();
  class a {
    constructor(d, l) {
      if (l = o(l), d instanceof a) {
        if (d.loose === !!l.loose && d.includePrerelease === !!l.includePrerelease)
          return d;
        d = d.version;
      } else if (typeof d != "string")
        throw new TypeError(`Invalid version. Must be a string. Got type "${typeof d}".`);
      if (d.length > t)
        throw new TypeError(
          `version is longer than ${t} characters`
        );
      e("SemVer", d, l), this.options = l, this.loose = !!l.loose, this.includePrerelease = !!l.includePrerelease;
      const f = d.trim().match(l.loose ? r[i.LOOSE] : r[i.FULL]);
      if (!f)
        throw new TypeError(`Invalid Version: ${d}`);
      if (this.raw = d, this.major = +f[1], this.minor = +f[2], this.patch = +f[3], this.major > n || this.major < 0)
        throw new TypeError("Invalid major version");
      if (this.minor > n || this.minor < 0)
        throw new TypeError("Invalid minor version");
      if (this.patch > n || this.patch < 0)
        throw new TypeError("Invalid patch version");
      f[4] ? this.prerelease = f[4].split(".").map((u) => {
        if (/^[0-9]+$/.test(u)) {
          const p = +u;
          if (p >= 0 && p < n)
            return p;
        }
        return u;
      }) : this.prerelease = [], this.build = f[5] ? f[5].split(".") : [], this.format();
    }
    format() {
      return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
    }
    toString() {
      return this.version;
    }
    compare(d) {
      if (e("SemVer.compare", this.version, this.options, d), !(d instanceof a)) {
        if (typeof d == "string" && d === this.version)
          return 0;
        d = new a(d, this.options);
      }
      return d.version === this.version ? 0 : this.compareMain(d) || this.comparePre(d);
    }
    compareMain(d) {
      return d instanceof a || (d = new a(d, this.options)), this.major < d.major ? -1 : this.major > d.major ? 1 : this.minor < d.minor ? -1 : this.minor > d.minor ? 1 : this.patch < d.patch ? -1 : this.patch > d.patch ? 1 : 0;
    }
    comparePre(d) {
      if (d instanceof a || (d = new a(d, this.options)), this.prerelease.length && !d.prerelease.length)
        return -1;
      if (!this.prerelease.length && d.prerelease.length)
        return 1;
      if (!this.prerelease.length && !d.prerelease.length)
        return 0;
      let l = 0;
      do {
        const f = this.prerelease[l], u = d.prerelease[l];
        if (e("prerelease compare", l, f, u), f === void 0 && u === void 0)
          return 0;
        if (u === void 0)
          return 1;
        if (f === void 0)
          return -1;
        if (f === u)
          continue;
        return s(f, u);
      } while (++l);
    }
    compareBuild(d) {
      d instanceof a || (d = new a(d, this.options));
      let l = 0;
      do {
        const f = this.build[l], u = d.build[l];
        if (e("build compare", l, f, u), f === void 0 && u === void 0)
          return 0;
        if (u === void 0)
          return 1;
        if (f === void 0)
          return -1;
        if (f === u)
          continue;
        return s(f, u);
      } while (++l);
    }
    // preminor will bump the version up to the next minor release, and immediately
    // down to pre-release. premajor and prepatch work the same way.
    inc(d, l, f) {
      if (d.startsWith("pre")) {
        if (!l && f === !1)
          throw new Error("invalid increment argument: identifier is empty");
        if (l) {
          const u = `-${l}`.match(this.options.loose ? r[i.PRERELEASELOOSE] : r[i.PRERELEASE]);
          if (!u || u[1] !== l)
            throw new Error(`invalid identifier: ${l}`);
        }
      }
      switch (d) {
        case "premajor":
          this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", l, f);
          break;
        case "preminor":
          this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", l, f);
          break;
        case "prepatch":
          this.prerelease.length = 0, this.inc("patch", l, f), this.inc("pre", l, f);
          break;
        // If the input is a non-prerelease version, this acts the same as
        // prepatch.
        case "prerelease":
          this.prerelease.length === 0 && this.inc("patch", l, f), this.inc("pre", l, f);
          break;
        case "release":
          if (this.prerelease.length === 0)
            throw new Error(`version ${this.raw} is not a prerelease`);
          this.prerelease.length = 0;
          break;
        case "major":
          (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) && this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
          break;
        case "minor":
          (this.patch !== 0 || this.prerelease.length === 0) && this.minor++, this.patch = 0, this.prerelease = [];
          break;
        case "patch":
          this.prerelease.length === 0 && this.patch++, this.prerelease = [];
          break;
        // This probably shouldn't be used publicly.
        // 1.0.0 'pre' would become 1.0.0-0 which is the wrong direction.
        case "pre": {
          const u = Number(f) ? 1 : 0;
          if (this.prerelease.length === 0)
            this.prerelease = [u];
          else {
            let p = this.prerelease.length;
            for (; --p >= 0; )
              typeof this.prerelease[p] == "number" && (this.prerelease[p]++, p = -2);
            if (p === -1) {
              if (l === this.prerelease.join(".") && f === !1)
                throw new Error("invalid increment argument: identifier already exists");
              this.prerelease.push(u);
            }
          }
          if (l) {
            let p = [l, u];
            f === !1 && (p = [l]), s(this.prerelease[0], l) === 0 ? isNaN(this.prerelease[1]) && (this.prerelease = p) : this.prerelease = p;
          }
          break;
        }
        default:
          throw new Error(`invalid increment argument: ${d}`);
      }
      return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
    }
  }
  return Ha = a, Ha;
}
var ja, $f;
function vr() {
  if ($f) return ja;
  $f = 1;
  const e = ht();
  return ja = (n, r, i = !1) => {
    if (n instanceof e)
      return n;
    try {
      return new e(n, r);
    } catch (o) {
      if (!i)
        return null;
      throw o;
    }
  }, ja;
}
var Ga, qf;
function M0() {
  if (qf) return Ga;
  qf = 1;
  const e = vr();
  return Ga = (n, r) => {
    const i = e(n, r);
    return i ? i.version : null;
  }, Ga;
}
var za, Wf;
function B0() {
  if (Wf) return za;
  Wf = 1;
  const e = vr();
  return za = (n, r) => {
    const i = e(n.trim().replace(/^[=v]+/, ""), r);
    return i ? i.version : null;
  }, za;
}
var Va, Hf;
function $0() {
  if (Hf) return Va;
  Hf = 1;
  const e = ht();
  return Va = (n, r, i, o, s) => {
    typeof i == "string" && (s = o, o = i, i = void 0);
    try {
      return new e(
        n instanceof e ? n.version : n,
        i
      ).inc(r, o, s).version;
    } catch {
      return null;
    }
  }, Va;
}
var Ka, jf;
function q0() {
  if (jf) return Ka;
  jf = 1;
  const e = vr();
  return Ka = (n, r) => {
    const i = e(n, null, !0), o = e(r, null, !0), s = i.compare(o);
    if (s === 0)
      return null;
    const a = s > 0, c = a ? i : o, d = a ? o : i, l = !!c.prerelease.length;
    if (!!d.prerelease.length && !l) {
      if (!d.patch && !d.minor)
        return "major";
      if (d.compareMain(c) === 0)
        return d.minor && !d.patch ? "minor" : "patch";
    }
    const u = l ? "pre" : "";
    return i.major !== o.major ? u + "major" : i.minor !== o.minor ? u + "minor" : i.patch !== o.patch ? u + "patch" : "prerelease";
  }, Ka;
}
var Ya, Gf;
function W0() {
  if (Gf) return Ya;
  Gf = 1;
  const e = ht();
  return Ya = (n, r) => new e(n, r).major, Ya;
}
var Xa, zf;
function H0() {
  if (zf) return Xa;
  zf = 1;
  const e = ht();
  return Xa = (n, r) => new e(n, r).minor, Xa;
}
var Ja, Vf;
function j0() {
  if (Vf) return Ja;
  Vf = 1;
  const e = ht();
  return Ja = (n, r) => new e(n, r).patch, Ja;
}
var Qa, Kf;
function G0() {
  if (Kf) return Qa;
  Kf = 1;
  const e = vr();
  return Qa = (n, r) => {
    const i = e(n, r);
    return i && i.prerelease.length ? i.prerelease : null;
  }, Qa;
}
var Za, Yf;
function kt() {
  if (Yf) return Za;
  Yf = 1;
  const e = ht();
  return Za = (n, r, i) => new e(n, i).compare(new e(r, i)), Za;
}
var ec, Xf;
function z0() {
  if (Xf) return ec;
  Xf = 1;
  const e = kt();
  return ec = (n, r, i) => e(r, n, i), ec;
}
var tc, Jf;
function V0() {
  if (Jf) return tc;
  Jf = 1;
  const e = kt();
  return tc = (n, r) => e(n, r, !0), tc;
}
var nc, Qf;
function Cl() {
  if (Qf) return nc;
  Qf = 1;
  const e = ht();
  return nc = (n, r, i) => {
    const o = new e(n, i), s = new e(r, i);
    return o.compare(s) || o.compareBuild(s);
  }, nc;
}
var rc, Zf;
function K0() {
  if (Zf) return rc;
  Zf = 1;
  const e = Cl();
  return rc = (n, r) => n.sort((i, o) => e(i, o, r)), rc;
}
var ic, eh;
function Y0() {
  if (eh) return ic;
  eh = 1;
  const e = Cl();
  return ic = (n, r) => n.sort((i, o) => e(o, i, r)), ic;
}
var sc, th;
function Zs() {
  if (th) return sc;
  th = 1;
  const e = kt();
  return sc = (n, r, i) => e(n, r, i) > 0, sc;
}
var oc, nh;
function Tl() {
  if (nh) return oc;
  nh = 1;
  const e = kt();
  return oc = (n, r, i) => e(n, r, i) < 0, oc;
}
var ac, rh;
function ng() {
  if (rh) return ac;
  rh = 1;
  const e = kt();
  return ac = (n, r, i) => e(n, r, i) === 0, ac;
}
var cc, ih;
function rg() {
  if (ih) return cc;
  ih = 1;
  const e = kt();
  return cc = (n, r, i) => e(n, r, i) !== 0, cc;
}
var lc, sh;
function Rl() {
  if (sh) return lc;
  sh = 1;
  const e = kt();
  return lc = (n, r, i) => e(n, r, i) >= 0, lc;
}
var uc, oh;
function Al() {
  if (oh) return uc;
  oh = 1;
  const e = kt();
  return uc = (n, r, i) => e(n, r, i) <= 0, uc;
}
var dc, ah;
function ig() {
  if (ah) return dc;
  ah = 1;
  const e = ng(), t = rg(), n = Zs(), r = Rl(), i = Tl(), o = Al();
  return dc = (a, c, d, l) => {
    switch (c) {
      case "===":
        return typeof a == "object" && (a = a.version), typeof d == "object" && (d = d.version), a === d;
      case "!==":
        return typeof a == "object" && (a = a.version), typeof d == "object" && (d = d.version), a !== d;
      case "":
      case "=":
      case "==":
        return e(a, d, l);
      case "!=":
        return t(a, d, l);
      case ">":
        return n(a, d, l);
      case ">=":
        return r(a, d, l);
      case "<":
        return i(a, d, l);
      case "<=":
        return o(a, d, l);
      default:
        throw new TypeError(`Invalid operator: ${c}`);
    }
  }, dc;
}
var fc, ch;
function X0() {
  if (ch) return fc;
  ch = 1;
  const e = ht(), t = vr(), { safeRe: n, t: r } = Ai();
  return fc = (o, s) => {
    if (o instanceof e)
      return o;
    if (typeof o == "number" && (o = String(o)), typeof o != "string")
      return null;
    s = s || {};
    let a = null;
    if (!s.rtl)
      a = o.match(s.includePrerelease ? n[r.COERCEFULL] : n[r.COERCE]);
    else {
      const p = s.includePrerelease ? n[r.COERCERTLFULL] : n[r.COERCERTL];
      let g;
      for (; (g = p.exec(o)) && (!a || a.index + a[0].length !== o.length); )
        (!a || g.index + g[0].length !== a.index + a[0].length) && (a = g), p.lastIndex = g.index + g[1].length + g[2].length;
      p.lastIndex = -1;
    }
    if (a === null)
      return null;
    const c = a[2], d = a[3] || "0", l = a[4] || "0", f = s.includePrerelease && a[5] ? `-${a[5]}` : "", u = s.includePrerelease && a[6] ? `+${a[6]}` : "";
    return t(`${c}.${d}.${l}${f}${u}`, s);
  }, fc;
}
var hc, lh;
function J0() {
  if (lh) return hc;
  lh = 1;
  class e {
    constructor() {
      this.max = 1e3, this.map = /* @__PURE__ */ new Map();
    }
    get(n) {
      const r = this.map.get(n);
      if (r !== void 0)
        return this.map.delete(n), this.map.set(n, r), r;
    }
    delete(n) {
      return this.map.delete(n);
    }
    set(n, r) {
      if (!this.delete(n) && r !== void 0) {
        if (this.map.size >= this.max) {
          const o = this.map.keys().next().value;
          this.delete(o);
        }
        this.map.set(n, r);
      }
      return this;
    }
  }
  return hc = e, hc;
}
var pc, uh;
function Ft() {
  if (uh) return pc;
  uh = 1;
  const e = /\s+/g;
  class t {
    constructor(k, B) {
      if (B = i(B), k instanceof t)
        return k.loose === !!B.loose && k.includePrerelease === !!B.includePrerelease ? k : new t(k.raw, B);
      if (k instanceof o)
        return this.raw = k.value, this.set = [[k]], this.formatted = void 0, this;
      if (this.options = B, this.loose = !!B.loose, this.includePrerelease = !!B.includePrerelease, this.raw = k.trim().replace(e, " "), this.set = this.raw.split("||").map((O) => this.parseRange(O.trim())).filter((O) => O.length), !this.set.length)
        throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
      if (this.set.length > 1) {
        const O = this.set[0];
        if (this.set = this.set.filter((G) => !y(G[0])), this.set.length === 0)
          this.set = [O];
        else if (this.set.length > 1) {
          for (const G of this.set)
            if (G.length === 1 && m(G[0])) {
              this.set = [G];
              break;
            }
        }
      }
      this.formatted = void 0;
    }
    get range() {
      if (this.formatted === void 0) {
        this.formatted = "";
        for (let k = 0; k < this.set.length; k++) {
          k > 0 && (this.formatted += "||");
          const B = this.set[k];
          for (let O = 0; O < B.length; O++)
            O > 0 && (this.formatted += " "), this.formatted += B[O].toString().trim();
        }
      }
      return this.formatted;
    }
    format() {
      return this.range;
    }
    toString() {
      return this.range;
    }
    parseRange(k) {
      const O = ((this.options.includePrerelease && p) | (this.options.loose && g)) + ":" + k, G = r.get(O);
      if (G)
        return G;
      const Y = this.options.loose, se = Y ? c[d.HYPHENRANGELOOSE] : c[d.HYPHENRANGE];
      k = k.replace(se, F(this.options.includePrerelease)), s("hyphen replace", k), k = k.replace(c[d.COMPARATORTRIM], l), s("comparator trim", k), k = k.replace(c[d.TILDETRIM], f), s("tilde trim", k), k = k.replace(c[d.CARETTRIM], u), s("caret trim", k);
      let Ee = k.split(" ").map((te) => T(te, this.options)).join(" ").split(/\s+/).map((te) => U(te, this.options));
      Y && (Ee = Ee.filter((te) => (s("loose invalid filter", te, this.options), !!te.match(c[d.COMPARATORLOOSE])))), s("range list", Ee);
      const re = /* @__PURE__ */ new Map(), Ie = Ee.map((te) => new o(te, this.options));
      for (const te of Ie) {
        if (y(te))
          return [te];
        re.set(te.value, te);
      }
      re.size > 1 && re.has("") && re.delete("");
      const Re = [...re.values()];
      return r.set(O, Re), Re;
    }
    intersects(k, B) {
      if (!(k instanceof t))
        throw new TypeError("a Range is required");
      return this.set.some((O) => E(O, B) && k.set.some((G) => E(G, B) && O.every((Y) => G.every((se) => Y.intersects(se, B)))));
    }
    // if ANY of the sets match ALL of its comparators, then pass
    test(k) {
      if (!k)
        return !1;
      if (typeof k == "string")
        try {
          k = new a(k, this.options);
        } catch {
          return !1;
        }
      for (let B = 0; B < this.set.length; B++)
        if (M(this.set[B], k, this.options))
          return !0;
      return !1;
    }
  }
  pc = t;
  const n = J0(), r = new n(), i = Sl(), o = eo(), s = Qs(), a = ht(), {
    safeRe: c,
    t: d,
    comparatorTrimReplace: l,
    tildeTrimReplace: f,
    caretTrimReplace: u
  } = Ai(), { FLAG_INCLUDE_PRERELEASE: p, FLAG_LOOSE: g } = Js(), y = (N) => N.value === "<0.0.0-0", m = (N) => N.value === "", E = (N, k) => {
    let B = !0;
    const O = N.slice();
    let G = O.pop();
    for (; B && O.length; )
      B = O.every((Y) => G.intersects(Y, k)), G = O.pop();
    return B;
  }, T = (N, k) => (N = N.replace(c[d.BUILD], ""), s("comp", N, k), N = b(N, k), s("caret", N), N = D(N, k), s("tildes", N), N = v(N, k), s("xrange", N), N = C(N, k), s("stars", N), N), A = (N) => !N || N.toLowerCase() === "x" || N === "*", D = (N, k) => N.trim().split(/\s+/).map((B) => w(B, k)).join(" "), w = (N, k) => {
    const B = k.loose ? c[d.TILDELOOSE] : c[d.TILDE];
    return N.replace(B, (O, G, Y, se, Ee) => {
      s("tilde", N, O, G, Y, se, Ee);
      let re;
      return A(G) ? re = "" : A(Y) ? re = `>=${G}.0.0 <${+G + 1}.0.0-0` : A(se) ? re = `>=${G}.${Y}.0 <${G}.${+Y + 1}.0-0` : Ee ? (s("replaceTilde pr", Ee), re = `>=${G}.${Y}.${se}-${Ee} <${G}.${+Y + 1}.0-0`) : re = `>=${G}.${Y}.${se} <${G}.${+Y + 1}.0-0`, s("tilde return", re), re;
    });
  }, b = (N, k) => N.trim().split(/\s+/).map((B) => _(B, k)).join(" "), _ = (N, k) => {
    s("caret", N, k);
    const B = k.loose ? c[d.CARETLOOSE] : c[d.CARET], O = k.includePrerelease ? "-0" : "";
    return N.replace(B, (G, Y, se, Ee, re) => {
      s("caret", N, G, Y, se, Ee, re);
      let Ie;
      return A(Y) ? Ie = "" : A(se) ? Ie = `>=${Y}.0.0${O} <${+Y + 1}.0.0-0` : A(Ee) ? Y === "0" ? Ie = `>=${Y}.${se}.0${O} <${Y}.${+se + 1}.0-0` : Ie = `>=${Y}.${se}.0${O} <${+Y + 1}.0.0-0` : re ? (s("replaceCaret pr", re), Y === "0" ? se === "0" ? Ie = `>=${Y}.${se}.${Ee}-${re} <${Y}.${se}.${+Ee + 1}-0` : Ie = `>=${Y}.${se}.${Ee}-${re} <${Y}.${+se + 1}.0-0` : Ie = `>=${Y}.${se}.${Ee}-${re} <${+Y + 1}.0.0-0`) : (s("no pr"), Y === "0" ? se === "0" ? Ie = `>=${Y}.${se}.${Ee}${O} <${Y}.${se}.${+Ee + 1}-0` : Ie = `>=${Y}.${se}.${Ee}${O} <${Y}.${+se + 1}.0-0` : Ie = `>=${Y}.${se}.${Ee} <${+Y + 1}.0.0-0`), s("caret return", Ie), Ie;
    });
  }, v = (N, k) => (s("replaceXRanges", N, k), N.split(/\s+/).map((B) => P(B, k)).join(" ")), P = (N, k) => {
    N = N.trim();
    const B = k.loose ? c[d.XRANGELOOSE] : c[d.XRANGE];
    return N.replace(B, (O, G, Y, se, Ee, re) => {
      s("xRange", N, O, G, Y, se, Ee, re);
      const Ie = A(Y), Re = Ie || A(se), te = Re || A(Ee), Se = te;
      return G === "=" && Se && (G = ""), re = k.includePrerelease ? "-0" : "", Ie ? G === ">" || G === "<" ? O = "<0.0.0-0" : O = "*" : G && Se ? (Re && (se = 0), Ee = 0, G === ">" ? (G = ">=", Re ? (Y = +Y + 1, se = 0, Ee = 0) : (se = +se + 1, Ee = 0)) : G === "<=" && (G = "<", Re ? Y = +Y + 1 : se = +se + 1), G === "<" && (re = "-0"), O = `${G + Y}.${se}.${Ee}${re}`) : Re ? O = `>=${Y}.0.0${re} <${+Y + 1}.0.0-0` : te && (O = `>=${Y}.${se}.0${re} <${Y}.${+se + 1}.0-0`), s("xRange return", O), O;
    });
  }, C = (N, k) => (s("replaceStars", N, k), N.trim().replace(c[d.STAR], "")), U = (N, k) => (s("replaceGTE0", N, k), N.trim().replace(c[k.includePrerelease ? d.GTE0PRE : d.GTE0], "")), F = (N) => (k, B, O, G, Y, se, Ee, re, Ie, Re, te, Se) => (A(O) ? B = "" : A(G) ? B = `>=${O}.0.0${N ? "-0" : ""}` : A(Y) ? B = `>=${O}.${G}.0${N ? "-0" : ""}` : se ? B = `>=${B}` : B = `>=${B}${N ? "-0" : ""}`, A(Ie) ? re = "" : A(Re) ? re = `<${+Ie + 1}.0.0-0` : A(te) ? re = `<${Ie}.${+Re + 1}.0-0` : Se ? re = `<=${Ie}.${Re}.${te}-${Se}` : N ? re = `<${Ie}.${Re}.${+te + 1}-0` : re = `<=${re}`, `${B} ${re}`.trim()), M = (N, k, B) => {
    for (let O = 0; O < N.length; O++)
      if (!N[O].test(k))
        return !1;
    if (k.prerelease.length && !B.includePrerelease) {
      for (let O = 0; O < N.length; O++)
        if (s(N[O].semver), N[O].semver !== o.ANY && N[O].semver.prerelease.length > 0) {
          const G = N[O].semver;
          if (G.major === k.major && G.minor === k.minor && G.patch === k.patch)
            return !0;
        }
      return !1;
    }
    return !0;
  };
  return pc;
}
var mc, dh;
function eo() {
  if (dh) return mc;
  dh = 1;
  const e = Symbol("SemVer ANY");
  class t {
    static get ANY() {
      return e;
    }
    constructor(l, f) {
      if (f = n(f), l instanceof t) {
        if (l.loose === !!f.loose)
          return l;
        l = l.value;
      }
      l = l.trim().split(/\s+/).join(" "), s("comparator", l, f), this.options = f, this.loose = !!f.loose, this.parse(l), this.semver === e ? this.value = "" : this.value = this.operator + this.semver.version, s("comp", this);
    }
    parse(l) {
      const f = this.options.loose ? r[i.COMPARATORLOOSE] : r[i.COMPARATOR], u = l.match(f);
      if (!u)
        throw new TypeError(`Invalid comparator: ${l}`);
      this.operator = u[1] !== void 0 ? u[1] : "", this.operator === "=" && (this.operator = ""), u[2] ? this.semver = new a(u[2], this.options.loose) : this.semver = e;
    }
    toString() {
      return this.value;
    }
    test(l) {
      if (s("Comparator.test", l, this.options.loose), this.semver === e || l === e)
        return !0;
      if (typeof l == "string")
        try {
          l = new a(l, this.options);
        } catch {
          return !1;
        }
      return o(l, this.operator, this.semver, this.options);
    }
    intersects(l, f) {
      if (!(l instanceof t))
        throw new TypeError("a Comparator is required");
      return this.operator === "" ? this.value === "" ? !0 : new c(l.value, f).test(this.value) : l.operator === "" ? l.value === "" ? !0 : new c(this.value, f).test(l.semver) : (f = n(f), f.includePrerelease && (this.value === "<0.0.0-0" || l.value === "<0.0.0-0") || !f.includePrerelease && (this.value.startsWith("<0.0.0") || l.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && l.operator.startsWith(">") || this.operator.startsWith("<") && l.operator.startsWith("<") || this.semver.version === l.semver.version && this.operator.includes("=") && l.operator.includes("=") || o(this.semver, "<", l.semver, f) && this.operator.startsWith(">") && l.operator.startsWith("<") || o(this.semver, ">", l.semver, f) && this.operator.startsWith("<") && l.operator.startsWith(">")));
    }
  }
  mc = t;
  const n = Sl(), { safeRe: r, t: i } = Ai(), o = ig(), s = Qs(), a = ht(), c = Ft();
  return mc;
}
var gc, fh;
function to() {
  if (fh) return gc;
  fh = 1;
  const e = Ft();
  return gc = (n, r, i) => {
    try {
      r = new e(r, i);
    } catch {
      return !1;
    }
    return r.test(n);
  }, gc;
}
var yc, hh;
function Q0() {
  if (hh) return yc;
  hh = 1;
  const e = Ft();
  return yc = (n, r) => new e(n, r).set.map((i) => i.map((o) => o.value).join(" ").trim().split(" ")), yc;
}
var vc, ph;
function Z0() {
  if (ph) return vc;
  ph = 1;
  const e = ht(), t = Ft();
  return vc = (r, i, o) => {
    let s = null, a = null, c = null;
    try {
      c = new t(i, o);
    } catch {
      return null;
    }
    return r.forEach((d) => {
      c.test(d) && (!s || a.compare(d) === -1) && (s = d, a = new e(s, o));
    }), s;
  }, vc;
}
var wc, mh;
function eb() {
  if (mh) return wc;
  mh = 1;
  const e = ht(), t = Ft();
  return wc = (r, i, o) => {
    let s = null, a = null, c = null;
    try {
      c = new t(i, o);
    } catch {
      return null;
    }
    return r.forEach((d) => {
      c.test(d) && (!s || a.compare(d) === 1) && (s = d, a = new e(s, o));
    }), s;
  }, wc;
}
var Ec, gh;
function tb() {
  if (gh) return Ec;
  gh = 1;
  const e = ht(), t = Ft(), n = Zs();
  return Ec = (i, o) => {
    i = new t(i, o);
    let s = new e("0.0.0");
    if (i.test(s) || (s = new e("0.0.0-0"), i.test(s)))
      return s;
    s = null;
    for (let a = 0; a < i.set.length; ++a) {
      const c = i.set[a];
      let d = null;
      c.forEach((l) => {
        const f = new e(l.semver.version);
        switch (l.operator) {
          case ">":
            f.prerelease.length === 0 ? f.patch++ : f.prerelease.push(0), f.raw = f.format();
          /* fallthrough */
          case "":
          case ">=":
            (!d || n(f, d)) && (d = f);
            break;
          case "<":
          case "<=":
            break;
          /* istanbul ignore next */
          default:
            throw new Error(`Unexpected operation: ${l.operator}`);
        }
      }), d && (!s || n(s, d)) && (s = d);
    }
    return s && i.test(s) ? s : null;
  }, Ec;
}
var _c, yh;
function nb() {
  if (yh) return _c;
  yh = 1;
  const e = Ft();
  return _c = (n, r) => {
    try {
      return new e(n, r).range || "*";
    } catch {
      return null;
    }
  }, _c;
}
var bc, vh;
function Pl() {
  if (vh) return bc;
  vh = 1;
  const e = ht(), t = eo(), { ANY: n } = t, r = Ft(), i = to(), o = Zs(), s = Tl(), a = Al(), c = Rl();
  return bc = (l, f, u, p) => {
    l = new e(l, p), f = new r(f, p);
    let g, y, m, E, T;
    switch (u) {
      case ">":
        g = o, y = a, m = s, E = ">", T = ">=";
        break;
      case "<":
        g = s, y = c, m = o, E = "<", T = "<=";
        break;
      default:
        throw new TypeError('Must provide a hilo val of "<" or ">"');
    }
    if (i(l, f, p))
      return !1;
    for (let A = 0; A < f.set.length; ++A) {
      const D = f.set[A];
      let w = null, b = null;
      if (D.forEach((_) => {
        _.semver === n && (_ = new t(">=0.0.0")), w = w || _, b = b || _, g(_.semver, w.semver, p) ? w = _ : m(_.semver, b.semver, p) && (b = _);
      }), w.operator === E || w.operator === T || (!b.operator || b.operator === E) && y(l, b.semver))
        return !1;
      if (b.operator === T && m(l, b.semver))
        return !1;
    }
    return !0;
  }, bc;
}
var Sc, wh;
function rb() {
  if (wh) return Sc;
  wh = 1;
  const e = Pl();
  return Sc = (n, r, i) => e(n, r, ">", i), Sc;
}
var Cc, Eh;
function ib() {
  if (Eh) return Cc;
  Eh = 1;
  const e = Pl();
  return Cc = (n, r, i) => e(n, r, "<", i), Cc;
}
var Tc, _h;
function sb() {
  if (_h) return Tc;
  _h = 1;
  const e = Ft();
  return Tc = (n, r, i) => (n = new e(n, i), r = new e(r, i), n.intersects(r, i)), Tc;
}
var Rc, bh;
function ob() {
  if (bh) return Rc;
  bh = 1;
  const e = to(), t = kt();
  return Rc = (n, r, i) => {
    const o = [];
    let s = null, a = null;
    const c = n.sort((u, p) => t(u, p, i));
    for (const u of c)
      e(u, r, i) ? (a = u, s || (s = u)) : (a && o.push([s, a]), a = null, s = null);
    s && o.push([s, null]);
    const d = [];
    for (const [u, p] of o)
      u === p ? d.push(u) : !p && u === c[0] ? d.push("*") : p ? u === c[0] ? d.push(`<=${p}`) : d.push(`${u} - ${p}`) : d.push(`>=${u}`);
    const l = d.join(" || "), f = typeof r.raw == "string" ? r.raw : String(r);
    return l.length < f.length ? l : r;
  }, Rc;
}
var Ac, Sh;
function ab() {
  if (Sh) return Ac;
  Sh = 1;
  const e = Ft(), t = eo(), { ANY: n } = t, r = to(), i = kt(), o = (f, u, p = {}) => {
    if (f === u)
      return !0;
    f = new e(f, p), u = new e(u, p);
    let g = !1;
    e: for (const y of f.set) {
      for (const m of u.set) {
        const E = c(y, m, p);
        if (g = g || E !== null, E)
          continue e;
      }
      if (g)
        return !1;
    }
    return !0;
  }, s = [new t(">=0.0.0-0")], a = [new t(">=0.0.0")], c = (f, u, p) => {
    if (f === u)
      return !0;
    if (f.length === 1 && f[0].semver === n) {
      if (u.length === 1 && u[0].semver === n)
        return !0;
      p.includePrerelease ? f = s : f = a;
    }
    if (u.length === 1 && u[0].semver === n) {
      if (p.includePrerelease)
        return !0;
      u = a;
    }
    const g = /* @__PURE__ */ new Set();
    let y, m;
    for (const v of f)
      v.operator === ">" || v.operator === ">=" ? y = d(y, v, p) : v.operator === "<" || v.operator === "<=" ? m = l(m, v, p) : g.add(v.semver);
    if (g.size > 1)
      return null;
    let E;
    if (y && m) {
      if (E = i(y.semver, m.semver, p), E > 0)
        return null;
      if (E === 0 && (y.operator !== ">=" || m.operator !== "<="))
        return null;
    }
    for (const v of g) {
      if (y && !r(v, String(y), p) || m && !r(v, String(m), p))
        return null;
      for (const P of u)
        if (!r(v, String(P), p))
          return !1;
      return !0;
    }
    let T, A, D, w, b = m && !p.includePrerelease && m.semver.prerelease.length ? m.semver : !1, _ = y && !p.includePrerelease && y.semver.prerelease.length ? y.semver : !1;
    b && b.prerelease.length === 1 && m.operator === "<" && b.prerelease[0] === 0 && (b = !1);
    for (const v of u) {
      if (w = w || v.operator === ">" || v.operator === ">=", D = D || v.operator === "<" || v.operator === "<=", y) {
        if (_ && v.semver.prerelease && v.semver.prerelease.length && v.semver.major === _.major && v.semver.minor === _.minor && v.semver.patch === _.patch && (_ = !1), v.operator === ">" || v.operator === ">=") {
          if (T = d(y, v, p), T === v && T !== y)
            return !1;
        } else if (y.operator === ">=" && !r(y.semver, String(v), p))
          return !1;
      }
      if (m) {
        if (b && v.semver.prerelease && v.semver.prerelease.length && v.semver.major === b.major && v.semver.minor === b.minor && v.semver.patch === b.patch && (b = !1), v.operator === "<" || v.operator === "<=") {
          if (A = l(m, v, p), A === v && A !== m)
            return !1;
        } else if (m.operator === "<=" && !r(m.semver, String(v), p))
          return !1;
      }
      if (!v.operator && (m || y) && E !== 0)
        return !1;
    }
    return !(y && D && !m && E !== 0 || m && w && !y && E !== 0 || _ || b);
  }, d = (f, u, p) => {
    if (!f)
      return u;
    const g = i(f.semver, u.semver, p);
    return g > 0 ? f : g < 0 || u.operator === ">" && f.operator === ">=" ? u : f;
  }, l = (f, u, p) => {
    if (!f)
      return u;
    const g = i(f.semver, u.semver, p);
    return g < 0 ? f : g > 0 || u.operator === "<" && f.operator === "<=" ? u : f;
  };
  return Ac = o, Ac;
}
var Pc, Ch;
function sg() {
  if (Ch) return Pc;
  Ch = 1;
  const e = Ai(), t = Js(), n = ht(), r = tg(), i = vr(), o = M0(), s = B0(), a = $0(), c = q0(), d = W0(), l = H0(), f = j0(), u = G0(), p = kt(), g = z0(), y = V0(), m = Cl(), E = K0(), T = Y0(), A = Zs(), D = Tl(), w = ng(), b = rg(), _ = Rl(), v = Al(), P = ig(), C = X0(), U = eo(), F = Ft(), M = to(), N = Q0(), k = Z0(), B = eb(), O = tb(), G = nb(), Y = Pl(), se = rb(), Ee = ib(), re = sb(), Ie = ob(), Re = ab();
  return Pc = {
    parse: i,
    valid: o,
    clean: s,
    inc: a,
    diff: c,
    major: d,
    minor: l,
    patch: f,
    prerelease: u,
    compare: p,
    rcompare: g,
    compareLoose: y,
    compareBuild: m,
    sort: E,
    rsort: T,
    gt: A,
    lt: D,
    eq: w,
    neq: b,
    gte: _,
    lte: v,
    cmp: P,
    coerce: C,
    Comparator: U,
    Range: F,
    satisfies: M,
    toComparators: N,
    maxSatisfying: k,
    minSatisfying: B,
    minVersion: O,
    validRange: G,
    outside: Y,
    gtr: se,
    ltr: Ee,
    intersects: re,
    simplifyRange: Ie,
    subset: Re,
    SemVer: n,
    re: e.re,
    src: e.src,
    tokens: e.t,
    SEMVER_SPEC_VERSION: t.SEMVER_SPEC_VERSION,
    RELEASE_TYPES: t.RELEASE_TYPES,
    compareIdentifiers: r.compareIdentifiers,
    rcompareIdentifiers: r.rcompareIdentifiers
  }, Pc;
}
var Xn = {}, ai = { exports: {} };
ai.exports;
var Th;
function cb() {
  return Th || (Th = 1, (function(e, t) {
    var n = 200, r = "__lodash_hash_undefined__", i = 1, o = 2, s = 9007199254740991, a = "[object Arguments]", c = "[object Array]", d = "[object AsyncFunction]", l = "[object Boolean]", f = "[object Date]", u = "[object Error]", p = "[object Function]", g = "[object GeneratorFunction]", y = "[object Map]", m = "[object Number]", E = "[object Null]", T = "[object Object]", A = "[object Promise]", D = "[object Proxy]", w = "[object RegExp]", b = "[object Set]", _ = "[object String]", v = "[object Symbol]", P = "[object Undefined]", C = "[object WeakMap]", U = "[object ArrayBuffer]", F = "[object DataView]", M = "[object Float32Array]", N = "[object Float64Array]", k = "[object Int8Array]", B = "[object Int16Array]", O = "[object Int32Array]", G = "[object Uint8Array]", Y = "[object Uint8ClampedArray]", se = "[object Uint16Array]", Ee = "[object Uint32Array]", re = /[\\^$.*+?()[\]{}|]/g, Ie = /^\[object .+?Constructor\]$/, Re = /^(?:0|[1-9]\d*)$/, te = {};
    te[M] = te[N] = te[k] = te[B] = te[O] = te[G] = te[Y] = te[se] = te[Ee] = !0, te[a] = te[c] = te[U] = te[l] = te[F] = te[f] = te[u] = te[p] = te[y] = te[m] = te[T] = te[w] = te[b] = te[_] = te[C] = !1;
    var Se = typeof Lt == "object" && Lt && Lt.Object === Object && Lt, De = typeof self == "object" && self && self.Object === Object && self, Ue = Se || De || Function("return this")(), We = t && !t.nodeType && t, $e = We && !0 && e && !e.nodeType && e, Fe = $e && $e.exports === We, R = Fe && Se.process, S = (function() {
      try {
        return R && R.binding && R.binding("util");
      } catch {
      }
    })(), q = S && S.isTypedArray;
    function L(x, $) {
      for (var ne = -1, we = x == null ? 0 : x.length, Ke = 0, Ne = []; ++ne < we; ) {
        var Ze = x[ne];
        $(Ze, ne, x) && (Ne[Ke++] = Ze);
      }
      return Ne;
    }
    function Oe(x, $) {
      for (var ne = -1, we = $.length, Ke = x.length; ++ne < we; )
        x[Ke + ne] = $[ne];
      return x;
    }
    function W(x, $) {
      for (var ne = -1, we = x == null ? 0 : x.length; ++ne < we; )
        if ($(x[ne], ne, x))
          return !0;
      return !1;
    }
    function V(x, $) {
      for (var ne = -1, we = Array(x); ++ne < x; )
        we[ne] = $(ne);
      return we;
    }
    function ue(x) {
      return function($) {
        return x($);
      };
    }
    function ve(x, $) {
      return x.has($);
    }
    function de(x, $) {
      return x == null ? void 0 : x[$];
    }
    function h(x) {
      var $ = -1, ne = Array(x.size);
      return x.forEach(function(we, Ke) {
        ne[++$] = [Ke, we];
      }), ne;
    }
    function H(x, $) {
      return function(ne) {
        return x($(ne));
      };
    }
    function K(x) {
      var $ = -1, ne = Array(x.size);
      return x.forEach(function(we) {
        ne[++$] = we;
      }), ne;
    }
    var le = Array.prototype, X = Function.prototype, ce = Object.prototype, oe = Ue["__core-js_shared__"], fe = X.toString, pe = ce.hasOwnProperty, Te = (function() {
      var x = /[^.]+$/.exec(oe && oe.keys && oe.keys.IE_PROTO || "");
      return x ? "Symbol(src)_1." + x : "";
    })(), _e = ce.toString, ye = RegExp(
      "^" + fe.call(pe).replace(re, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
    ), I = Fe ? Ue.Buffer : void 0, j = Ue.Symbol, Z = Ue.Uint8Array, J = ce.propertyIsEnumerable, ee = le.splice, he = j ? j.toStringTag : void 0, ae = Object.getOwnPropertySymbols, me = I ? I.isBuffer : void 0, Ce = H(Object.keys, Object), Ae = Gn(Ue, "DataView"), Ge = Gn(Ue, "Map"), Qe = Gn(Ue, "Promise"), qe = Gn(Ue, "Set"), jn = Gn(Ue, "WeakMap"), xt = Gn(Object, "create"), bn = Tn(Ae), Xg = Tn(Ge), Jg = Tn(Qe), Qg = Tn(qe), Zg = Tn(jn), Wl = j ? j.prototype : void 0, co = Wl ? Wl.valueOf : void 0;
    function Sn(x) {
      var $ = -1, ne = x == null ? 0 : x.length;
      for (this.clear(); ++$ < ne; ) {
        var we = x[$];
        this.set(we[0], we[1]);
      }
    }
    function ey() {
      this.__data__ = xt ? xt(null) : {}, this.size = 0;
    }
    function ty(x) {
      var $ = this.has(x) && delete this.__data__[x];
      return this.size -= $ ? 1 : 0, $;
    }
    function ny(x) {
      var $ = this.__data__;
      if (xt) {
        var ne = $[x];
        return ne === r ? void 0 : ne;
      }
      return pe.call($, x) ? $[x] : void 0;
    }
    function ry(x) {
      var $ = this.__data__;
      return xt ? $[x] !== void 0 : pe.call($, x);
    }
    function iy(x, $) {
      var ne = this.__data__;
      return this.size += this.has(x) ? 0 : 1, ne[x] = xt && $ === void 0 ? r : $, this;
    }
    Sn.prototype.clear = ey, Sn.prototype.delete = ty, Sn.prototype.get = ny, Sn.prototype.has = ry, Sn.prototype.set = iy;
    function jt(x) {
      var $ = -1, ne = x == null ? 0 : x.length;
      for (this.clear(); ++$ < ne; ) {
        var we = x[$];
        this.set(we[0], we[1]);
      }
    }
    function sy() {
      this.__data__ = [], this.size = 0;
    }
    function oy(x) {
      var $ = this.__data__, ne = Oi($, x);
      if (ne < 0)
        return !1;
      var we = $.length - 1;
      return ne == we ? $.pop() : ee.call($, ne, 1), --this.size, !0;
    }
    function ay(x) {
      var $ = this.__data__, ne = Oi($, x);
      return ne < 0 ? void 0 : $[ne][1];
    }
    function cy(x) {
      return Oi(this.__data__, x) > -1;
    }
    function ly(x, $) {
      var ne = this.__data__, we = Oi(ne, x);
      return we < 0 ? (++this.size, ne.push([x, $])) : ne[we][1] = $, this;
    }
    jt.prototype.clear = sy, jt.prototype.delete = oy, jt.prototype.get = ay, jt.prototype.has = cy, jt.prototype.set = ly;
    function Cn(x) {
      var $ = -1, ne = x == null ? 0 : x.length;
      for (this.clear(); ++$ < ne; ) {
        var we = x[$];
        this.set(we[0], we[1]);
      }
    }
    function uy() {
      this.size = 0, this.__data__ = {
        hash: new Sn(),
        map: new (Ge || jt)(),
        string: new Sn()
      };
    }
    function dy(x) {
      var $ = Li(this, x).delete(x);
      return this.size -= $ ? 1 : 0, $;
    }
    function fy(x) {
      return Li(this, x).get(x);
    }
    function hy(x) {
      return Li(this, x).has(x);
    }
    function py(x, $) {
      var ne = Li(this, x), we = ne.size;
      return ne.set(x, $), this.size += ne.size == we ? 0 : 1, this;
    }
    Cn.prototype.clear = uy, Cn.prototype.delete = dy, Cn.prototype.get = fy, Cn.prototype.has = hy, Cn.prototype.set = py;
    function Ni(x) {
      var $ = -1, ne = x == null ? 0 : x.length;
      for (this.__data__ = new Cn(); ++$ < ne; )
        this.add(x[$]);
    }
    function my(x) {
      return this.__data__.set(x, r), this;
    }
    function gy(x) {
      return this.__data__.has(x);
    }
    Ni.prototype.add = Ni.prototype.push = my, Ni.prototype.has = gy;
    function sn(x) {
      var $ = this.__data__ = new jt(x);
      this.size = $.size;
    }
    function yy() {
      this.__data__ = new jt(), this.size = 0;
    }
    function vy(x) {
      var $ = this.__data__, ne = $.delete(x);
      return this.size = $.size, ne;
    }
    function wy(x) {
      return this.__data__.get(x);
    }
    function Ey(x) {
      return this.__data__.has(x);
    }
    function _y(x, $) {
      var ne = this.__data__;
      if (ne instanceof jt) {
        var we = ne.__data__;
        if (!Ge || we.length < n - 1)
          return we.push([x, $]), this.size = ++ne.size, this;
        ne = this.__data__ = new Cn(we);
      }
      return ne.set(x, $), this.size = ne.size, this;
    }
    sn.prototype.clear = yy, sn.prototype.delete = vy, sn.prototype.get = wy, sn.prototype.has = Ey, sn.prototype.set = _y;
    function by(x, $) {
      var ne = ki(x), we = !ne && Uy(x), Ke = !ne && !we && lo(x), Ne = !ne && !we && !Ke && Jl(x), Ze = ne || we || Ke || Ne, tt = Ze ? V(x.length, String) : [], rt = tt.length;
      for (var Je in x)
        pe.call(x, Je) && !(Ze && // Safari 9 has enumerable `arguments.length` in strict mode.
        (Je == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
        Ke && (Je == "offset" || Je == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
        Ne && (Je == "buffer" || Je == "byteLength" || Je == "byteOffset") || // Skip index properties.
        Ny(Je, rt))) && tt.push(Je);
      return tt;
    }
    function Oi(x, $) {
      for (var ne = x.length; ne--; )
        if (Vl(x[ne][0], $))
          return ne;
      return -1;
    }
    function Sy(x, $, ne) {
      var we = $(x);
      return ki(x) ? we : Oe(we, ne(x));
    }
    function Er(x) {
      return x == null ? x === void 0 ? P : E : he && he in Object(x) ? Dy(x) : Fy(x);
    }
    function Hl(x) {
      return _r(x) && Er(x) == a;
    }
    function jl(x, $, ne, we, Ke) {
      return x === $ ? !0 : x == null || $ == null || !_r(x) && !_r($) ? x !== x && $ !== $ : Cy(x, $, ne, we, jl, Ke);
    }
    function Cy(x, $, ne, we, Ke, Ne) {
      var Ze = ki(x), tt = ki($), rt = Ze ? c : on(x), Je = tt ? c : on($);
      rt = rt == a ? T : rt, Je = Je == a ? T : Je;
      var Et = rt == T, Nt = Je == T, ot = rt == Je;
      if (ot && lo(x)) {
        if (!lo($))
          return !1;
        Ze = !0, Et = !1;
      }
      if (ot && !Et)
        return Ne || (Ne = new sn()), Ze || Jl(x) ? Gl(x, $, ne, we, Ke, Ne) : Py(x, $, rt, ne, we, Ke, Ne);
      if (!(ne & i)) {
        var Rt = Et && pe.call(x, "__wrapped__"), At = Nt && pe.call($, "__wrapped__");
        if (Rt || At) {
          var an = Rt ? x.value() : x, Gt = At ? $.value() : $;
          return Ne || (Ne = new sn()), Ke(an, Gt, ne, we, Ne);
        }
      }
      return ot ? (Ne || (Ne = new sn()), Iy(x, $, ne, we, Ke, Ne)) : !1;
    }
    function Ty(x) {
      if (!Xl(x) || Ly(x))
        return !1;
      var $ = Kl(x) ? ye : Ie;
      return $.test(Tn(x));
    }
    function Ry(x) {
      return _r(x) && Yl(x.length) && !!te[Er(x)];
    }
    function Ay(x) {
      if (!ky(x))
        return Ce(x);
      var $ = [];
      for (var ne in Object(x))
        pe.call(x, ne) && ne != "constructor" && $.push(ne);
      return $;
    }
    function Gl(x, $, ne, we, Ke, Ne) {
      var Ze = ne & i, tt = x.length, rt = $.length;
      if (tt != rt && !(Ze && rt > tt))
        return !1;
      var Je = Ne.get(x);
      if (Je && Ne.get($))
        return Je == $;
      var Et = -1, Nt = !0, ot = ne & o ? new Ni() : void 0;
      for (Ne.set(x, $), Ne.set($, x); ++Et < tt; ) {
        var Rt = x[Et], At = $[Et];
        if (we)
          var an = Ze ? we(At, Rt, Et, $, x, Ne) : we(Rt, At, Et, x, $, Ne);
        if (an !== void 0) {
          if (an)
            continue;
          Nt = !1;
          break;
        }
        if (ot) {
          if (!W($, function(Gt, Rn) {
            if (!ve(ot, Rn) && (Rt === Gt || Ke(Rt, Gt, ne, we, Ne)))
              return ot.push(Rn);
          })) {
            Nt = !1;
            break;
          }
        } else if (!(Rt === At || Ke(Rt, At, ne, we, Ne))) {
          Nt = !1;
          break;
        }
      }
      return Ne.delete(x), Ne.delete($), Nt;
    }
    function Py(x, $, ne, we, Ke, Ne, Ze) {
      switch (ne) {
        case F:
          if (x.byteLength != $.byteLength || x.byteOffset != $.byteOffset)
            return !1;
          x = x.buffer, $ = $.buffer;
        case U:
          return !(x.byteLength != $.byteLength || !Ne(new Z(x), new Z($)));
        case l:
        case f:
        case m:
          return Vl(+x, +$);
        case u:
          return x.name == $.name && x.message == $.message;
        case w:
        case _:
          return x == $ + "";
        case y:
          var tt = h;
        case b:
          var rt = we & i;
          if (tt || (tt = K), x.size != $.size && !rt)
            return !1;
          var Je = Ze.get(x);
          if (Je)
            return Je == $;
          we |= o, Ze.set(x, $);
          var Et = Gl(tt(x), tt($), we, Ke, Ne, Ze);
          return Ze.delete(x), Et;
        case v:
          if (co)
            return co.call(x) == co.call($);
      }
      return !1;
    }
    function Iy(x, $, ne, we, Ke, Ne) {
      var Ze = ne & i, tt = zl(x), rt = tt.length, Je = zl($), Et = Je.length;
      if (rt != Et && !Ze)
        return !1;
      for (var Nt = rt; Nt--; ) {
        var ot = tt[Nt];
        if (!(Ze ? ot in $ : pe.call($, ot)))
          return !1;
      }
      var Rt = Ne.get(x);
      if (Rt && Ne.get($))
        return Rt == $;
      var At = !0;
      Ne.set(x, $), Ne.set($, x);
      for (var an = Ze; ++Nt < rt; ) {
        ot = tt[Nt];
        var Gt = x[ot], Rn = $[ot];
        if (we)
          var Ql = Ze ? we(Rn, Gt, ot, $, x, Ne) : we(Gt, Rn, ot, x, $, Ne);
        if (!(Ql === void 0 ? Gt === Rn || Ke(Gt, Rn, ne, we, Ne) : Ql)) {
          At = !1;
          break;
        }
        an || (an = ot == "constructor");
      }
      if (At && !an) {
        var Fi = x.constructor, Ui = $.constructor;
        Fi != Ui && "constructor" in x && "constructor" in $ && !(typeof Fi == "function" && Fi instanceof Fi && typeof Ui == "function" && Ui instanceof Ui) && (At = !1);
      }
      return Ne.delete(x), Ne.delete($), At;
    }
    function zl(x) {
      return Sy(x, $y, xy);
    }
    function Li(x, $) {
      var ne = x.__data__;
      return Oy($) ? ne[typeof $ == "string" ? "string" : "hash"] : ne.map;
    }
    function Gn(x, $) {
      var ne = de(x, $);
      return Ty(ne) ? ne : void 0;
    }
    function Dy(x) {
      var $ = pe.call(x, he), ne = x[he];
      try {
        x[he] = void 0;
        var we = !0;
      } catch {
      }
      var Ke = _e.call(x);
      return we && ($ ? x[he] = ne : delete x[he]), Ke;
    }
    var xy = ae ? function(x) {
      return x == null ? [] : (x = Object(x), L(ae(x), function($) {
        return J.call(x, $);
      }));
    } : qy, on = Er;
    (Ae && on(new Ae(new ArrayBuffer(1))) != F || Ge && on(new Ge()) != y || Qe && on(Qe.resolve()) != A || qe && on(new qe()) != b || jn && on(new jn()) != C) && (on = function(x) {
      var $ = Er(x), ne = $ == T ? x.constructor : void 0, we = ne ? Tn(ne) : "";
      if (we)
        switch (we) {
          case bn:
            return F;
          case Xg:
            return y;
          case Jg:
            return A;
          case Qg:
            return b;
          case Zg:
            return C;
        }
      return $;
    });
    function Ny(x, $) {
      return $ = $ ?? s, !!$ && (typeof x == "number" || Re.test(x)) && x > -1 && x % 1 == 0 && x < $;
    }
    function Oy(x) {
      var $ = typeof x;
      return $ == "string" || $ == "number" || $ == "symbol" || $ == "boolean" ? x !== "__proto__" : x === null;
    }
    function Ly(x) {
      return !!Te && Te in x;
    }
    function ky(x) {
      var $ = x && x.constructor, ne = typeof $ == "function" && $.prototype || ce;
      return x === ne;
    }
    function Fy(x) {
      return _e.call(x);
    }
    function Tn(x) {
      if (x != null) {
        try {
          return fe.call(x);
        } catch {
        }
        try {
          return x + "";
        } catch {
        }
      }
      return "";
    }
    function Vl(x, $) {
      return x === $ || x !== x && $ !== $;
    }
    var Uy = Hl(/* @__PURE__ */ (function() {
      return arguments;
    })()) ? Hl : function(x) {
      return _r(x) && pe.call(x, "callee") && !J.call(x, "callee");
    }, ki = Array.isArray;
    function My(x) {
      return x != null && Yl(x.length) && !Kl(x);
    }
    var lo = me || Wy;
    function By(x, $) {
      return jl(x, $);
    }
    function Kl(x) {
      if (!Xl(x))
        return !1;
      var $ = Er(x);
      return $ == p || $ == g || $ == d || $ == D;
    }
    function Yl(x) {
      return typeof x == "number" && x > -1 && x % 1 == 0 && x <= s;
    }
    function Xl(x) {
      var $ = typeof x;
      return x != null && ($ == "object" || $ == "function");
    }
    function _r(x) {
      return x != null && typeof x == "object";
    }
    var Jl = q ? ue(q) : Ry;
    function $y(x) {
      return My(x) ? by(x) : Ay(x);
    }
    function qy() {
      return [];
    }
    function Wy() {
      return !1;
    }
    e.exports = By;
  })(ai, ai.exports)), ai.exports;
}
var Rh;
function lb() {
  if (Rh) return Xn;
  Rh = 1, Object.defineProperty(Xn, "__esModule", { value: !0 }), Xn.DownloadedUpdateHelper = void 0, Xn.createTempUpdateFile = a;
  const e = St, t = ge, n = cb(), r = /* @__PURE__ */ En(), i = z;
  let o = class {
    constructor(d) {
      this.cacheDir = d, this._file = null, this._packageFile = null, this.versionInfo = null, this.fileInfo = null, this._downloadedFileInfo = null;
    }
    get downloadedFileInfo() {
      return this._downloadedFileInfo;
    }
    get file() {
      return this._file;
    }
    get packageFile() {
      return this._packageFile;
    }
    get cacheDirForPendingUpdate() {
      return i.join(this.cacheDir, "pending");
    }
    async validateDownloadedPath(d, l, f, u) {
      if (this.versionInfo != null && this.file === d && this.fileInfo != null)
        return n(this.versionInfo, l) && n(this.fileInfo.info, f.info) && await (0, r.pathExists)(d) ? d : null;
      const p = await this.getValidCachedUpdateFile(f, u);
      return p === null ? null : (u.info(`Update has already been downloaded to ${d}).`), this._file = p, p);
    }
    async setDownloadedFile(d, l, f, u, p, g) {
      this._file = d, this._packageFile = l, this.versionInfo = f, this.fileInfo = u, this._downloadedFileInfo = {
        fileName: p,
        sha512: u.info.sha512,
        isAdminRightsRequired: u.info.isAdminRightsRequired === !0
      }, g && await (0, r.outputJson)(this.getUpdateInfoFile(), this._downloadedFileInfo);
    }
    async clear() {
      this._file = null, this._packageFile = null, this.versionInfo = null, this.fileInfo = null, await this.cleanCacheDirForPendingUpdate();
    }
    async cleanCacheDirForPendingUpdate() {
      try {
        await (0, r.emptyDir)(this.cacheDirForPendingUpdate);
      } catch {
      }
    }
    /**
     * Returns "update-info.json" which is created in the update cache directory's "pending" subfolder after the first update is downloaded.  If the update file does not exist then the cache is cleared and recreated.  If the update file exists then its properties are validated.
     * @param fileInfo
     * @param logger
     */
    async getValidCachedUpdateFile(d, l) {
      const f = this.getUpdateInfoFile();
      if (!await (0, r.pathExists)(f))
        return null;
      let p;
      try {
        p = await (0, r.readJson)(f);
      } catch (E) {
        let T = "No cached update info available";
        return E.code !== "ENOENT" && (await this.cleanCacheDirForPendingUpdate(), T += ` (error on read: ${E.message})`), l.info(T), null;
      }
      if (!((p == null ? void 0 : p.fileName) !== null))
        return l.warn("Cached update info is corrupted: no fileName, directory for cached update will be cleaned"), await this.cleanCacheDirForPendingUpdate(), null;
      if (d.info.sha512 !== p.sha512)
        return l.info(`Cached update sha512 checksum doesn't match the latest available update. New update must be downloaded. Cached: ${p.sha512}, expected: ${d.info.sha512}. Directory for cached update will be cleaned`), await this.cleanCacheDirForPendingUpdate(), null;
      const y = i.join(this.cacheDirForPendingUpdate, p.fileName);
      if (!await (0, r.pathExists)(y))
        return l.info("Cached update file doesn't exist"), null;
      const m = await s(y);
      return d.info.sha512 !== m ? (l.warn(`Sha512 checksum doesn't match the latest available update. New update must be downloaded. Cached: ${m}, expected: ${d.info.sha512}`), await this.cleanCacheDirForPendingUpdate(), null) : (this._downloadedFileInfo = p, y);
    }
    getUpdateInfoFile() {
      return i.join(this.cacheDirForPendingUpdate, "update-info.json");
    }
  };
  Xn.DownloadedUpdateHelper = o;
  function s(c, d = "sha512", l = "base64", f) {
    return new Promise((u, p) => {
      const g = (0, e.createHash)(d);
      g.on("error", p).setEncoding(l), (0, t.createReadStream)(c, {
        ...f,
        highWaterMark: 1024 * 1024
        /* better to use more memory but hash faster */
      }).on("error", p).on("end", () => {
        g.end(), u(g.read());
      }).pipe(g, { end: !1 });
    });
  }
  async function a(c, d, l) {
    let f = 0, u = i.join(d, c);
    for (let p = 0; p < 3; p++)
      try {
        return await (0, r.unlink)(u), u;
      } catch (g) {
        if (g.code === "ENOENT")
          return u;
        l.warn(`Error on remove temp update file: ${g}`), u = i.join(d, `${f++}-${c}`);
      }
    return u;
  }
  return Xn;
}
var Wr = {}, is = {}, Ah;
function ub() {
  if (Ah) return is;
  Ah = 1, Object.defineProperty(is, "__esModule", { value: !0 }), is.getAppCacheDir = n;
  const e = z, t = Ei;
  function n() {
    const r = (0, t.homedir)();
    let i;
    return process.platform === "win32" ? i = process.env.LOCALAPPDATA || e.join(r, "AppData", "Local") : process.platform === "darwin" ? i = e.join(r, "Library", "Caches") : i = process.env.XDG_CACHE_HOME || e.join(r, ".cache"), i;
  }
  return is;
}
var Ph;
function db() {
  if (Ph) return Wr;
  Ph = 1, Object.defineProperty(Wr, "__esModule", { value: !0 }), Wr.ElectronAppAdapter = void 0;
  const e = z, t = ub();
  let n = class {
    constructor(i = Mn.app) {
      this.app = i;
    }
    whenReady() {
      return this.app.whenReady();
    }
    get version() {
      return this.app.getVersion();
    }
    get name() {
      return this.app.getName();
    }
    get isPackaged() {
      return this.app.isPackaged === !0;
    }
    get appUpdateConfigPath() {
      return this.isPackaged ? e.join(process.resourcesPath, "app-update.yml") : e.join(this.app.getAppPath(), "dev-app-update.yml");
    }
    get userDataPath() {
      return this.app.getPath("userData");
    }
    get baseCachePath() {
      return (0, t.getAppCacheDir)();
    }
    quit() {
      this.app.quit();
    }
    relaunch() {
      this.app.relaunch();
    }
    onQuit(i) {
      this.app.once("quit", (o, s) => i(s));
    }
  };
  return Wr.ElectronAppAdapter = n, Wr;
}
var Ic = {}, Ih;
function fb() {
  return Ih || (Ih = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.ElectronHttpExecutor = e.NET_SESSION_NAME = void 0, e.getNetSession = n;
    const t = nt();
    e.NET_SESSION_NAME = "electron-updater";
    function n() {
      return Mn.session.fromPartition(e.NET_SESSION_NAME, {
        cache: !1
      });
    }
    class r extends t.HttpExecutor {
      constructor(o) {
        super(), this.proxyLoginCallback = o, this.cachedSession = null;
      }
      async download(o, s, a) {
        return await a.cancellationToken.createPromise((c, d, l) => {
          const f = {
            headers: a.headers || void 0,
            redirect: "manual"
          };
          (0, t.configureRequestUrl)(o, f), (0, t.configureRequestOptions)(f), this.doDownload(f, {
            destination: s,
            options: a,
            onCancel: l,
            callback: (u) => {
              u == null ? c(s) : d(u);
            },
            responseHandler: null
          }, 0);
        });
      }
      createRequest(o, s) {
        o.headers && o.headers.Host && (o.host = o.headers.Host, delete o.headers.Host), this.cachedSession == null && (this.cachedSession = n());
        const a = Mn.net.request({
          ...o,
          session: this.cachedSession
        });
        return a.on("response", s), this.proxyLoginCallback != null && a.on("login", this.proxyLoginCallback), a;
      }
      addRedirectHandlers(o, s, a, c, d) {
        o.on("redirect", (l, f, u) => {
          o.abort(), c > this.maxRedirects ? a(this.createMaxRedirectError()) : d(t.HttpExecutor.prepareRedirectUrlOptions(u, s));
        });
      }
    }
    e.ElectronHttpExecutor = r;
  })(Ic)), Ic;
}
var Hr = {}, Jn = {}, Dh;
function qn() {
  if (Dh) return Jn;
  Dh = 1, Object.defineProperty(Jn, "__esModule", { value: !0 }), Jn.newBaseUrl = t, Jn.newUrlFromBase = n, Jn.getChannelFilename = r;
  const e = nn;
  function t(i) {
    const o = new e.URL(i);
    return o.pathname.endsWith("/") || (o.pathname += "/"), o;
  }
  function n(i, o, s = !1) {
    const a = new e.URL(i, o), c = o.search;
    return c != null && c.length !== 0 ? a.search = c : s && (a.search = `noCache=${Date.now().toString(32)}`), a;
  }
  function r(i) {
    return `${i}.yml`;
  }
  return Jn;
}
var zt = {}, Dc, xh;
function og() {
  if (xh) return Dc;
  xh = 1;
  var e = "[object Symbol]", t = /[\\^$.*+?()[\]{}|]/g, n = RegExp(t.source), r = typeof Lt == "object" && Lt && Lt.Object === Object && Lt, i = typeof self == "object" && self && self.Object === Object && self, o = r || i || Function("return this")(), s = Object.prototype, a = s.toString, c = o.Symbol, d = c ? c.prototype : void 0, l = d ? d.toString : void 0;
  function f(m) {
    if (typeof m == "string")
      return m;
    if (p(m))
      return l ? l.call(m) : "";
    var E = m + "";
    return E == "0" && 1 / m == -1 / 0 ? "-0" : E;
  }
  function u(m) {
    return !!m && typeof m == "object";
  }
  function p(m) {
    return typeof m == "symbol" || u(m) && a.call(m) == e;
  }
  function g(m) {
    return m == null ? "" : f(m);
  }
  function y(m) {
    return m = g(m), m && n.test(m) ? m.replace(t, "\\$&") : m;
  }
  return Dc = y, Dc;
}
var Nh;
function Tt() {
  if (Nh) return zt;
  Nh = 1, Object.defineProperty(zt, "__esModule", { value: !0 }), zt.Provider = void 0, zt.findFile = s, zt.parseUpdateInfo = a, zt.getFileList = c, zt.resolveFiles = d;
  const e = nt(), t = bl(), n = nn, r = qn(), i = og();
  let o = class {
    constructor(f) {
      this.runtimeOptions = f, this.requestHeaders = null, this.executor = f.executor;
    }
    // By default, the blockmap file is in the same directory as the main file
    // But some providers may have a different blockmap file, so we need to override this method
    getBlockMapFiles(f, u, p, g = null) {
      const y = (0, r.newUrlFromBase)(`${f.pathname}.blockmap`, f);
      return [(0, r.newUrlFromBase)(`${f.pathname.replace(new RegExp(i(p), "g"), u)}.blockmap`, g ? new n.URL(g) : f), y];
    }
    get isUseMultipleRangeRequest() {
      return this.runtimeOptions.isUseMultipleRangeRequest !== !1;
    }
    getChannelFilePrefix() {
      if (this.runtimeOptions.platform === "linux") {
        const f = process.env.TEST_UPDATER_ARCH || process.arch;
        return "-linux" + (f === "x64" ? "" : `-${f}`);
      } else
        return this.runtimeOptions.platform === "darwin" ? "-mac" : "";
    }
    // due to historical reasons for windows we use channel name without platform specifier
    getDefaultChannelName() {
      return this.getCustomChannelName("latest");
    }
    getCustomChannelName(f) {
      return `${f}${this.getChannelFilePrefix()}`;
    }
    get fileExtraDownloadHeaders() {
      return null;
    }
    setRequestHeaders(f) {
      this.requestHeaders = f;
    }
    /**
     * Method to perform API request only to resolve update info, but not to download update.
     */
    httpRequest(f, u, p) {
      return this.executor.request(this.createRequestOptions(f, u), p);
    }
    createRequestOptions(f, u) {
      const p = {};
      return this.requestHeaders == null ? u != null && (p.headers = u) : p.headers = u == null ? this.requestHeaders : { ...this.requestHeaders, ...u }, (0, e.configureRequestUrl)(f, p), p;
    }
  };
  zt.Provider = o;
  function s(l, f, u) {
    var p;
    if (l.length === 0)
      throw (0, e.newError)("No files provided", "ERR_UPDATER_NO_FILES_PROVIDED");
    const g = l.filter((m) => m.url.pathname.toLowerCase().endsWith(`.${f.toLowerCase()}`)), y = (p = g.find((m) => [m.url.pathname, m.info.url].some((E) => E.includes(process.arch)))) !== null && p !== void 0 ? p : g.shift();
    return y || (u == null ? l[0] : l.find((m) => !u.some((E) => m.url.pathname.toLowerCase().endsWith(`.${E.toLowerCase()}`))));
  }
  function a(l, f, u) {
    if (l == null)
      throw (0, e.newError)(`Cannot parse update info from ${f} in the latest release artifacts (${u}): rawData: null`, "ERR_UPDATER_INVALID_UPDATE_INFO");
    let p;
    try {
      p = (0, t.load)(l);
    } catch (g) {
      throw (0, e.newError)(`Cannot parse update info from ${f} in the latest release artifacts (${u}): ${g.stack || g.message}, rawData: ${l}`, "ERR_UPDATER_INVALID_UPDATE_INFO");
    }
    return p;
  }
  function c(l) {
    const f = l.files;
    if (f != null && f.length > 0)
      return f;
    if (l.path != null)
      return [
        {
          url: l.path,
          sha2: l.sha2,
          sha512: l.sha512
        }
      ];
    throw (0, e.newError)(`No files provided: ${(0, e.safeStringifyJson)(l)}`, "ERR_UPDATER_NO_FILES_PROVIDED");
  }
  function d(l, f, u = (p) => p) {
    const g = c(l).map((E) => {
      if (E.sha2 == null && E.sha512 == null)
        throw (0, e.newError)(`Update info doesn't contain nor sha256 neither sha512 checksum: ${(0, e.safeStringifyJson)(E)}`, "ERR_UPDATER_NO_CHECKSUM");
      return {
        url: (0, r.newUrlFromBase)(u(E.url), f),
        info: E
      };
    }), y = l.packages, m = y == null ? null : y[process.arch] || y.ia32;
    return m != null && (g[0].packageInfo = {
      ...m,
      path: (0, r.newUrlFromBase)(u(m.path), f).href
    }), g;
  }
  return zt;
}
var Oh;
function ag() {
  if (Oh) return Hr;
  Oh = 1, Object.defineProperty(Hr, "__esModule", { value: !0 }), Hr.GenericProvider = void 0;
  const e = nt(), t = qn(), n = Tt();
  let r = class extends n.Provider {
    constructor(o, s, a) {
      super(a), this.configuration = o, this.updater = s, this.baseUrl = (0, t.newBaseUrl)(this.configuration.url);
    }
    get channel() {
      const o = this.updater.channel || this.configuration.channel;
      return o == null ? this.getDefaultChannelName() : this.getCustomChannelName(o);
    }
    async getLatestVersion() {
      const o = (0, t.getChannelFilename)(this.channel), s = (0, t.newUrlFromBase)(o, this.baseUrl, this.updater.isAddNoCacheQuery);
      for (let a = 0; ; a++)
        try {
          return (0, n.parseUpdateInfo)(await this.httpRequest(s), o, s);
        } catch (c) {
          if (c instanceof e.HttpError && c.statusCode === 404)
            throw (0, e.newError)(`Cannot find channel "${o}" update info: ${c.stack || c.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
          if (c.code === "ECONNREFUSED" && a < 3) {
            await new Promise((d, l) => {
              try {
                setTimeout(d, 1e3 * a);
              } catch (f) {
                l(f);
              }
            });
            continue;
          }
          throw c;
        }
    }
    resolveFiles(o) {
      return (0, n.resolveFiles)(o, this.baseUrl);
    }
  };
  return Hr.GenericProvider = r, Hr;
}
var jr = {}, Gr = {}, Lh;
function hb() {
  if (Lh) return Gr;
  Lh = 1, Object.defineProperty(Gr, "__esModule", { value: !0 }), Gr.BitbucketProvider = void 0;
  const e = nt(), t = qn(), n = Tt();
  let r = class extends n.Provider {
    constructor(o, s, a) {
      super({
        ...a,
        isUseMultipleRangeRequest: !1
      }), this.configuration = o, this.updater = s;
      const { owner: c, slug: d } = o;
      this.baseUrl = (0, t.newBaseUrl)(`https://api.bitbucket.org/2.0/repositories/${c}/${d}/downloads`);
    }
    get channel() {
      return this.updater.channel || this.configuration.channel || "latest";
    }
    async getLatestVersion() {
      const o = new e.CancellationToken(), s = (0, t.getChannelFilename)(this.getCustomChannelName(this.channel)), a = (0, t.newUrlFromBase)(s, this.baseUrl, this.updater.isAddNoCacheQuery);
      try {
        const c = await this.httpRequest(a, void 0, o);
        return (0, n.parseUpdateInfo)(c, s, a);
      } catch (c) {
        throw (0, e.newError)(`Unable to find latest version on ${this.toString()}, please ensure release exists: ${c.stack || c.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
      }
    }
    resolveFiles(o) {
      return (0, n.resolveFiles)(o, this.baseUrl);
    }
    toString() {
      const { owner: o, slug: s } = this.configuration;
      return `Bitbucket (owner: ${o}, slug: ${s}, channel: ${this.channel})`;
    }
  };
  return Gr.BitbucketProvider = r, Gr;
}
var dn = {}, kh;
function cg() {
  if (kh) return dn;
  kh = 1, Object.defineProperty(dn, "__esModule", { value: !0 }), dn.GitHubProvider = dn.BaseGitHubProvider = void 0, dn.computeReleaseNotes = d;
  const e = nt(), t = sg(), n = nn, r = qn(), i = Tt(), o = /\/tag\/([^/]+)$/;
  class s extends i.Provider {
    constructor(f, u, p) {
      super({
        ...p,
        /* because GitHib uses S3 */
        isUseMultipleRangeRequest: !1
      }), this.options = f, this.baseUrl = (0, r.newBaseUrl)((0, e.githubUrl)(f, u));
      const g = u === "github.com" ? "api.github.com" : u;
      this.baseApiUrl = (0, r.newBaseUrl)((0, e.githubUrl)(f, g));
    }
    computeGithubBasePath(f) {
      const u = this.options.host;
      return u && !["github.com", "api.github.com"].includes(u) ? `/api/v3${f}` : f;
    }
  }
  dn.BaseGitHubProvider = s;
  let a = class extends s {
    constructor(f, u, p) {
      super(f, "github.com", p), this.options = f, this.updater = u;
    }
    get channel() {
      const f = this.updater.channel || this.options.channel;
      return f == null ? this.getDefaultChannelName() : this.getCustomChannelName(f);
    }
    async getLatestVersion() {
      var f, u, p, g, y;
      const m = new e.CancellationToken(), E = await this.httpRequest((0, r.newUrlFromBase)(`${this.basePath}.atom`, this.baseUrl), {
        accept: "application/xml, application/atom+xml, text/xml, */*"
      }, m), T = (0, e.parseXml)(E);
      let A = T.element("entry", !1, "No published versions on GitHub"), D = null;
      try {
        if (this.updater.allowPrerelease) {
          const C = ((f = this.updater) === null || f === void 0 ? void 0 : f.channel) || ((u = t.prerelease(this.updater.currentVersion)) === null || u === void 0 ? void 0 : u[0]) || null;
          if (C === null)
            D = o.exec(A.element("link").attribute("href"))[1];
          else
            for (const U of T.getElements("entry")) {
              const F = o.exec(U.element("link").attribute("href"));
              if (F === null)
                continue;
              const M = F[1], N = ((p = t.prerelease(M)) === null || p === void 0 ? void 0 : p[0]) || null, k = !C || ["alpha", "beta"].includes(C), B = N !== null && !["alpha", "beta"].includes(String(N));
              if (k && !B && !(C === "beta" && N === "alpha")) {
                D = M;
                break;
              }
              if (N && N === C) {
                D = M;
                break;
              }
            }
        } else {
          D = await this.getLatestTagName(m);
          for (const C of T.getElements("entry"))
            if (o.exec(C.element("link").attribute("href"))[1] === D) {
              A = C;
              break;
            }
        }
      } catch (C) {
        throw (0, e.newError)(`Cannot parse releases feed: ${C.stack || C.message},
XML:
${E}`, "ERR_UPDATER_INVALID_RELEASE_FEED");
      }
      if (D == null)
        throw (0, e.newError)("No published versions on GitHub", "ERR_UPDATER_NO_PUBLISHED_VERSIONS");
      let w, b = "", _ = "";
      const v = async (C) => {
        b = (0, r.getChannelFilename)(C), _ = (0, r.newUrlFromBase)(this.getBaseDownloadPath(String(D), b), this.baseUrl);
        const U = this.createRequestOptions(_);
        try {
          return await this.executor.request(U, m);
        } catch (F) {
          throw F instanceof e.HttpError && F.statusCode === 404 ? (0, e.newError)(`Cannot find ${b} in the latest release artifacts (${_}): ${F.stack || F.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND") : F;
        }
      };
      try {
        let C = this.channel;
        this.updater.allowPrerelease && (!((g = t.prerelease(D)) === null || g === void 0) && g[0]) && (C = this.getCustomChannelName(String((y = t.prerelease(D)) === null || y === void 0 ? void 0 : y[0]))), w = await v(C);
      } catch (C) {
        if (this.updater.allowPrerelease)
          w = await v(this.getDefaultChannelName());
        else
          throw C;
      }
      const P = (0, i.parseUpdateInfo)(w, b, _);
      return P.releaseName == null && (P.releaseName = A.elementValueOrEmpty("title")), P.releaseNotes == null && (P.releaseNotes = d(this.updater.currentVersion, this.updater.fullChangelog, T, A)), {
        tag: D,
        ...P
      };
    }
    async getLatestTagName(f) {
      const u = this.options, p = u.host == null || u.host === "github.com" ? (0, r.newUrlFromBase)(`${this.basePath}/latest`, this.baseUrl) : new n.URL(`${this.computeGithubBasePath(`/repos/${u.owner}/${u.repo}/releases`)}/latest`, this.baseApiUrl);
      try {
        const g = await this.httpRequest(p, { Accept: "application/json" }, f);
        return g == null ? null : JSON.parse(g).tag_name;
      } catch (g) {
        throw (0, e.newError)(`Unable to find latest version on GitHub (${p}), please ensure a production release exists: ${g.stack || g.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
      }
    }
    get basePath() {
      return `/${this.options.owner}/${this.options.repo}/releases`;
    }
    resolveFiles(f) {
      return (0, i.resolveFiles)(f, this.baseUrl, (u) => this.getBaseDownloadPath(f.tag, u.replace(/ /g, "-")));
    }
    getBaseDownloadPath(f, u) {
      return `${this.basePath}/download/${f}/${u}`;
    }
  };
  dn.GitHubProvider = a;
  function c(l) {
    const f = l.elementValueOrEmpty("content");
    return f === "No content." ? "" : f;
  }
  function d(l, f, u, p) {
    if (!f)
      return c(p);
    const g = [];
    for (const y of u.getElements("entry")) {
      const m = /\/tag\/v?([^/]+)$/.exec(y.element("link").attribute("href"))[1];
      t.valid(m) && t.lt(l, m) && g.push({
        version: m,
        note: c(y)
      });
    }
    return g.sort((y, m) => t.rcompare(y.version, m.version));
  }
  return dn;
}
var zr = {}, Fh;
function pb() {
  if (Fh) return zr;
  Fh = 1, Object.defineProperty(zr, "__esModule", { value: !0 }), zr.GitLabProvider = void 0;
  const e = nt(), t = nn, n = og(), r = qn(), i = Tt();
  let o = class extends i.Provider {
    /**
     * Normalizes filenames by replacing spaces and underscores with dashes.
     *
     * This is a workaround to handle filename formatting differences between tools:
     * - electron-builder formats filenames like "test file.txt" as "test-file.txt"
     * - GitLab may provide asset URLs using underscores, such as "test_file.txt"
     *
     * Because of this mismatch, we can't reliably extract the correct filename from
     * the asset path without normalization. This function ensures consistent matching
     * across different filename formats by converting all spaces and underscores to dashes.
     *
     * @param filename The filename to normalize
     * @returns The normalized filename with spaces and underscores replaced by dashes
     */
    normalizeFilename(a) {
      return a.replace(/ |_/g, "-");
    }
    constructor(a, c, d) {
      super({
        ...d,
        // GitLab might not support multiple range requests efficiently
        isUseMultipleRangeRequest: !1
      }), this.options = a, this.updater = c, this.cachedLatestVersion = null;
      const f = a.host || "gitlab.com";
      this.baseApiUrl = (0, r.newBaseUrl)(`https://${f}/api/v4`);
    }
    get channel() {
      const a = this.updater.channel || this.options.channel;
      return a == null ? this.getDefaultChannelName() : this.getCustomChannelName(a);
    }
    async getLatestVersion() {
      const a = new e.CancellationToken(), c = (0, r.newUrlFromBase)(`projects/${this.options.projectId}/releases/permalink/latest`, this.baseApiUrl);
      let d;
      try {
        const T = { "Content-Type": "application/json", ...this.setAuthHeaderForToken(this.options.token || null) }, A = await this.httpRequest(c, T, a);
        if (!A)
          throw (0, e.newError)("No latest release found", "ERR_UPDATER_NO_PUBLISHED_VERSIONS");
        d = JSON.parse(A);
      } catch (T) {
        throw (0, e.newError)(`Unable to find latest release on GitLab (${c}): ${T.stack || T.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
      }
      const l = d.tag_name;
      let f = null, u = "", p = null;
      const g = async (T) => {
        u = (0, r.getChannelFilename)(T);
        const A = d.assets.links.find((w) => w.name === u);
        if (!A)
          throw (0, e.newError)(`Cannot find ${u} in the latest release assets`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
        p = new t.URL(A.direct_asset_url);
        const D = this.options.token ? { "PRIVATE-TOKEN": this.options.token } : void 0;
        try {
          const w = await this.httpRequest(p, D, a);
          if (!w)
            throw (0, e.newError)(`Empty response from ${p}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
          return w;
        } catch (w) {
          throw w instanceof e.HttpError && w.statusCode === 404 ? (0, e.newError)(`Cannot find ${u} in the latest release artifacts (${p}): ${w.stack || w.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND") : w;
        }
      };
      try {
        f = await g(this.channel);
      } catch (T) {
        if (this.channel !== this.getDefaultChannelName())
          f = await g(this.getDefaultChannelName());
        else
          throw T;
      }
      if (!f)
        throw (0, e.newError)(`Unable to parse channel data from ${u}`, "ERR_UPDATER_INVALID_UPDATE_INFO");
      const y = (0, i.parseUpdateInfo)(f, u, p);
      y.releaseName == null && (y.releaseName = d.name), y.releaseNotes == null && (y.releaseNotes = d.description || null);
      const m = /* @__PURE__ */ new Map();
      for (const T of d.assets.links)
        m.set(this.normalizeFilename(T.name), T.direct_asset_url);
      const E = {
        tag: l,
        assets: m,
        ...y
      };
      return this.cachedLatestVersion = E, E;
    }
    /**
     * Utility function to convert GitlabReleaseAsset to Map<string, string>
     * Maps asset names to their download URLs
     */
    convertAssetsToMap(a) {
      const c = /* @__PURE__ */ new Map();
      for (const d of a.links)
        c.set(this.normalizeFilename(d.name), d.direct_asset_url);
      return c;
    }
    /**
     * Find blockmap file URL in assets map for a specific filename
     */
    findBlockMapInAssets(a, c) {
      const d = [`${c}.blockmap`, `${this.normalizeFilename(c)}.blockmap`];
      for (const l of d) {
        const f = a.get(l);
        if (f)
          return new t.URL(f);
      }
      return null;
    }
    async fetchReleaseInfoByVersion(a) {
      const c = new e.CancellationToken(), d = [`v${a}`, a];
      for (const l of d) {
        const f = (0, r.newUrlFromBase)(`projects/${this.options.projectId}/releases/${encodeURIComponent(l)}`, this.baseApiUrl);
        try {
          const u = { "Content-Type": "application/json", ...this.setAuthHeaderForToken(this.options.token || null) }, p = await this.httpRequest(f, u, c);
          if (p)
            return JSON.parse(p);
        } catch (u) {
          if (u instanceof e.HttpError && u.statusCode === 404)
            continue;
          throw (0, e.newError)(`Unable to find release ${l} on GitLab (${f}): ${u.stack || u.message}`, "ERR_UPDATER_RELEASE_NOT_FOUND");
        }
      }
      throw (0, e.newError)(`Unable to find release with version ${a} (tried: ${d.join(", ")}) on GitLab`, "ERR_UPDATER_RELEASE_NOT_FOUND");
    }
    setAuthHeaderForToken(a) {
      const c = {};
      return a != null && (a.startsWith("Bearer") ? c.authorization = a : c["PRIVATE-TOKEN"] = a), c;
    }
    /**
     * Get version info for blockmap files, using cache when possible
     */
    async getVersionInfoForBlockMap(a) {
      if (this.cachedLatestVersion && this.cachedLatestVersion.version === a)
        return this.cachedLatestVersion.assets;
      const c = await this.fetchReleaseInfoByVersion(a);
      return c && c.assets ? this.convertAssetsToMap(c.assets) : null;
    }
    /**
     * Find blockmap URLs from version assets
     */
    async findBlockMapUrlsFromAssets(a, c, d) {
      let l = null, f = null;
      const u = await this.getVersionInfoForBlockMap(c);
      u && (l = this.findBlockMapInAssets(u, d));
      const p = await this.getVersionInfoForBlockMap(a);
      if (p) {
        const g = d.replace(new RegExp(n(c), "g"), a);
        f = this.findBlockMapInAssets(p, g);
      }
      return [f, l];
    }
    async getBlockMapFiles(a, c, d, l = null) {
      if (this.options.uploadTarget === "project_upload") {
        const f = a.pathname.split("/").pop() || "", [u, p] = await this.findBlockMapUrlsFromAssets(c, d, f);
        if (!p)
          throw (0, e.newError)(`Cannot find blockmap file for ${d} in GitLab assets`, "ERR_UPDATER_BLOCKMAP_FILE_NOT_FOUND");
        if (!u)
          throw (0, e.newError)(`Cannot find blockmap file for ${c} in GitLab assets`, "ERR_UPDATER_BLOCKMAP_FILE_NOT_FOUND");
        return [u, p];
      } else
        return super.getBlockMapFiles(a, c, d, l);
    }
    resolveFiles(a) {
      return (0, i.getFileList)(a).map((c) => {
        const l = [
          c.url,
          // Original filename
          this.normalizeFilename(c.url)
          // Normalized filename (spaces/underscores → dashes)
        ].find((u) => a.assets.has(u)), f = l ? a.assets.get(l) : void 0;
        if (!f)
          throw (0, e.newError)(`Cannot find asset "${c.url}" in GitLab release assets. Available assets: ${Array.from(a.assets.keys()).join(", ")}`, "ERR_UPDATER_ASSET_NOT_FOUND");
        return {
          url: new t.URL(f),
          info: c
        };
      });
    }
    toString() {
      return `GitLab (projectId: ${this.options.projectId}, channel: ${this.channel})`;
    }
  };
  return zr.GitLabProvider = o, zr;
}
var Vr = {}, Uh;
function mb() {
  if (Uh) return Vr;
  Uh = 1, Object.defineProperty(Vr, "__esModule", { value: !0 }), Vr.KeygenProvider = void 0;
  const e = nt(), t = qn(), n = Tt();
  let r = class extends n.Provider {
    constructor(o, s, a) {
      super({
        ...a,
        isUseMultipleRangeRequest: !1
      }), this.configuration = o, this.updater = s, this.defaultHostname = "api.keygen.sh";
      const c = this.configuration.host || this.defaultHostname;
      this.baseUrl = (0, t.newBaseUrl)(`https://${c}/v1/accounts/${this.configuration.account}/artifacts?product=${this.configuration.product}`);
    }
    get channel() {
      return this.updater.channel || this.configuration.channel || "stable";
    }
    async getLatestVersion() {
      const o = new e.CancellationToken(), s = (0, t.getChannelFilename)(this.getCustomChannelName(this.channel)), a = (0, t.newUrlFromBase)(s, this.baseUrl, this.updater.isAddNoCacheQuery);
      try {
        const c = await this.httpRequest(a, {
          Accept: "application/vnd.api+json",
          "Keygen-Version": "1.1"
        }, o);
        return (0, n.parseUpdateInfo)(c, s, a);
      } catch (c) {
        throw (0, e.newError)(`Unable to find latest version on ${this.toString()}, please ensure release exists: ${c.stack || c.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
      }
    }
    resolveFiles(o) {
      return (0, n.resolveFiles)(o, this.baseUrl);
    }
    toString() {
      const { account: o, product: s, platform: a } = this.configuration;
      return `Keygen (account: ${o}, product: ${s}, platform: ${a}, channel: ${this.channel})`;
    }
  };
  return Vr.KeygenProvider = r, Vr;
}
var Kr = {}, Mh;
function gb() {
  if (Mh) return Kr;
  Mh = 1, Object.defineProperty(Kr, "__esModule", { value: !0 }), Kr.PrivateGitHubProvider = void 0;
  const e = nt(), t = bl(), n = z, r = nn, i = qn(), o = cg(), s = Tt();
  let a = class extends o.BaseGitHubProvider {
    constructor(d, l, f, u) {
      super(d, "api.github.com", u), this.updater = l, this.token = f;
    }
    createRequestOptions(d, l) {
      const f = super.createRequestOptions(d, l);
      return f.redirect = "manual", f;
    }
    async getLatestVersion() {
      const d = new e.CancellationToken(), l = (0, i.getChannelFilename)(this.getDefaultChannelName()), f = await this.getLatestVersionInfo(d), u = f.assets.find((y) => y.name === l);
      if (u == null)
        throw (0, e.newError)(`Cannot find ${l} in the release ${f.html_url || f.name}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND");
      const p = new r.URL(u.url);
      let g;
      try {
        g = (0, t.load)(await this.httpRequest(p, this.configureHeaders("application/octet-stream"), d));
      } catch (y) {
        throw y instanceof e.HttpError && y.statusCode === 404 ? (0, e.newError)(`Cannot find ${l} in the latest release artifacts (${p}): ${y.stack || y.message}`, "ERR_UPDATER_CHANNEL_FILE_NOT_FOUND") : y;
      }
      return g.assets = f.assets, g;
    }
    get fileExtraDownloadHeaders() {
      return this.configureHeaders("application/octet-stream");
    }
    configureHeaders(d) {
      return {
        accept: d,
        authorization: `token ${this.token}`
      };
    }
    async getLatestVersionInfo(d) {
      const l = this.updater.allowPrerelease;
      let f = this.basePath;
      l || (f = `${f}/latest`);
      const u = (0, i.newUrlFromBase)(f, this.baseUrl);
      try {
        const p = JSON.parse(await this.httpRequest(u, this.configureHeaders("application/vnd.github.v3+json"), d));
        return l ? p.find((g) => g.prerelease) || p[0] : p;
      } catch (p) {
        throw (0, e.newError)(`Unable to find latest version on GitHub (${u}), please ensure a production release exists: ${p.stack || p.message}`, "ERR_UPDATER_LATEST_VERSION_NOT_FOUND");
      }
    }
    get basePath() {
      return this.computeGithubBasePath(`/repos/${this.options.owner}/${this.options.repo}/releases`);
    }
    resolveFiles(d) {
      return (0, s.getFileList)(d).map((l) => {
        const f = n.posix.basename(l.url).replace(/ /g, "-"), u = d.assets.find((p) => p != null && p.name === f);
        if (u == null)
          throw (0, e.newError)(`Cannot find asset "${f}" in: ${JSON.stringify(d.assets, null, 2)}`, "ERR_UPDATER_ASSET_NOT_FOUND");
        return {
          url: new r.URL(u.url),
          info: l
        };
      });
    }
  };
  return Kr.PrivateGitHubProvider = a, Kr;
}
var Bh;
function yb() {
  if (Bh) return jr;
  Bh = 1, Object.defineProperty(jr, "__esModule", { value: !0 }), jr.isUrlProbablySupportMultiRangeRequests = a, jr.createClient = c;
  const e = nt(), t = hb(), n = ag(), r = cg(), i = pb(), o = mb(), s = gb();
  function a(d) {
    return !d.includes("s3.amazonaws.com");
  }
  function c(d, l, f) {
    if (typeof d == "string")
      throw (0, e.newError)("Please pass PublishConfiguration object", "ERR_UPDATER_INVALID_PROVIDER_CONFIGURATION");
    const u = d.provider;
    switch (u) {
      case "github": {
        const p = d, g = (p.private ? process.env.GH_TOKEN || process.env.GITHUB_TOKEN : null) || p.token;
        return g == null ? new r.GitHubProvider(p, l, f) : new s.PrivateGitHubProvider(p, l, g, f);
      }
      case "bitbucket":
        return new t.BitbucketProvider(d, l, f);
      case "gitlab":
        return new i.GitLabProvider(d, l, f);
      case "keygen":
        return new o.KeygenProvider(d, l, f);
      case "s3":
      case "spaces":
        return new n.GenericProvider({
          provider: "generic",
          url: (0, e.getS3LikeProviderBaseUrl)(d),
          channel: d.channel || null
        }, l, {
          ...f,
          // https://github.com/minio/minio/issues/5285#issuecomment-350428955
          isUseMultipleRangeRequest: !1
        });
      case "generic": {
        const p = d;
        return new n.GenericProvider(p, l, {
          ...f,
          isUseMultipleRangeRequest: p.useMultipleRangeRequest !== !1 && a(p.url)
        });
      }
      case "custom": {
        const p = d, g = p.updateProvider;
        if (!g)
          throw (0, e.newError)("Custom provider not specified", "ERR_UPDATER_INVALID_PROVIDER_CONFIGURATION");
        return new g(p, l, f);
      }
      default:
        throw (0, e.newError)(`Unsupported provider: ${u}`, "ERR_UPDATER_UNSUPPORTED_PROVIDER");
    }
  }
  return jr;
}
var Yr = {}, Xr = {}, Qn = {}, Zn = {}, $h;
function Il() {
  if ($h) return Zn;
  $h = 1, Object.defineProperty(Zn, "__esModule", { value: !0 }), Zn.OperationKind = void 0, Zn.computeOperations = t;
  var e;
  (function(s) {
    s[s.COPY = 0] = "COPY", s[s.DOWNLOAD = 1] = "DOWNLOAD";
  })(e || (Zn.OperationKind = e = {}));
  function t(s, a, c) {
    const d = o(s.files), l = o(a.files);
    let f = null;
    const u = a.files[0], p = [], g = u.name, y = d.get(g);
    if (y == null)
      throw new Error(`no file ${g} in old blockmap`);
    const m = l.get(g);
    let E = 0;
    const { checksumToOffset: T, checksumToOldSize: A } = i(d.get(g), y.offset, c);
    let D = u.offset;
    for (let w = 0; w < m.checksums.length; D += m.sizes[w], w++) {
      const b = m.sizes[w], _ = m.checksums[w];
      let v = T.get(_);
      v != null && A.get(_) !== b && (c.warn(`Checksum ("${_}") matches, but size differs (old: ${A.get(_)}, new: ${b})`), v = void 0), v === void 0 ? (E++, f != null && f.kind === e.DOWNLOAD && f.end === D ? f.end += b : (f = {
        kind: e.DOWNLOAD,
        start: D,
        end: D + b
        // oldBlocks: null,
      }, r(f, p, _, w))) : f != null && f.kind === e.COPY && f.end === v ? f.end += b : (f = {
        kind: e.COPY,
        start: v,
        end: v + b
        // oldBlocks: [checksum]
      }, r(f, p, _, w));
    }
    return E > 0 && c.info(`File${u.name === "file" ? "" : " " + u.name} has ${E} changed blocks`), p;
  }
  const n = process.env.DIFFERENTIAL_DOWNLOAD_PLAN_BUILDER_VALIDATE_RANGES === "true";
  function r(s, a, c, d) {
    if (n && a.length !== 0) {
      const l = a[a.length - 1];
      if (l.kind === s.kind && s.start < l.end && s.start > l.start) {
        const f = [l.start, l.end, s.start, s.end].reduce((u, p) => u < p ? u : p);
        throw new Error(`operation (block index: ${d}, checksum: ${c}, kind: ${e[s.kind]}) overlaps previous operation (checksum: ${c}):
abs: ${l.start} until ${l.end} and ${s.start} until ${s.end}
rel: ${l.start - f} until ${l.end - f} and ${s.start - f} until ${s.end - f}`);
      }
    }
    a.push(s);
  }
  function i(s, a, c) {
    const d = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
    let f = a;
    for (let u = 0; u < s.checksums.length; u++) {
      const p = s.checksums[u], g = s.sizes[u], y = l.get(p);
      if (y === void 0)
        d.set(p, f), l.set(p, g);
      else if (c.debug != null) {
        const m = y === g ? "(same size)" : `(size: ${y}, this size: ${g})`;
        c.debug(`${p} duplicated in blockmap ${m}, it doesn't lead to broken differential downloader, just corresponding block will be skipped)`);
      }
      f += g;
    }
    return { checksumToOffset: d, checksumToOldSize: l };
  }
  function o(s) {
    const a = /* @__PURE__ */ new Map();
    for (const c of s)
      a.set(c.name, c);
    return a;
  }
  return Zn;
}
var qh;
function lg() {
  if (qh) return Qn;
  qh = 1, Object.defineProperty(Qn, "__esModule", { value: !0 }), Qn.DataSplitter = void 0, Qn.copyData = s;
  const e = nt(), t = ge, n = Wt, r = Il(), i = Buffer.from(`\r
\r
`);
  var o;
  (function(c) {
    c[c.INIT = 0] = "INIT", c[c.HEADER = 1] = "HEADER", c[c.BODY = 2] = "BODY";
  })(o || (o = {}));
  function s(c, d, l, f, u) {
    const p = (0, t.createReadStream)("", {
      fd: l,
      autoClose: !1,
      start: c.start,
      // end is inclusive
      end: c.end - 1
    });
    p.on("error", f), p.once("end", u), p.pipe(d, {
      end: !1
    });
  }
  let a = class extends n.Writable {
    constructor(d, l, f, u, p, g, y, m) {
      super(), this.out = d, this.options = l, this.partIndexToTaskIndex = f, this.partIndexToLength = p, this.finishHandler = g, this.grandTotalBytes = y, this.onProgress = m, this.start = Date.now(), this.nextUpdate = this.start + 1e3, this.transferred = 0, this.delta = 0, this.partIndex = -1, this.headerListBuffer = null, this.readState = o.INIT, this.ignoreByteCount = 0, this.remainingPartDataCount = 0, this.actualPartLength = 0, this.boundaryLength = u.length + 4, this.ignoreByteCount = this.boundaryLength - 2;
    }
    get isFinished() {
      return this.partIndex === this.partIndexToLength.length;
    }
    // noinspection JSUnusedGlobalSymbols
    _write(d, l, f) {
      if (this.isFinished) {
        console.error(`Trailing ignored data: ${d.length} bytes`);
        return;
      }
      this.handleData(d).then(() => {
        if (this.onProgress) {
          const u = Date.now();
          (u >= this.nextUpdate || this.transferred === this.grandTotalBytes) && this.grandTotalBytes && (u - this.start) / 1e3 && (this.nextUpdate = u + 1e3, this.onProgress({
            total: this.grandTotalBytes,
            delta: this.delta,
            transferred: this.transferred,
            percent: this.transferred / this.grandTotalBytes * 100,
            bytesPerSecond: Math.round(this.transferred / ((u - this.start) / 1e3))
          }), this.delta = 0);
        }
        f();
      }).catch(f);
    }
    async handleData(d) {
      let l = 0;
      if (this.ignoreByteCount !== 0 && this.remainingPartDataCount !== 0)
        throw (0, e.newError)("Internal error", "ERR_DATA_SPLITTER_BYTE_COUNT_MISMATCH");
      if (this.ignoreByteCount > 0) {
        const f = Math.min(this.ignoreByteCount, d.length);
        this.ignoreByteCount -= f, l = f;
      } else if (this.remainingPartDataCount > 0) {
        const f = Math.min(this.remainingPartDataCount, d.length);
        this.remainingPartDataCount -= f, await this.processPartData(d, 0, f), l = f;
      }
      if (l !== d.length) {
        if (this.readState === o.HEADER) {
          const f = this.searchHeaderListEnd(d, l);
          if (f === -1)
            return;
          l = f, this.readState = o.BODY, this.headerListBuffer = null;
        }
        for (; ; ) {
          if (this.readState === o.BODY)
            this.readState = o.INIT;
          else {
            this.partIndex++;
            let g = this.partIndexToTaskIndex.get(this.partIndex);
            if (g == null)
              if (this.isFinished)
                g = this.options.end;
              else
                throw (0, e.newError)("taskIndex is null", "ERR_DATA_SPLITTER_TASK_INDEX_IS_NULL");
            const y = this.partIndex === 0 ? this.options.start : this.partIndexToTaskIndex.get(this.partIndex - 1) + 1;
            if (y < g)
              await this.copyExistingData(y, g);
            else if (y > g)
              throw (0, e.newError)("prevTaskIndex must be < taskIndex", "ERR_DATA_SPLITTER_TASK_INDEX_ASSERT_FAILED");
            if (this.isFinished) {
              this.onPartEnd(), this.finishHandler();
              return;
            }
            if (l = this.searchHeaderListEnd(d, l), l === -1) {
              this.readState = o.HEADER;
              return;
            }
          }
          const f = this.partIndexToLength[this.partIndex], u = l + f, p = Math.min(u, d.length);
          if (await this.processPartStarted(d, l, p), this.remainingPartDataCount = f - (p - l), this.remainingPartDataCount > 0)
            return;
          if (l = u + this.boundaryLength, l >= d.length) {
            this.ignoreByteCount = this.boundaryLength - (d.length - u);
            return;
          }
        }
      }
    }
    copyExistingData(d, l) {
      return new Promise((f, u) => {
        const p = () => {
          if (d === l) {
            f();
            return;
          }
          const g = this.options.tasks[d];
          if (g.kind !== r.OperationKind.COPY) {
            u(new Error("Task kind must be COPY"));
            return;
          }
          s(g, this.out, this.options.oldFileFd, u, () => {
            d++, p();
          });
        };
        p();
      });
    }
    searchHeaderListEnd(d, l) {
      const f = d.indexOf(i, l);
      if (f !== -1)
        return f + i.length;
      const u = l === 0 ? d : d.slice(l);
      return this.headerListBuffer == null ? this.headerListBuffer = u : this.headerListBuffer = Buffer.concat([this.headerListBuffer, u]), -1;
    }
    onPartEnd() {
      const d = this.partIndexToLength[this.partIndex - 1];
      if (this.actualPartLength !== d)
        throw (0, e.newError)(`Expected length: ${d} differs from actual: ${this.actualPartLength}`, "ERR_DATA_SPLITTER_LENGTH_MISMATCH");
      this.actualPartLength = 0;
    }
    processPartStarted(d, l, f) {
      return this.partIndex !== 0 && this.onPartEnd(), this.processPartData(d, l, f);
    }
    processPartData(d, l, f) {
      this.actualPartLength += f - l, this.transferred += f - l, this.delta += f - l;
      const u = this.out;
      return u.write(l === 0 && d.length === f ? d : d.slice(l, f)) ? Promise.resolve() : new Promise((p, g) => {
        u.on("error", g), u.once("drain", () => {
          u.removeListener("error", g), p();
        });
      });
    }
  };
  return Qn.DataSplitter = a, Qn;
}
var Jr = {}, Wh;
function vb() {
  if (Wh) return Jr;
  Wh = 1, Object.defineProperty(Jr, "__esModule", { value: !0 }), Jr.executeTasksUsingMultipleRangeRequests = r, Jr.checkIsRangesSupported = o;
  const e = nt(), t = lg(), n = Il();
  function r(s, a, c, d, l) {
    const f = (u) => {
      if (u >= a.length) {
        s.fileMetadataBuffer != null && c.write(s.fileMetadataBuffer), c.end();
        return;
      }
      const p = u + 1e3;
      i(s, {
        tasks: a,
        start: u,
        end: Math.min(a.length, p),
        oldFileFd: d
      }, c, () => f(p), l);
    };
    return f;
  }
  function i(s, a, c, d, l) {
    let f = "bytes=", u = 0, p = 0;
    const g = /* @__PURE__ */ new Map(), y = [];
    for (let T = a.start; T < a.end; T++) {
      const A = a.tasks[T];
      A.kind === n.OperationKind.DOWNLOAD && (f += `${A.start}-${A.end - 1}, `, g.set(u, T), u++, y.push(A.end - A.start), p += A.end - A.start);
    }
    if (u <= 1) {
      const T = (A) => {
        if (A >= a.end) {
          d();
          return;
        }
        const D = a.tasks[A++];
        if (D.kind === n.OperationKind.COPY)
          (0, t.copyData)(D, c, a.oldFileFd, l, () => T(A));
        else {
          const w = s.createRequestOptions();
          w.headers.Range = `bytes=${D.start}-${D.end - 1}`;
          const b = s.httpExecutor.createRequest(w, (_) => {
            _.on("error", l), o(_, l) && (_.pipe(c, {
              end: !1
            }), _.once("end", () => T(A)));
          });
          s.httpExecutor.addErrorAndTimeoutHandlers(b, l), b.end();
        }
      };
      T(a.start);
      return;
    }
    const m = s.createRequestOptions();
    m.headers.Range = f.substring(0, f.length - 2);
    const E = s.httpExecutor.createRequest(m, (T) => {
      if (!o(T, l))
        return;
      const A = (0, e.safeGetHeader)(T, "content-type"), D = /^multipart\/.+?\s*;\s*boundary=(?:"([^"]+)"|([^\s";]+))\s*$/i.exec(A);
      if (D == null) {
        l(new Error(`Content-Type "multipart/byteranges" is expected, but got "${A}"`));
        return;
      }
      const w = new t.DataSplitter(c, a, g, D[1] || D[2], y, d, p, s.options.onProgress);
      w.on("error", l), T.pipe(w), T.on("end", () => {
        setTimeout(() => {
          E.abort(), l(new Error("Response ends without calling any handlers"));
        }, 1e4);
      });
    });
    s.httpExecutor.addErrorAndTimeoutHandlers(E, l), E.end();
  }
  function o(s, a) {
    if (s.statusCode >= 400)
      return a((0, e.createHttpError)(s)), !1;
    if (s.statusCode !== 206) {
      const c = (0, e.safeGetHeader)(s, "accept-ranges");
      if (c == null || c === "none")
        return a(new Error(`Server doesn't support Accept-Ranges (response code ${s.statusCode})`)), !1;
    }
    return !0;
  }
  return Jr;
}
var Qr = {}, Hh;
function wb() {
  if (Hh) return Qr;
  Hh = 1, Object.defineProperty(Qr, "__esModule", { value: !0 }), Qr.ProgressDifferentialDownloadCallbackTransform = void 0;
  const e = Wt;
  var t;
  (function(r) {
    r[r.COPY = 0] = "COPY", r[r.DOWNLOAD = 1] = "DOWNLOAD";
  })(t || (t = {}));
  let n = class extends e.Transform {
    constructor(i, o, s) {
      super(), this.progressDifferentialDownloadInfo = i, this.cancellationToken = o, this.onProgress = s, this.start = Date.now(), this.transferred = 0, this.delta = 0, this.expectedBytes = 0, this.index = 0, this.operationType = t.COPY, this.nextUpdate = this.start + 1e3;
    }
    _transform(i, o, s) {
      if (this.cancellationToken.cancelled) {
        s(new Error("cancelled"), null);
        return;
      }
      if (this.operationType == t.COPY) {
        s(null, i);
        return;
      }
      this.transferred += i.length, this.delta += i.length;
      const a = Date.now();
      a >= this.nextUpdate && this.transferred !== this.expectedBytes && this.transferred !== this.progressDifferentialDownloadInfo.grandTotal && (this.nextUpdate = a + 1e3, this.onProgress({
        total: this.progressDifferentialDownloadInfo.grandTotal,
        delta: this.delta,
        transferred: this.transferred,
        percent: this.transferred / this.progressDifferentialDownloadInfo.grandTotal * 100,
        bytesPerSecond: Math.round(this.transferred / ((a - this.start) / 1e3))
      }), this.delta = 0), s(null, i);
    }
    beginFileCopy() {
      this.operationType = t.COPY;
    }
    beginRangeDownload() {
      this.operationType = t.DOWNLOAD, this.expectedBytes += this.progressDifferentialDownloadInfo.expectedByteCounts[this.index++];
    }
    endRangeDownload() {
      this.transferred !== this.progressDifferentialDownloadInfo.grandTotal && this.onProgress({
        total: this.progressDifferentialDownloadInfo.grandTotal,
        delta: this.delta,
        transferred: this.transferred,
        percent: this.transferred / this.progressDifferentialDownloadInfo.grandTotal * 100,
        bytesPerSecond: Math.round(this.transferred / ((Date.now() - this.start) / 1e3))
      });
    }
    // Called when we are 100% done with the connection/download
    _flush(i) {
      if (this.cancellationToken.cancelled) {
        i(new Error("cancelled"));
        return;
      }
      this.onProgress({
        total: this.progressDifferentialDownloadInfo.grandTotal,
        delta: this.delta,
        transferred: this.transferred,
        percent: 100,
        bytesPerSecond: Math.round(this.transferred / ((Date.now() - this.start) / 1e3))
      }), this.delta = 0, this.transferred = 0, i(null);
    }
  };
  return Qr.ProgressDifferentialDownloadCallbackTransform = n, Qr;
}
var jh;
function ug() {
  if (jh) return Xr;
  jh = 1, Object.defineProperty(Xr, "__esModule", { value: !0 }), Xr.DifferentialDownloader = void 0;
  const e = nt(), t = /* @__PURE__ */ En(), n = ge, r = lg(), i = nn, o = Il(), s = vb(), a = wb();
  let c = class {
    // noinspection TypeScriptAbstractClassConstructorCanBeMadeProtected
    constructor(u, p, g) {
      this.blockAwareFileInfo = u, this.httpExecutor = p, this.options = g, this.fileMetadataBuffer = null, this.logger = g.logger;
    }
    createRequestOptions() {
      const u = {
        headers: {
          ...this.options.requestHeaders,
          accept: "*/*"
        }
      };
      return (0, e.configureRequestUrl)(this.options.newUrl, u), (0, e.configureRequestOptions)(u), u;
    }
    doDownload(u, p) {
      if (u.version !== p.version)
        throw new Error(`version is different (${u.version} - ${p.version}), full download is required`);
      const g = this.logger, y = (0, o.computeOperations)(u, p, g);
      g.debug != null && g.debug(JSON.stringify(y, null, 2));
      let m = 0, E = 0;
      for (const A of y) {
        const D = A.end - A.start;
        A.kind === o.OperationKind.DOWNLOAD ? m += D : E += D;
      }
      const T = this.blockAwareFileInfo.size;
      if (m + E + (this.fileMetadataBuffer == null ? 0 : this.fileMetadataBuffer.length) !== T)
        throw new Error(`Internal error, size mismatch: downloadSize: ${m}, copySize: ${E}, newSize: ${T}`);
      return g.info(`Full: ${d(T)}, To download: ${d(m)} (${Math.round(m / (T / 100))}%)`), this.downloadFile(y);
    }
    downloadFile(u) {
      const p = [], g = () => Promise.all(p.map((y) => (0, t.close)(y.descriptor).catch((m) => {
        this.logger.error(`cannot close file "${y.path}": ${m}`);
      })));
      return this.doDownloadFile(u, p).then(g).catch((y) => g().catch((m) => {
        try {
          this.logger.error(`cannot close files: ${m}`);
        } catch (E) {
          try {
            console.error(E);
          } catch {
          }
        }
        throw y;
      }).then(() => {
        throw y;
      }));
    }
    async doDownloadFile(u, p) {
      const g = await (0, t.open)(this.options.oldFile, "r");
      p.push({ descriptor: g, path: this.options.oldFile });
      const y = await (0, t.open)(this.options.newFile, "w");
      p.push({ descriptor: y, path: this.options.newFile });
      const m = (0, n.createWriteStream)(this.options.newFile, { fd: y });
      await new Promise((E, T) => {
        const A = [];
        let D;
        if (!this.options.isUseMultipleRangeRequest && this.options.onProgress) {
          const F = [];
          let M = 0;
          for (const k of u)
            k.kind === o.OperationKind.DOWNLOAD && (F.push(k.end - k.start), M += k.end - k.start);
          const N = {
            expectedByteCounts: F,
            grandTotal: M
          };
          D = new a.ProgressDifferentialDownloadCallbackTransform(N, this.options.cancellationToken, this.options.onProgress), A.push(D);
        }
        const w = new e.DigestTransform(this.blockAwareFileInfo.sha512);
        w.isValidateOnEnd = !1, A.push(w), m.on("finish", () => {
          m.close(() => {
            p.splice(1, 1);
            try {
              w.validate();
            } catch (F) {
              T(F);
              return;
            }
            E(void 0);
          });
        }), A.push(m);
        let b = null;
        for (const F of A)
          F.on("error", T), b == null ? b = F : b = b.pipe(F);
        const _ = A[0];
        let v;
        if (this.options.isUseMultipleRangeRequest) {
          v = (0, s.executeTasksUsingMultipleRangeRequests)(this, u, _, g, T), v(0);
          return;
        }
        let P = 0, C = null;
        this.logger.info(`Differential download: ${this.options.newUrl}`);
        const U = this.createRequestOptions();
        U.redirect = "manual", v = (F) => {
          var M, N;
          if (F >= u.length) {
            this.fileMetadataBuffer != null && _.write(this.fileMetadataBuffer), _.end();
            return;
          }
          const k = u[F++];
          if (k.kind === o.OperationKind.COPY) {
            D && D.beginFileCopy(), (0, r.copyData)(k, _, g, T, () => v(F));
            return;
          }
          const B = `bytes=${k.start}-${k.end - 1}`;
          U.headers.range = B, (N = (M = this.logger) === null || M === void 0 ? void 0 : M.debug) === null || N === void 0 || N.call(M, `download range: ${B}`), D && D.beginRangeDownload();
          const O = this.httpExecutor.createRequest(U, (G) => {
            G.on("error", T), G.on("aborted", () => {
              T(new Error("response has been aborted by the server"));
            }), G.statusCode >= 400 && T((0, e.createHttpError)(G)), G.pipe(_, {
              end: !1
            }), G.once("end", () => {
              D && D.endRangeDownload(), ++P === 100 ? (P = 0, setTimeout(() => v(F), 1e3)) : v(F);
            });
          });
          O.on("redirect", (G, Y, se) => {
            this.logger.info(`Redirect to ${l(se)}`), C = se, (0, e.configureRequestUrl)(new i.URL(C), U), O.followRedirect();
          }), this.httpExecutor.addErrorAndTimeoutHandlers(O, T), O.end();
        }, v(0);
      });
    }
    async readRemoteBytes(u, p) {
      const g = Buffer.allocUnsafe(p + 1 - u), y = this.createRequestOptions();
      y.headers.range = `bytes=${u}-${p}`;
      let m = 0;
      if (await this.request(y, (E) => {
        E.copy(g, m), m += E.length;
      }), m !== g.length)
        throw new Error(`Received data length ${m} is not equal to expected ${g.length}`);
      return g;
    }
    request(u, p) {
      return new Promise((g, y) => {
        const m = this.httpExecutor.createRequest(u, (E) => {
          (0, s.checkIsRangesSupported)(E, y) && (E.on("error", y), E.on("aborted", () => {
            y(new Error("response has been aborted by the server"));
          }), E.on("data", p), E.on("end", () => g()));
        });
        this.httpExecutor.addErrorAndTimeoutHandlers(m, y), m.end();
      });
    }
  };
  Xr.DifferentialDownloader = c;
  function d(f, u = " KB") {
    return new Intl.NumberFormat("en").format((f / 1024).toFixed(2)) + u;
  }
  function l(f) {
    const u = f.indexOf("?");
    return u < 0 ? f : f.substring(0, u);
  }
  return Xr;
}
var Gh;
function Eb() {
  if (Gh) return Yr;
  Gh = 1, Object.defineProperty(Yr, "__esModule", { value: !0 }), Yr.GenericDifferentialDownloader = void 0;
  const e = ug();
  let t = class extends e.DifferentialDownloader {
    download(r, i) {
      return this.doDownload(r, i);
    }
  };
  return Yr.GenericDifferentialDownloader = t, Yr;
}
var xc = {}, zh;
function Wn() {
  return zh || (zh = 1, (function(e) {
    Object.defineProperty(e, "__esModule", { value: !0 }), e.UpdaterSignal = e.UPDATE_DOWNLOADED = e.DOWNLOAD_PROGRESS = e.CancellationToken = void 0, e.addHandler = r;
    const t = nt();
    Object.defineProperty(e, "CancellationToken", { enumerable: !0, get: function() {
      return t.CancellationToken;
    } }), e.DOWNLOAD_PROGRESS = "download-progress", e.UPDATE_DOWNLOADED = "update-downloaded";
    class n {
      constructor(o) {
        this.emitter = o;
      }
      /**
       * Emitted when an authenticating proxy is [asking for user credentials](https://github.com/electron/electron/blob/master/docs/api/client-request.md#event-login).
       */
      login(o) {
        r(this.emitter, "login", o);
      }
      progress(o) {
        r(this.emitter, e.DOWNLOAD_PROGRESS, o);
      }
      updateDownloaded(o) {
        r(this.emitter, e.UPDATE_DOWNLOADED, o);
      }
      updateCancelled(o) {
        r(this.emitter, "update-cancelled", o);
      }
    }
    e.UpdaterSignal = n;
    function r(i, o, s) {
      i.on(o, s);
    }
  })(xc)), xc;
}
var Vh;
function Dl() {
  if (Vh) return Dn;
  Vh = 1, Object.defineProperty(Dn, "__esModule", { value: !0 }), Dn.NoOpLogger = Dn.AppUpdater = void 0;
  const e = nt(), t = St, n = Ei, r = ks, i = /* @__PURE__ */ En(), o = bl(), s = U0(), a = z, c = sg(), d = lb(), l = db(), f = fb(), u = ag(), p = yb(), g = Fs, y = Eb(), m = Wn();
  let E = class dg extends r.EventEmitter {
    /**
     * Get the update channel. Doesn't return `channel` from the update configuration, only if was previously set.
     */
    get channel() {
      return this._channel;
    }
    /**
     * Set the update channel. Overrides `channel` in the update configuration.
     *
     * `allowDowngrade` will be automatically set to `true`. If this behavior is not suitable for you, simple set `allowDowngrade` explicitly after.
     */
    set channel(w) {
      if (this._channel != null) {
        if (typeof w != "string")
          throw (0, e.newError)(`Channel must be a string, but got: ${w}`, "ERR_UPDATER_INVALID_CHANNEL");
        if (w.length === 0)
          throw (0, e.newError)("Channel must be not an empty string", "ERR_UPDATER_INVALID_CHANNEL");
      }
      this._channel = w, this.allowDowngrade = !0;
    }
    /**
     *  Shortcut for explicitly adding auth tokens to request headers
     */
    addAuthHeader(w) {
      this.requestHeaders = Object.assign({}, this.requestHeaders, {
        authorization: w
      });
    }
    // noinspection JSMethodCanBeStatic,JSUnusedGlobalSymbols
    get netSession() {
      return (0, f.getNetSession)();
    }
    /**
     * The logger. You can pass [electron-log](https://github.com/megahertz/electron-log), [winston](https://github.com/winstonjs/winston) or another logger with the following interface: `{ info(), warn(), error() }`.
     * Set it to `null` if you would like to disable a logging feature.
     */
    get logger() {
      return this._logger;
    }
    set logger(w) {
      this._logger = w ?? new A();
    }
    // noinspection JSUnusedGlobalSymbols
    /**
     * test only
     * @private
     */
    set updateConfigPath(w) {
      this.clientPromise = null, this._appUpdateConfigPath = w, this.configOnDisk = new s.Lazy(() => this.loadUpdateConfig());
    }
    /**
     * Allows developer to override default logic for determining if an update is supported.
     * The default logic compares the `UpdateInfo` minimum system version against the `os.release()` with `semver` package
     */
    get isUpdateSupported() {
      return this._isUpdateSupported;
    }
    set isUpdateSupported(w) {
      w && (this._isUpdateSupported = w);
    }
    /**
     * Allows developer to override default logic for determining if the user is below the rollout threshold.
     * The default logic compares the staging percentage with numerical representation of user ID.
     * An override can define custom logic, or bypass it if needed.
     */
    get isUserWithinRollout() {
      return this._isUserWithinRollout;
    }
    set isUserWithinRollout(w) {
      w && (this._isUserWithinRollout = w);
    }
    constructor(w, b) {
      super(), this.autoDownload = !0, this.autoInstallOnAppQuit = !0, this.autoRunAppAfterInstall = !0, this.allowPrerelease = !1, this.fullChangelog = !1, this.allowDowngrade = !1, this.disableWebInstaller = !1, this.disableDifferentialDownload = !1, this.forceDevUpdateConfig = !1, this.previousBlockmapBaseUrlOverride = null, this._channel = null, this.downloadedUpdateHelper = null, this.requestHeaders = null, this._logger = console, this.signals = new m.UpdaterSignal(this), this._appUpdateConfigPath = null, this._isUpdateSupported = (P) => this.checkIfUpdateSupported(P), this._isUserWithinRollout = (P) => this.isStagingMatch(P), this.clientPromise = null, this.stagingUserIdPromise = new s.Lazy(() => this.getOrCreateStagingUserId()), this.configOnDisk = new s.Lazy(() => this.loadUpdateConfig()), this.checkForUpdatesPromise = null, this.downloadPromise = null, this.updateInfoAndProvider = null, this._testOnlyOptions = null, this.on("error", (P) => {
        this._logger.error(`Error: ${P.stack || P.message}`);
      }), b == null ? (this.app = new l.ElectronAppAdapter(), this.httpExecutor = new f.ElectronHttpExecutor((P, C) => this.emit("login", P, C))) : (this.app = b, this.httpExecutor = null);
      const _ = this.app.version, v = (0, c.parse)(_);
      if (v == null)
        throw (0, e.newError)(`App version is not a valid semver version: "${_}"`, "ERR_UPDATER_INVALID_VERSION");
      this.currentVersion = v, this.allowPrerelease = T(v), w != null && (this.setFeedURL(w), typeof w != "string" && w.requestHeaders && (this.requestHeaders = w.requestHeaders));
    }
    //noinspection JSMethodCanBeStatic,JSUnusedGlobalSymbols
    getFeedURL() {
      return "Deprecated. Do not use it.";
    }
    /**
     * Configure update provider. If value is `string`, [GenericServerOptions](./publish.md#genericserveroptions) will be set with value as `url`.
     * @param options If you want to override configuration in the `app-update.yml`.
     */
    setFeedURL(w) {
      const b = this.createProviderRuntimeOptions();
      let _;
      typeof w == "string" ? _ = new u.GenericProvider({ provider: "generic", url: w }, this, {
        ...b,
        isUseMultipleRangeRequest: (0, p.isUrlProbablySupportMultiRangeRequests)(w)
      }) : _ = (0, p.createClient)(w, this, b), this.clientPromise = Promise.resolve(_);
    }
    /**
     * Asks the server whether there is an update.
     * @returns null if the updater is disabled, otherwise info about the latest version
     */
    checkForUpdates() {
      if (!this.isUpdaterActive())
        return Promise.resolve(null);
      let w = this.checkForUpdatesPromise;
      if (w != null)
        return this._logger.info("Checking for update (already in progress)"), w;
      const b = () => this.checkForUpdatesPromise = null;
      return this._logger.info("Checking for update"), w = this.doCheckForUpdates().then((_) => (b(), _)).catch((_) => {
        throw b(), this.emit("error", _, `Cannot check for updates: ${(_.stack || _).toString()}`), _;
      }), this.checkForUpdatesPromise = w, w;
    }
    isUpdaterActive() {
      return this.app.isPackaged || this.forceDevUpdateConfig ? !0 : (this._logger.info("Skip checkForUpdates because application is not packed and dev update config is not forced"), !1);
    }
    // noinspection JSUnusedGlobalSymbols
    checkForUpdatesAndNotify(w) {
      return this.checkForUpdates().then((b) => b != null && b.downloadPromise ? (b.downloadPromise.then(() => {
        const _ = dg.formatDownloadNotification(b.updateInfo.version, this.app.name, w);
        new Mn.Notification(_).show();
      }), b) : (this._logger.debug != null && this._logger.debug("checkForUpdatesAndNotify called, downloadPromise is null"), b));
    }
    static formatDownloadNotification(w, b, _) {
      return _ == null && (_ = {
        title: "A new update is ready to install",
        body: "{appName} version {version} has been downloaded and will be automatically installed on exit"
      }), _ = {
        title: _.title.replace("{appName}", b).replace("{version}", w),
        body: _.body.replace("{appName}", b).replace("{version}", w)
      }, _;
    }
    async isStagingMatch(w) {
      const b = w.stagingPercentage;
      let _ = b;
      if (_ == null)
        return !0;
      if (_ = parseInt(_, 10), isNaN(_))
        return this._logger.warn(`Staging percentage is NaN: ${b}`), !0;
      _ = _ / 100;
      const v = await this.stagingUserIdPromise.value, C = e.UUID.parse(v).readUInt32BE(12) / 4294967295;
      return this._logger.info(`Staging percentage: ${_}, percentage: ${C}, user id: ${v}`), C < _;
    }
    computeFinalHeaders(w) {
      return this.requestHeaders != null && Object.assign(w, this.requestHeaders), w;
    }
    async isUpdateAvailable(w) {
      const b = (0, c.parse)(w.version);
      if (b == null)
        throw (0, e.newError)(`This file could not be downloaded, or the latest version (from update server) does not have a valid semver version: "${w.version}"`, "ERR_UPDATER_INVALID_VERSION");
      const _ = this.currentVersion;
      if ((0, c.eq)(b, _) || !await Promise.resolve(this.isUpdateSupported(w)) || !await Promise.resolve(this.isUserWithinRollout(w)))
        return !1;
      const P = (0, c.gt)(b, _), C = (0, c.lt)(b, _);
      return P ? !0 : this.allowDowngrade && C;
    }
    checkIfUpdateSupported(w) {
      const b = w == null ? void 0 : w.minimumSystemVersion, _ = (0, n.release)();
      if (b)
        try {
          if ((0, c.lt)(_, b))
            return this._logger.info(`Current OS version ${_} is less than the minimum OS version required ${b} for version ${_}`), !1;
        } catch (v) {
          this._logger.warn(`Failed to compare current OS version(${_}) with minimum OS version(${b}): ${(v.message || v).toString()}`);
        }
      return !0;
    }
    async getUpdateInfoAndProvider() {
      await this.app.whenReady(), this.clientPromise == null && (this.clientPromise = this.configOnDisk.value.then((_) => (0, p.createClient)(_, this, this.createProviderRuntimeOptions())));
      const w = await this.clientPromise, b = await this.stagingUserIdPromise.value;
      return w.setRequestHeaders(this.computeFinalHeaders({ "x-user-staging-id": b })), {
        info: await w.getLatestVersion(),
        provider: w
      };
    }
    createProviderRuntimeOptions() {
      return {
        isUseMultipleRangeRequest: !0,
        platform: this._testOnlyOptions == null ? process.platform : this._testOnlyOptions.platform,
        executor: this.httpExecutor
      };
    }
    async doCheckForUpdates() {
      this.emit("checking-for-update");
      const w = await this.getUpdateInfoAndProvider(), b = w.info;
      if (!await this.isUpdateAvailable(b))
        return this._logger.info(`Update for version ${this.currentVersion.format()} is not available (latest version: ${b.version}, downgrade is ${this.allowDowngrade ? "allowed" : "disallowed"}).`), this.emit("update-not-available", b), {
          isUpdateAvailable: !1,
          versionInfo: b,
          updateInfo: b
        };
      this.updateInfoAndProvider = w, this.onUpdateAvailable(b);
      const _ = new e.CancellationToken();
      return {
        isUpdateAvailable: !0,
        versionInfo: b,
        updateInfo: b,
        cancellationToken: _,
        downloadPromise: this.autoDownload ? this.downloadUpdate(_) : null
      };
    }
    onUpdateAvailable(w) {
      this._logger.info(`Found version ${w.version} (url: ${(0, e.asArray)(w.files).map((b) => b.url).join(", ")})`), this.emit("update-available", w);
    }
    /**
     * Start downloading update manually. You can use this method if `autoDownload` option is set to `false`.
     * @returns {Promise<Array<string>>} Paths to downloaded files.
     */
    downloadUpdate(w = new e.CancellationToken()) {
      const b = this.updateInfoAndProvider;
      if (b == null) {
        const v = new Error("Please check update first");
        return this.dispatchError(v), Promise.reject(v);
      }
      if (this.downloadPromise != null)
        return this._logger.info("Downloading update (already in progress)"), this.downloadPromise;
      this._logger.info(`Downloading update from ${(0, e.asArray)(b.info.files).map((v) => v.url).join(", ")}`);
      const _ = (v) => {
        if (!(v instanceof e.CancellationError))
          try {
            this.dispatchError(v);
          } catch (P) {
            this._logger.warn(`Cannot dispatch error event: ${P.stack || P}`);
          }
        return v;
      };
      return this.downloadPromise = this.doDownloadUpdate({
        updateInfoAndProvider: b,
        requestHeaders: this.computeRequestHeaders(b.provider),
        cancellationToken: w,
        disableWebInstaller: this.disableWebInstaller,
        disableDifferentialDownload: this.disableDifferentialDownload
      }).catch((v) => {
        throw _(v);
      }).finally(() => {
        this.downloadPromise = null;
      }), this.downloadPromise;
    }
    dispatchError(w) {
      this.emit("error", w, (w.stack || w).toString());
    }
    dispatchUpdateDownloaded(w) {
      this.emit(m.UPDATE_DOWNLOADED, w);
    }
    async loadUpdateConfig() {
      return this._appUpdateConfigPath == null && (this._appUpdateConfigPath = this.app.appUpdateConfigPath), (0, o.load)(await (0, i.readFile)(this._appUpdateConfigPath, "utf-8"));
    }
    computeRequestHeaders(w) {
      const b = w.fileExtraDownloadHeaders;
      if (b != null) {
        const _ = this.requestHeaders;
        return _ == null ? b : {
          ...b,
          ..._
        };
      }
      return this.computeFinalHeaders({ accept: "*/*" });
    }
    async getOrCreateStagingUserId() {
      const w = a.join(this.app.userDataPath, ".updaterId");
      try {
        const _ = await (0, i.readFile)(w, "utf-8");
        if (e.UUID.check(_))
          return _;
        this._logger.warn(`Staging user id file exists, but content was invalid: ${_}`);
      } catch (_) {
        _.code !== "ENOENT" && this._logger.warn(`Couldn't read staging user ID, creating a blank one: ${_}`);
      }
      const b = e.UUID.v5((0, t.randomBytes)(4096), e.UUID.OID);
      this._logger.info(`Generated new staging user ID: ${b}`);
      try {
        await (0, i.outputFile)(w, b);
      } catch (_) {
        this._logger.warn(`Couldn't write out staging user ID: ${_}`);
      }
      return b;
    }
    /** @internal */
    get isAddNoCacheQuery() {
      const w = this.requestHeaders;
      if (w == null)
        return !0;
      for (const b of Object.keys(w)) {
        const _ = b.toLowerCase();
        if (_ === "authorization" || _ === "private-token")
          return !1;
      }
      return !0;
    }
    async getOrCreateDownloadHelper() {
      let w = this.downloadedUpdateHelper;
      if (w == null) {
        const b = (await this.configOnDisk.value).updaterCacheDirName, _ = this._logger;
        b == null && _.error("updaterCacheDirName is not specified in app-update.yml Was app build using at least electron-builder 20.34.0?");
        const v = a.join(this.app.baseCachePath, b || this.app.name);
        _.debug != null && _.debug(`updater cache dir: ${v}`), w = new d.DownloadedUpdateHelper(v), this.downloadedUpdateHelper = w;
      }
      return w;
    }
    async executeDownload(w) {
      const b = w.fileInfo, _ = {
        headers: w.downloadUpdateOptions.requestHeaders,
        cancellationToken: w.downloadUpdateOptions.cancellationToken,
        sha2: b.info.sha2,
        sha512: b.info.sha512
      };
      this.listenerCount(m.DOWNLOAD_PROGRESS) > 0 && (_.onProgress = (re) => this.emit(m.DOWNLOAD_PROGRESS, re));
      const v = w.downloadUpdateOptions.updateInfoAndProvider.info, P = v.version, C = b.packageInfo;
      function U() {
        const re = decodeURIComponent(w.fileInfo.url.pathname);
        return re.toLowerCase().endsWith(`.${w.fileExtension.toLowerCase()}`) ? a.basename(re) : w.fileInfo.info.url;
      }
      const F = await this.getOrCreateDownloadHelper(), M = F.cacheDirForPendingUpdate;
      await (0, i.mkdir)(M, { recursive: !0 });
      const N = U();
      let k = a.join(M, N);
      const B = C == null ? null : a.join(M, `package-${P}${a.extname(C.path) || ".7z"}`), O = async (re) => {
        await F.setDownloadedFile(k, B, v, b, N, re), await w.done({
          ...v,
          downloadedFile: k
        });
        const Ie = a.join(M, "current.blockmap");
        return await (0, i.pathExists)(Ie) && await (0, i.copyFile)(Ie, a.join(F.cacheDir, "current.blockmap")), B == null ? [k] : [k, B];
      }, G = this._logger, Y = await F.validateDownloadedPath(k, v, b, G);
      if (Y != null)
        return k = Y, await O(!1);
      const se = async () => (await F.clear().catch(() => {
      }), await (0, i.unlink)(k).catch(() => {
      })), Ee = await (0, d.createTempUpdateFile)(`temp-${N}`, M, G);
      try {
        await w.task(Ee, _, B, se), await (0, e.retry)(() => (0, i.rename)(Ee, k), {
          retries: 60,
          interval: 500,
          shouldRetry: (re) => re instanceof Error && /^EBUSY:/.test(re.message) ? !0 : (G.warn(`Cannot rename temp file to final file: ${re.message || re.stack}`), !1)
        });
      } catch (re) {
        throw await se(), re instanceof e.CancellationError && (G.info("cancelled"), this.emit("update-cancelled", v)), re;
      }
      return G.info(`New version ${P} has been downloaded to ${k}`), await O(!0);
    }
    async differentialDownloadInstaller(w, b, _, v, P) {
      try {
        if (this._testOnlyOptions != null && !this._testOnlyOptions.isUseDifferentialDownload)
          return !0;
        const C = b.updateInfoAndProvider.provider, U = await C.getBlockMapFiles(w.url, this.app.version, b.updateInfoAndProvider.info.version, this.previousBlockmapBaseUrlOverride);
        this._logger.info(`Download block maps (old: "${U[0]}", new: ${U[1]})`);
        const F = async (G) => {
          const Y = await this.httpExecutor.downloadToBuffer(G, {
            headers: b.requestHeaders,
            cancellationToken: b.cancellationToken
          });
          if (Y == null || Y.length === 0)
            throw new Error(`Blockmap "${G.href}" is empty`);
          try {
            return JSON.parse((0, g.gunzipSync)(Y).toString());
          } catch (se) {
            throw new Error(`Cannot parse blockmap "${G.href}", error: ${se}`);
          }
        }, M = {
          newUrl: w.url,
          oldFile: a.join(this.downloadedUpdateHelper.cacheDir, P),
          logger: this._logger,
          newFile: _,
          isUseMultipleRangeRequest: C.isUseMultipleRangeRequest,
          requestHeaders: b.requestHeaders,
          cancellationToken: b.cancellationToken
        };
        this.listenerCount(m.DOWNLOAD_PROGRESS) > 0 && (M.onProgress = (G) => this.emit(m.DOWNLOAD_PROGRESS, G));
        const N = async (G, Y) => {
          const se = a.join(Y, "current.blockmap");
          await (0, i.outputFile)(se, (0, g.gzipSync)(JSON.stringify(G)));
        }, k = async (G) => {
          const Y = a.join(G, "current.blockmap");
          try {
            if (await (0, i.pathExists)(Y))
              return JSON.parse((0, g.gunzipSync)(await (0, i.readFile)(Y)).toString());
          } catch (se) {
            this._logger.warn(`Cannot parse blockmap "${Y}", error: ${se}`);
          }
          return null;
        }, B = await F(U[1]);
        await N(B, this.downloadedUpdateHelper.cacheDirForPendingUpdate);
        let O = await k(this.downloadedUpdateHelper.cacheDir);
        return O == null && (O = await F(U[0])), await new y.GenericDifferentialDownloader(w.info, this.httpExecutor, M).download(O, B), !1;
      } catch (C) {
        if (this._logger.error(`Cannot download differentially, fallback to full download: ${C.stack || C}`), this._testOnlyOptions != null)
          throw C;
        return !0;
      }
    }
  };
  Dn.AppUpdater = E;
  function T(D) {
    const w = (0, c.prerelease)(D);
    return w != null && w.length > 0;
  }
  class A {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    info(w) {
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    warn(w) {
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    error(w) {
    }
  }
  return Dn.NoOpLogger = A, Dn;
}
var Kh;
function no() {
  if (Kh) return Mr;
  Kh = 1, Object.defineProperty(Mr, "__esModule", { value: !0 }), Mr.BaseUpdater = void 0;
  const e = Us, t = Dl();
  let n = class extends t.AppUpdater {
    constructor(i, o) {
      super(i, o), this.quitAndInstallCalled = !1, this.quitHandlerAdded = !1;
    }
    quitAndInstall(i = !1, o = !1) {
      this._logger.info("Install on explicit quitAndInstall"), this.install(i, i ? o : this.autoRunAppAfterInstall) ? setImmediate(() => {
        Mn.autoUpdater.emit("before-quit-for-update"), this.app.quit();
      }) : this.quitAndInstallCalled = !1;
    }
    executeDownload(i) {
      return super.executeDownload({
        ...i,
        done: (o) => (this.dispatchUpdateDownloaded(o), this.addQuitHandler(), Promise.resolve())
      });
    }
    get installerPath() {
      return this.downloadedUpdateHelper == null ? null : this.downloadedUpdateHelper.file;
    }
    // must be sync (because quit even handler is not async)
    install(i = !1, o = !1) {
      if (this.quitAndInstallCalled)
        return this._logger.warn("install call ignored: quitAndInstallCalled is set to true"), !1;
      const s = this.downloadedUpdateHelper, a = this.installerPath, c = s == null ? null : s.downloadedFileInfo;
      if (a == null || c == null)
        return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
      this.quitAndInstallCalled = !0;
      try {
        return this._logger.info(`Install: isSilent: ${i}, isForceRunAfter: ${o}`), this.doInstall({
          isSilent: i,
          isForceRunAfter: o,
          isAdminRightsRequired: c.isAdminRightsRequired
        });
      } catch (d) {
        return this.dispatchError(d), !1;
      }
    }
    addQuitHandler() {
      this.quitHandlerAdded || !this.autoInstallOnAppQuit || (this.quitHandlerAdded = !0, this.app.onQuit((i) => {
        if (this.quitAndInstallCalled) {
          this._logger.info("Update installer has already been triggered. Quitting application.");
          return;
        }
        if (!this.autoInstallOnAppQuit) {
          this._logger.info("Update will not be installed on quit because autoInstallOnAppQuit is set to false.");
          return;
        }
        if (i !== 0) {
          this._logger.info(`Update will be not installed on quit because application is quitting with exit code ${i}`);
          return;
        }
        this._logger.info("Auto install update on quit"), this.install(!0, !1);
      }));
    }
    spawnSyncLog(i, o = [], s = {}) {
      this._logger.info(`Executing: ${i} with args: ${o}`);
      const a = (0, e.spawnSync)(i, o, {
        env: { ...process.env, ...s },
        encoding: "utf-8",
        shell: !0
      }), { error: c, status: d, stdout: l, stderr: f } = a;
      if (c != null)
        throw this._logger.error(f), c;
      if (d != null && d !== 0)
        throw this._logger.error(f), new Error(`Command ${i} exited with code ${d}`);
      return l.trim();
    }
    /**
     * This handles both node 8 and node 10 way of emitting error when spawning a process
     *   - node 8: Throws the error
     *   - node 10: Emit the error(Need to listen with on)
     */
    // https://github.com/electron-userland/electron-builder/issues/1129
    // Node 8 sends errors: https://nodejs.org/dist/latest-v8.x/docs/api/errors.html#errors_common_system_errors
    async spawnLog(i, o = [], s = void 0, a = "ignore") {
      return this._logger.info(`Executing: ${i} with args: ${o}`), new Promise((c, d) => {
        try {
          const l = { stdio: a, env: s, detached: !0 }, f = (0, e.spawn)(i, o, l);
          f.on("error", (u) => {
            d(u);
          }), f.unref(), f.pid !== void 0 && c(!0);
        } catch (l) {
          d(l);
        }
      });
    }
  };
  return Mr.BaseUpdater = n, Mr;
}
var Zr = {}, ei = {}, Yh;
function fg() {
  if (Yh) return ei;
  Yh = 1, Object.defineProperty(ei, "__esModule", { value: !0 }), ei.FileWithEmbeddedBlockMapDifferentialDownloader = void 0;
  const e = /* @__PURE__ */ En(), t = ug(), n = Fs;
  let r = class extends t.DifferentialDownloader {
    async download() {
      const a = this.blockAwareFileInfo, c = a.size, d = c - (a.blockMapSize + 4);
      this.fileMetadataBuffer = await this.readRemoteBytes(d, c - 1);
      const l = i(this.fileMetadataBuffer.slice(0, this.fileMetadataBuffer.length - 4));
      await this.doDownload(await o(this.options.oldFile), l);
    }
  };
  ei.FileWithEmbeddedBlockMapDifferentialDownloader = r;
  function i(s) {
    return JSON.parse((0, n.inflateRawSync)(s).toString());
  }
  async function o(s) {
    const a = await (0, e.open)(s, "r");
    try {
      const c = (await (0, e.fstat)(a)).size, d = Buffer.allocUnsafe(4);
      await (0, e.read)(a, d, 0, d.length, c - d.length);
      const l = Buffer.allocUnsafe(d.readUInt32BE(0));
      return await (0, e.read)(a, l, 0, l.length, c - d.length - l.length), await (0, e.close)(a), i(l);
    } catch (c) {
      throw await (0, e.close)(a), c;
    }
  }
  return ei;
}
var Xh;
function Jh() {
  if (Xh) return Zr;
  Xh = 1, Object.defineProperty(Zr, "__esModule", { value: !0 }), Zr.AppImageUpdater = void 0;
  const e = nt(), t = Us, n = /* @__PURE__ */ En(), r = ge, i = z, o = no(), s = fg(), a = Tt(), c = Wn();
  let d = class extends o.BaseUpdater {
    constructor(f, u) {
      super(f, u);
    }
    isUpdaterActive() {
      return process.env.APPIMAGE == null && !this.forceDevUpdateConfig ? (process.env.SNAP == null ? this._logger.warn("APPIMAGE env is not defined, current application is not an AppImage") : this._logger.info("SNAP env is defined, updater is disabled"), !1) : super.isUpdaterActive();
    }
    /*** @private */
    doDownloadUpdate(f) {
      const u = f.updateInfoAndProvider.provider, p = (0, a.findFile)(u.resolveFiles(f.updateInfoAndProvider.info), "AppImage", ["rpm", "deb", "pacman"]);
      return this.executeDownload({
        fileExtension: "AppImage",
        fileInfo: p,
        downloadUpdateOptions: f,
        task: async (g, y) => {
          const m = process.env.APPIMAGE;
          if (m == null)
            throw (0, e.newError)("APPIMAGE env is not defined", "ERR_UPDATER_OLD_FILE_NOT_FOUND");
          (f.disableDifferentialDownload || await this.downloadDifferential(p, m, g, u, f)) && await this.httpExecutor.download(p.url, g, y), await (0, n.chmod)(g, 493);
        }
      });
    }
    async downloadDifferential(f, u, p, g, y) {
      try {
        const m = {
          newUrl: f.url,
          oldFile: u,
          logger: this._logger,
          newFile: p,
          isUseMultipleRangeRequest: g.isUseMultipleRangeRequest,
          requestHeaders: y.requestHeaders,
          cancellationToken: y.cancellationToken
        };
        return this.listenerCount(c.DOWNLOAD_PROGRESS) > 0 && (m.onProgress = (E) => this.emit(c.DOWNLOAD_PROGRESS, E)), await new s.FileWithEmbeddedBlockMapDifferentialDownloader(f.info, this.httpExecutor, m).download(), !1;
      } catch (m) {
        return this._logger.error(`Cannot download differentially, fallback to full download: ${m.stack || m}`), process.platform === "linux";
      }
    }
    doInstall(f) {
      const u = process.env.APPIMAGE;
      if (u == null)
        throw (0, e.newError)("APPIMAGE env is not defined", "ERR_UPDATER_OLD_FILE_NOT_FOUND");
      (0, r.unlinkSync)(u);
      let p;
      const g = i.basename(u), y = this.installerPath;
      if (y == null)
        return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
      i.basename(y) === g || !/\d+\.\d+\.\d+/.test(g) ? p = u : p = i.join(i.dirname(u), i.basename(y)), (0, t.execFileSync)("mv", ["-f", y, p]), p !== u && this.emit("appimage-filename-updated", p);
      const m = {
        ...process.env,
        APPIMAGE_SILENT_INSTALL: "true"
      };
      return f.isForceRunAfter ? this.spawnLog(p, [], m) : (m.APPIMAGE_EXIT_AFTER_INSTALL = "true", (0, t.execFileSync)(p, [], { env: m })), !0;
    }
  };
  return Zr.AppImageUpdater = d, Zr;
}
var ti = {}, ni = {}, Qh;
function xl() {
  if (Qh) return ni;
  Qh = 1, Object.defineProperty(ni, "__esModule", { value: !0 }), ni.LinuxUpdater = void 0;
  const e = no();
  let t = class extends e.BaseUpdater {
    constructor(r, i) {
      super(r, i);
    }
    /**
     * Returns true if the current process is running as root.
     */
    isRunningAsRoot() {
      var r;
      return ((r = process.getuid) === null || r === void 0 ? void 0 : r.call(process)) === 0;
    }
    /**
     * Sanitizies the installer path for using with command line tools.
     */
    get installerPath() {
      var r, i;
      return (i = (r = super.installerPath) === null || r === void 0 ? void 0 : r.replace(/\\/g, "\\\\").replace(/ /g, "\\ ")) !== null && i !== void 0 ? i : null;
    }
    runCommandWithSudoIfNeeded(r) {
      if (this.isRunningAsRoot())
        return this._logger.info("Running as root, no need to use sudo"), this.spawnSyncLog(r[0], r.slice(1));
      const { name: i } = this.app, o = `"${i} would like to update"`, s = this.sudoWithArgs(o);
      this._logger.info(`Running as non-root user, using sudo to install: ${s}`);
      let a = '"';
      return (/pkexec/i.test(s[0]) || s[0] === "sudo") && (a = ""), this.spawnSyncLog(s[0], [...s.length > 1 ? s.slice(1) : [], `${a}/bin/bash`, "-c", `'${r.join(" ")}'${a}`]);
    }
    sudoWithArgs(r) {
      const i = this.determineSudoCommand(), o = [i];
      return /kdesudo/i.test(i) ? (o.push("--comment", r), o.push("-c")) : /gksudo/i.test(i) ? o.push("--message", r) : /pkexec/i.test(i) && o.push("--disable-internal-agent"), o;
    }
    hasCommand(r) {
      try {
        return this.spawnSyncLog("command", ["-v", r]), !0;
      } catch {
        return !1;
      }
    }
    determineSudoCommand() {
      const r = ["gksudo", "kdesudo", "pkexec", "beesu"];
      for (const i of r)
        if (this.hasCommand(i))
          return i;
      return "sudo";
    }
    /**
     * Detects the package manager to use based on the available commands.
     * Allows overriding the default behavior by setting the ELECTRON_BUILDER_LINUX_PACKAGE_MANAGER environment variable.
     * If the environment variable is set, it will be used directly. (This is useful for testing each package manager logic path.)
     * Otherwise, it checks for the presence of the specified package manager commands in the order provided.
     * @param pms - An array of package manager commands to check for, in priority order.
     * @returns The detected package manager command or "unknown" if none are found.
     */
    detectPackageManager(r) {
      var i;
      const o = (i = process.env.ELECTRON_BUILDER_LINUX_PACKAGE_MANAGER) === null || i === void 0 ? void 0 : i.trim();
      if (o)
        return o;
      for (const s of r)
        if (this.hasCommand(s))
          return s;
      return this._logger.warn(`No package manager found in the list: ${r.join(", ")}. Defaulting to the first one: ${r[0]}`), r[0];
    }
  };
  return ni.LinuxUpdater = t, ni;
}
var Zh;
function ep() {
  if (Zh) return ti;
  Zh = 1, Object.defineProperty(ti, "__esModule", { value: !0 }), ti.DebUpdater = void 0;
  const e = Tt(), t = Wn(), n = xl();
  let r = class hg extends n.LinuxUpdater {
    constructor(o, s) {
      super(o, s);
    }
    /*** @private */
    doDownloadUpdate(o) {
      const s = o.updateInfoAndProvider.provider, a = (0, e.findFile)(s.resolveFiles(o.updateInfoAndProvider.info), "deb", ["AppImage", "rpm", "pacman"]);
      return this.executeDownload({
        fileExtension: "deb",
        fileInfo: a,
        downloadUpdateOptions: o,
        task: async (c, d) => {
          this.listenerCount(t.DOWNLOAD_PROGRESS) > 0 && (d.onProgress = (l) => this.emit(t.DOWNLOAD_PROGRESS, l)), await this.httpExecutor.download(a.url, c, d);
        }
      });
    }
    doInstall(o) {
      const s = this.installerPath;
      if (s == null)
        return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
      if (!this.hasCommand("dpkg") && !this.hasCommand("apt"))
        return this.dispatchError(new Error("Neither dpkg nor apt command found. Cannot install .deb package.")), !1;
      const a = ["dpkg", "apt"], c = this.detectPackageManager(a);
      try {
        hg.installWithCommandRunner(c, s, this.runCommandWithSudoIfNeeded.bind(this), this._logger);
      } catch (d) {
        return this.dispatchError(d), !1;
      }
      return o.isForceRunAfter && this.app.relaunch(), !0;
    }
    static installWithCommandRunner(o, s, a, c) {
      var d;
      if (o === "dpkg")
        try {
          a(["dpkg", "-i", s]);
        } catch (l) {
          c.warn((d = l.message) !== null && d !== void 0 ? d : l), c.warn("dpkg installation failed, trying to fix broken dependencies with apt-get"), a(["apt-get", "install", "-f", "-y"]);
        }
      else if (o === "apt")
        c.warn("Using apt to install a local .deb. This may fail for unsigned packages unless properly configured."), a([
          "apt",
          "install",
          "-y",
          "--allow-unauthenticated",
          // needed for unsigned .debs
          "--allow-downgrades",
          // allow lower version installs
          "--allow-change-held-packages",
          s
        ]);
      else
        throw new Error(`Package manager ${o} not supported`);
    }
  };
  return ti.DebUpdater = r, ti;
}
var ri = {}, tp;
function np() {
  if (tp) return ri;
  tp = 1, Object.defineProperty(ri, "__esModule", { value: !0 }), ri.PacmanUpdater = void 0;
  const e = Wn(), t = Tt(), n = xl();
  let r = class pg extends n.LinuxUpdater {
    constructor(o, s) {
      super(o, s);
    }
    /*** @private */
    doDownloadUpdate(o) {
      const s = o.updateInfoAndProvider.provider, a = (0, t.findFile)(s.resolveFiles(o.updateInfoAndProvider.info), "pacman", ["AppImage", "deb", "rpm"]);
      return this.executeDownload({
        fileExtension: "pacman",
        fileInfo: a,
        downloadUpdateOptions: o,
        task: async (c, d) => {
          this.listenerCount(e.DOWNLOAD_PROGRESS) > 0 && (d.onProgress = (l) => this.emit(e.DOWNLOAD_PROGRESS, l)), await this.httpExecutor.download(a.url, c, d);
        }
      });
    }
    doInstall(o) {
      const s = this.installerPath;
      if (s == null)
        return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
      try {
        pg.installWithCommandRunner(s, this.runCommandWithSudoIfNeeded.bind(this), this._logger);
      } catch (a) {
        return this.dispatchError(a), !1;
      }
      return o.isForceRunAfter && this.app.relaunch(), !0;
    }
    static installWithCommandRunner(o, s, a) {
      var c;
      try {
        s(["pacman", "-U", "--noconfirm", o]);
      } catch (d) {
        a.warn((c = d.message) !== null && c !== void 0 ? c : d), a.warn("pacman installation failed, attempting to update package database and retry");
        try {
          s(["pacman", "-Sy", "--noconfirm"]), s(["pacman", "-U", "--noconfirm", o]);
        } catch (l) {
          throw a.error("Retry after pacman -Sy failed"), l;
        }
      }
    }
  };
  return ri.PacmanUpdater = r, ri;
}
var ii = {}, rp;
function ip() {
  if (rp) return ii;
  rp = 1, Object.defineProperty(ii, "__esModule", { value: !0 }), ii.RpmUpdater = void 0;
  const e = Wn(), t = Tt(), n = xl();
  let r = class mg extends n.LinuxUpdater {
    constructor(o, s) {
      super(o, s);
    }
    /*** @private */
    doDownloadUpdate(o) {
      const s = o.updateInfoAndProvider.provider, a = (0, t.findFile)(s.resolveFiles(o.updateInfoAndProvider.info), "rpm", ["AppImage", "deb", "pacman"]);
      return this.executeDownload({
        fileExtension: "rpm",
        fileInfo: a,
        downloadUpdateOptions: o,
        task: async (c, d) => {
          this.listenerCount(e.DOWNLOAD_PROGRESS) > 0 && (d.onProgress = (l) => this.emit(e.DOWNLOAD_PROGRESS, l)), await this.httpExecutor.download(a.url, c, d);
        }
      });
    }
    doInstall(o) {
      const s = this.installerPath;
      if (s == null)
        return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
      const a = ["zypper", "dnf", "yum", "rpm"], c = this.detectPackageManager(a);
      try {
        mg.installWithCommandRunner(c, s, this.runCommandWithSudoIfNeeded.bind(this), this._logger);
      } catch (d) {
        return this.dispatchError(d), !1;
      }
      return o.isForceRunAfter && this.app.relaunch(), !0;
    }
    static installWithCommandRunner(o, s, a, c) {
      if (o === "zypper")
        return a(["zypper", "--non-interactive", "--no-refresh", "install", "--allow-unsigned-rpm", "-f", s]);
      if (o === "dnf")
        return a(["dnf", "install", "--nogpgcheck", "-y", s]);
      if (o === "yum")
        return a(["yum", "install", "--nogpgcheck", "-y", s]);
      if (o === "rpm")
        return c.warn("Installing with rpm only (no dependency resolution)."), a(["rpm", "-Uvh", "--replacepkgs", "--replacefiles", "--nodeps", s]);
      throw new Error(`Package manager ${o} not supported`);
    }
  };
  return ii.RpmUpdater = r, ii;
}
var si = {}, sp;
function op() {
  if (sp) return si;
  sp = 1, Object.defineProperty(si, "__esModule", { value: !0 }), si.MacUpdater = void 0;
  const e = nt(), t = /* @__PURE__ */ En(), n = ge, r = z, i = wi, o = Dl(), s = Tt(), a = Us, c = St;
  let d = class extends o.AppUpdater {
    constructor(f, u) {
      super(f, u), this.nativeUpdater = Mn.autoUpdater, this.squirrelDownloadedUpdate = !1, this.nativeUpdater.on("error", (p) => {
        this._logger.warn(p), this.emit("error", p);
      }), this.nativeUpdater.on("update-downloaded", () => {
        this.squirrelDownloadedUpdate = !0, this.debug("nativeUpdater.update-downloaded");
      });
    }
    debug(f) {
      this._logger.debug != null && this._logger.debug(f);
    }
    closeServerIfExists() {
      this.server && (this.debug("Closing proxy server"), this.server.close((f) => {
        f && this.debug("proxy server wasn't already open, probably attempted closing again as a safety check before quit");
      }));
    }
    async doDownloadUpdate(f) {
      let u = f.updateInfoAndProvider.provider.resolveFiles(f.updateInfoAndProvider.info);
      const p = this._logger, g = "sysctl.proc_translated";
      let y = !1;
      try {
        this.debug("Checking for macOS Rosetta environment"), y = (0, a.execFileSync)("sysctl", [g], { encoding: "utf8" }).includes(`${g}: 1`), p.info(`Checked for macOS Rosetta environment (isRosetta=${y})`);
      } catch (w) {
        p.warn(`sysctl shell command to check for macOS Rosetta environment failed: ${w}`);
      }
      let m = !1;
      try {
        this.debug("Checking for arm64 in uname");
        const b = (0, a.execFileSync)("uname", ["-a"], { encoding: "utf8" }).includes("ARM");
        p.info(`Checked 'uname -a': arm64=${b}`), m = m || b;
      } catch (w) {
        p.warn(`uname shell command to check for arm64 failed: ${w}`);
      }
      m = m || process.arch === "arm64" || y;
      const E = (w) => {
        var b;
        return w.url.pathname.includes("arm64") || ((b = w.info.url) === null || b === void 0 ? void 0 : b.includes("arm64"));
      };
      m && u.some(E) ? u = u.filter((w) => m === E(w)) : u = u.filter((w) => !E(w));
      const T = (0, s.findFile)(u, "zip", ["pkg", "dmg"]);
      if (T == null)
        throw (0, e.newError)(`ZIP file not provided: ${(0, e.safeStringifyJson)(u)}`, "ERR_UPDATER_ZIP_FILE_NOT_FOUND");
      const A = f.updateInfoAndProvider.provider, D = "update.zip";
      return this.executeDownload({
        fileExtension: "zip",
        fileInfo: T,
        downloadUpdateOptions: f,
        task: async (w, b) => {
          const _ = r.join(this.downloadedUpdateHelper.cacheDir, D), v = () => (0, t.pathExistsSync)(_) ? !f.disableDifferentialDownload : (p.info("Unable to locate previous update.zip for differential download (is this first install?), falling back to full download"), !1);
          let P = !0;
          v() && (P = await this.differentialDownloadInstaller(T, f, w, A, D)), P && await this.httpExecutor.download(T.url, w, b);
        },
        done: async (w) => {
          if (!f.disableDifferentialDownload)
            try {
              const b = r.join(this.downloadedUpdateHelper.cacheDir, D);
              await (0, t.copyFile)(w.downloadedFile, b);
            } catch (b) {
              this._logger.warn(`Unable to copy file for caching for future differential downloads: ${b.message}`);
            }
          return this.updateDownloaded(T, w);
        }
      });
    }
    async updateDownloaded(f, u) {
      var p;
      const g = u.downloadedFile, y = (p = f.info.size) !== null && p !== void 0 ? p : (await (0, t.stat)(g)).size, m = this._logger, E = `fileToProxy=${f.url.href}`;
      this.closeServerIfExists(), this.debug(`Creating proxy server for native Squirrel.Mac (${E})`), this.server = (0, i.createServer)(), this.debug(`Proxy server for native Squirrel.Mac is created (${E})`), this.server.on("close", () => {
        m.info(`Proxy server for native Squirrel.Mac is closed (${E})`);
      });
      const T = (A) => {
        const D = A.address();
        return typeof D == "string" ? D : `http://127.0.0.1:${D == null ? void 0 : D.port}`;
      };
      return await new Promise((A, D) => {
        const w = (0, c.randomBytes)(64).toString("base64").replace(/\//g, "_").replace(/\+/g, "-"), b = Buffer.from(`autoupdater:${w}`, "ascii"), _ = `/${(0, c.randomBytes)(64).toString("hex")}.zip`;
        this.server.on("request", (v, P) => {
          const C = v.url;
          if (m.info(`${C} requested`), C === "/") {
            if (!v.headers.authorization || v.headers.authorization.indexOf("Basic ") === -1) {
              P.statusCode = 401, P.statusMessage = "Invalid Authentication Credentials", P.end(), m.warn("No authenthication info");
              return;
            }
            const M = v.headers.authorization.split(" ")[1], N = Buffer.from(M, "base64").toString("ascii"), [k, B] = N.split(":");
            if (k !== "autoupdater" || B !== w) {
              P.statusCode = 401, P.statusMessage = "Invalid Authentication Credentials", P.end(), m.warn("Invalid authenthication credentials");
              return;
            }
            const O = Buffer.from(`{ "url": "${T(this.server)}${_}" }`);
            P.writeHead(200, { "Content-Type": "application/json", "Content-Length": O.length }), P.end(O);
            return;
          }
          if (!C.startsWith(_)) {
            m.warn(`${C} requested, but not supported`), P.writeHead(404), P.end();
            return;
          }
          m.info(`${_} requested by Squirrel.Mac, pipe ${g}`);
          let U = !1;
          P.on("finish", () => {
            U || (this.nativeUpdater.removeListener("error", D), A([]));
          });
          const F = (0, n.createReadStream)(g);
          F.on("error", (M) => {
            try {
              P.end();
            } catch (N) {
              m.warn(`cannot end response: ${N}`);
            }
            U = !0, this.nativeUpdater.removeListener("error", D), D(new Error(`Cannot pipe "${g}": ${M}`));
          }), P.writeHead(200, {
            "Content-Type": "application/zip",
            "Content-Length": y
          }), F.pipe(P);
        }), this.debug(`Proxy server for native Squirrel.Mac is starting to listen (${E})`), this.server.listen(0, "127.0.0.1", () => {
          this.debug(`Proxy server for native Squirrel.Mac is listening (address=${T(this.server)}, ${E})`), this.nativeUpdater.setFeedURL({
            url: T(this.server),
            headers: {
              "Cache-Control": "no-cache",
              Authorization: `Basic ${b.toString("base64")}`
            }
          }), this.dispatchUpdateDownloaded(u), this.autoInstallOnAppQuit ? (this.nativeUpdater.once("error", D), this.nativeUpdater.checkForUpdates()) : A([]);
        });
      });
    }
    handleUpdateDownloaded() {
      this.autoRunAppAfterInstall ? this.nativeUpdater.quitAndInstall() : this.app.quit(), this.closeServerIfExists();
    }
    quitAndInstall() {
      this.squirrelDownloadedUpdate ? this.handleUpdateDownloaded() : (this.nativeUpdater.on("update-downloaded", () => this.handleUpdateDownloaded()), this.autoInstallOnAppQuit || this.nativeUpdater.checkForUpdates());
    }
  };
  return si.MacUpdater = d, si;
}
var oi = {}, ss = {}, ap;
function _b() {
  if (ap) return ss;
  ap = 1, Object.defineProperty(ss, "__esModule", { value: !0 }), ss.verifySignature = o;
  const e = nt(), t = Us, n = Ei, r = z;
  function i(d, l) {
    return ['set "PSModulePath=" & chcp 65001 >NUL & powershell.exe', ["-NoProfile", "-NonInteractive", "-InputFormat", "None", "-Command", d], {
      shell: !0,
      timeout: l
    }];
  }
  function o(d, l, f) {
    return new Promise((u, p) => {
      const g = l.replace(/'/g, "''");
      f.info(`Verifying signature ${g}`), (0, t.execFile)(...i(`"Get-AuthenticodeSignature -LiteralPath '${g}' | ConvertTo-Json -Compress"`, 20 * 1e3), (y, m, E) => {
        var T;
        try {
          if (y != null || E) {
            a(f, y, E, p), u(null);
            return;
          }
          const A = s(m);
          if (A.Status === 0) {
            try {
              const _ = r.normalize(A.Path), v = r.normalize(l);
              if (f.info(`LiteralPath: ${_}. Update Path: ${v}`), _ !== v) {
                a(f, new Error(`LiteralPath of ${_} is different than ${v}`), E, p), u(null);
                return;
              }
            } catch (_) {
              f.warn(`Unable to verify LiteralPath of update asset due to missing data.Path. Skipping this step of validation. Message: ${(T = _.message) !== null && T !== void 0 ? T : _.stack}`);
            }
            const w = (0, e.parseDn)(A.SignerCertificate.Subject);
            let b = !1;
            for (const _ of d) {
              const v = (0, e.parseDn)(_);
              if (v.size ? b = Array.from(v.keys()).every((C) => v.get(C) === w.get(C)) : _ === w.get("CN") && (f.warn(`Signature validated using only CN ${_}. Please add your full Distinguished Name (DN) to publisherNames configuration`), b = !0), b) {
                u(null);
                return;
              }
            }
          }
          const D = `publisherNames: ${d.join(" | ")}, raw info: ` + JSON.stringify(A, (w, b) => w === "RawData" ? void 0 : b, 2);
          f.warn(`Sign verification failed, installer signed with incorrect certificate: ${D}`), u(D);
        } catch (A) {
          a(f, A, null, p), u(null);
          return;
        }
      });
    });
  }
  function s(d) {
    const l = JSON.parse(d);
    delete l.PrivateKey, delete l.IsOSBinary, delete l.SignatureType;
    const f = l.SignerCertificate;
    return f != null && (delete f.Archived, delete f.Extensions, delete f.Handle, delete f.HasPrivateKey, delete f.SubjectName), l;
  }
  function a(d, l, f, u) {
    if (c()) {
      d.warn(`Cannot execute Get-AuthenticodeSignature: ${l || f}. Ignoring signature validation due to unsupported powershell version. Please upgrade to powershell 3 or higher.`);
      return;
    }
    try {
      (0, t.execFileSync)(...i("ConvertTo-Json test", 10 * 1e3));
    } catch (p) {
      d.warn(`Cannot execute ConvertTo-Json: ${p.message}. Ignoring signature validation due to unsupported powershell version. Please upgrade to powershell 3 or higher.`);
      return;
    }
    l != null && u(l), f && u(new Error(`Cannot execute Get-AuthenticodeSignature, stderr: ${f}. Failing signature validation due to unknown stderr.`));
  }
  function c() {
    const d = n.release();
    return d.startsWith("6.") && !d.startsWith("6.3");
  }
  return ss;
}
var cp;
function lp() {
  if (cp) return oi;
  cp = 1, Object.defineProperty(oi, "__esModule", { value: !0 }), oi.NsisUpdater = void 0;
  const e = nt(), t = z, n = no(), r = fg(), i = Wn(), o = Tt(), s = /* @__PURE__ */ En(), a = _b(), c = nn;
  let d = class extends n.BaseUpdater {
    constructor(f, u) {
      super(f, u), this._verifyUpdateCodeSignature = (p, g) => (0, a.verifySignature)(p, g, this._logger);
    }
    /**
     * The verifyUpdateCodeSignature. You can pass [win-verify-signature](https://github.com/beyondkmp/win-verify-trust) or another custom verify function: ` (publisherName: string[], path: string) => Promise<string | null>`.
     * The default verify function uses [windowsExecutableCodeSignatureVerifier](https://github.com/electron-userland/electron-builder/blob/master/packages/electron-updater/src/windowsExecutableCodeSignatureVerifier.ts)
     */
    get verifyUpdateCodeSignature() {
      return this._verifyUpdateCodeSignature;
    }
    set verifyUpdateCodeSignature(f) {
      f && (this._verifyUpdateCodeSignature = f);
    }
    /*** @private */
    doDownloadUpdate(f) {
      const u = f.updateInfoAndProvider.provider, p = (0, o.findFile)(u.resolveFiles(f.updateInfoAndProvider.info), "exe");
      return this.executeDownload({
        fileExtension: "exe",
        downloadUpdateOptions: f,
        fileInfo: p,
        task: async (g, y, m, E) => {
          const T = p.packageInfo, A = T != null && m != null;
          if (A && f.disableWebInstaller)
            throw (0, e.newError)(`Unable to download new version ${f.updateInfoAndProvider.info.version}. Web Installers are disabled`, "ERR_UPDATER_WEB_INSTALLER_DISABLED");
          !A && !f.disableWebInstaller && this._logger.warn("disableWebInstaller is set to false, you should set it to true if you do not plan on using a web installer. This will default to true in a future version."), (A || f.disableDifferentialDownload || await this.differentialDownloadInstaller(p, f, g, u, e.CURRENT_APP_INSTALLER_FILE_NAME)) && await this.httpExecutor.download(p.url, g, y);
          const D = await this.verifySignature(g);
          if (D != null)
            throw await E(), (0, e.newError)(`New version ${f.updateInfoAndProvider.info.version} is not signed by the application owner: ${D}`, "ERR_UPDATER_INVALID_SIGNATURE");
          if (A && await this.differentialDownloadWebPackage(f, T, m, u))
            try {
              await this.httpExecutor.download(new c.URL(T.path), m, {
                headers: f.requestHeaders,
                cancellationToken: f.cancellationToken,
                sha512: T.sha512
              });
            } catch (w) {
              try {
                await (0, s.unlink)(m);
              } catch {
              }
              throw w;
            }
        }
      });
    }
    // $certificateInfo = (Get-AuthenticodeSignature 'xxx\yyy.exe'
    // | where {$_.Status.Equals([System.Management.Automation.SignatureStatus]::Valid) -and $_.SignerCertificate.Subject.Contains("CN=siemens.com")})
    // | Out-String ; if ($certificateInfo) { exit 0 } else { exit 1 }
    async verifySignature(f) {
      let u;
      try {
        if (u = (await this.configOnDisk.value).publisherName, u == null)
          return null;
      } catch (p) {
        if (p.code === "ENOENT")
          return null;
        throw p;
      }
      return await this._verifyUpdateCodeSignature(Array.isArray(u) ? u : [u], f);
    }
    doInstall(f) {
      const u = this.installerPath;
      if (u == null)
        return this.dispatchError(new Error("No update filepath provided, can't quit and install")), !1;
      const p = ["--updated"];
      f.isSilent && p.push("/S"), f.isForceRunAfter && p.push("--force-run"), this.installDirectory && p.push(`/D=${this.installDirectory}`);
      const g = this.downloadedUpdateHelper == null ? null : this.downloadedUpdateHelper.packageFile;
      g != null && p.push(`--package-file=${g}`);
      const y = () => {
        this.spawnLog(t.join(process.resourcesPath, "elevate.exe"), [u].concat(p)).catch((m) => this.dispatchError(m));
      };
      return f.isAdminRightsRequired ? (this._logger.info("isAdminRightsRequired is set to true, run installer using elevate.exe"), y(), !0) : (this.spawnLog(u, p).catch((m) => {
        const E = m.code;
        this._logger.info(`Cannot run installer: error code: ${E}, error message: "${m.message}", will be executed again using elevate if EACCES, and will try to use electron.shell.openItem if ENOENT`), E === "UNKNOWN" || E === "EACCES" ? y() : E === "ENOENT" ? Mn.shell.openPath(u).catch((T) => this.dispatchError(T)) : this.dispatchError(m);
      }), !0);
    }
    async differentialDownloadWebPackage(f, u, p, g) {
      if (u.blockMapSize == null)
        return !0;
      try {
        const y = {
          newUrl: new c.URL(u.path),
          oldFile: t.join(this.downloadedUpdateHelper.cacheDir, e.CURRENT_APP_PACKAGE_FILE_NAME),
          logger: this._logger,
          newFile: p,
          requestHeaders: this.requestHeaders,
          isUseMultipleRangeRequest: g.isUseMultipleRangeRequest,
          cancellationToken: f.cancellationToken
        };
        this.listenerCount(i.DOWNLOAD_PROGRESS) > 0 && (y.onProgress = (m) => this.emit(i.DOWNLOAD_PROGRESS, m)), await new r.FileWithEmbeddedBlockMapDifferentialDownloader(u, this.httpExecutor, y).download();
      } catch (y) {
        return this._logger.error(`Cannot download differentially, fallback to full download: ${y.stack || y}`), process.platform === "win32";
      }
      return !1;
    }
  };
  return oi.NsisUpdater = d, oi;
}
var up;
function bb() {
  return up || (up = 1, (function(e) {
    var t = In && In.__createBinding || (Object.create ? (function(m, E, T, A) {
      A === void 0 && (A = T);
      var D = Object.getOwnPropertyDescriptor(E, T);
      (!D || ("get" in D ? !E.__esModule : D.writable || D.configurable)) && (D = { enumerable: !0, get: function() {
        return E[T];
      } }), Object.defineProperty(m, A, D);
    }) : (function(m, E, T, A) {
      A === void 0 && (A = T), m[A] = E[T];
    })), n = In && In.__exportStar || function(m, E) {
      for (var T in m) T !== "default" && !Object.prototype.hasOwnProperty.call(E, T) && t(E, m, T);
    };
    Object.defineProperty(e, "__esModule", { value: !0 }), e.NsisUpdater = e.MacUpdater = e.RpmUpdater = e.PacmanUpdater = e.DebUpdater = e.AppImageUpdater = e.Provider = e.NoOpLogger = e.AppUpdater = e.BaseUpdater = void 0;
    const r = /* @__PURE__ */ En(), i = z;
    var o = no();
    Object.defineProperty(e, "BaseUpdater", { enumerable: !0, get: function() {
      return o.BaseUpdater;
    } });
    var s = Dl();
    Object.defineProperty(e, "AppUpdater", { enumerable: !0, get: function() {
      return s.AppUpdater;
    } }), Object.defineProperty(e, "NoOpLogger", { enumerable: !0, get: function() {
      return s.NoOpLogger;
    } });
    var a = Tt();
    Object.defineProperty(e, "Provider", { enumerable: !0, get: function() {
      return a.Provider;
    } });
    var c = Jh();
    Object.defineProperty(e, "AppImageUpdater", { enumerable: !0, get: function() {
      return c.AppImageUpdater;
    } });
    var d = ep();
    Object.defineProperty(e, "DebUpdater", { enumerable: !0, get: function() {
      return d.DebUpdater;
    } });
    var l = np();
    Object.defineProperty(e, "PacmanUpdater", { enumerable: !0, get: function() {
      return l.PacmanUpdater;
    } });
    var f = ip();
    Object.defineProperty(e, "RpmUpdater", { enumerable: !0, get: function() {
      return f.RpmUpdater;
    } });
    var u = op();
    Object.defineProperty(e, "MacUpdater", { enumerable: !0, get: function() {
      return u.MacUpdater;
    } });
    var p = lp();
    Object.defineProperty(e, "NsisUpdater", { enumerable: !0, get: function() {
      return p.NsisUpdater;
    } }), n(Wn(), e);
    let g;
    function y() {
      if (process.platform === "win32")
        g = new (lp()).NsisUpdater();
      else if (process.platform === "darwin")
        g = new (op()).MacUpdater();
      else {
        g = new (Jh()).AppImageUpdater();
        try {
          const m = i.join(process.resourcesPath, "package-type");
          if (!(0, r.existsSync)(m))
            return g;
          switch ((0, r.readFileSync)(m).toString().trim()) {
            case "deb":
              g = new (ep()).DebUpdater();
              break;
            case "rpm":
              g = new (ip()).RpmUpdater();
              break;
            case "pacman":
              g = new (np()).PacmanUpdater();
              break;
            default:
              break;
          }
        } catch (m) {
          console.warn("Unable to detect 'package-type' for autoUpdater (rpm/deb/pacman support). If you'd like to expand support, please consider contributing to electron-builder", m.message);
        }
      }
      return g;
    }
    Object.defineProperty(e, "autoUpdater", {
      enumerable: !0,
      get: () => g || y()
    });
  })(In)), In;
}
var it = bb();
const dp = {
  autoUpdateEnabled: !0
}, gg = Pt.autoUpdateEnabled;
function Nl() {
  let e;
  try {
    e = gt(gg);
  } catch (t) {
    return console.warn("[更新器] 读取自动更新设置失败，使用默认值:", t), { ...dp };
  }
  return e === null ? { ...dp } : {
    autoUpdateEnabled: e === "true"
  };
}
function Sb(e) {
  const t = Nl(), n = {
    autoUpdateEnabled: typeof e.autoUpdateEnabled == "boolean" ? e.autoUpdateEnabled : t.autoUpdateEnabled
  };
  try {
    yt(gg, String(n.autoUpdateEnabled));
  } catch (r) {
    return console.warn("[更新器] 保存自动更新设置失败，保留当前值:", r), t;
  }
  return n;
}
let fp = !1, ws = !1, Qt = {
  status: "idle",
  message: Q("updater.notChecked"),
  currentVersion: Pe.getVersion()
};
function fr() {
  return process.platform === "win32" && !!process.env.PORTABLE_EXECUTABLE_FILE;
}
function yg() {
  if (!fr())
    return null;
  const e = process.env.PORTABLE_EXECUTABLE_FILE;
  return e ? xe.resolve(e) : null;
}
function Cb() {
  return yg() ? `latest-portable-${process.arch}` : null;
}
function Tb() {
  const e = it.autoUpdater;
  return e.installerPath ? xe.resolve(e.installerPath) : null;
}
function Rb() {
  const e = process.env.SystemRoot || "C:\\Windows";
  return xe.join(e, "System32", "WindowsPowerShell", "v1.0", "powershell.exe");
}
function Ab(e, t) {
  const n = Pe.getPath("temp"), r = xe.join(n, `astrbot-portable-update-${process.pid}-${Date.now()}.ps1`), i = [
    "param(",
    "  [Parameter(Mandatory = $true)][string]$CurrentExe,",
    "  [Parameter(Mandatory = $true)][string]$DownloadedExe",
    ")",
    "$ErrorActionPreference = 'Stop'",
    '$BackupExe = "$CurrentExe.old"',
    "$Deadline = (Get-Date).AddMinutes(2)",
    "while ((Get-Date) -lt $Deadline) {",
    "  try {",
    "    $Handle = [System.IO.File]::Open($CurrentExe, 'Open', 'ReadWrite', 'None')",
    "    $Handle.Dispose()",
    "    break",
    "  } catch {",
    "    Start-Sleep -Milliseconds 500",
    "  }",
    "}",
    "if (-not (Test-Path -LiteralPath $DownloadedExe)) {",
    '  throw "找不到已下载的便携版更新文件"',
    "}",
    "if (Test-Path -LiteralPath $BackupExe) {",
    "  Remove-Item -LiteralPath $BackupExe -Force -ErrorAction SilentlyContinue",
    "}",
    "$NeedRestore = $false",
    "try {",
    "  if (Test-Path -LiteralPath $CurrentExe) {",
    "    Move-Item -LiteralPath $CurrentExe -Destination $BackupExe -Force",
    "    $NeedRestore = $true",
    "  }",
    "  Move-Item -LiteralPath $DownloadedExe -Destination $CurrentExe -Force",
    "  $NeedRestore = $false",
    "  if (Test-Path -LiteralPath $BackupExe) {",
    "    Remove-Item -LiteralPath $BackupExe -Force -ErrorAction SilentlyContinue",
    "  }",
    "  Start-Process -FilePath $CurrentExe -ArgumentList '--updated'",
    "} catch {",
    "  if ($NeedRestore -and (Test-Path -LiteralPath $BackupExe) -and -not (Test-Path -LiteralPath $CurrentExe)) {",
    "    Move-Item -LiteralPath $BackupExe -Destination $CurrentExe -Force",
    "  }",
    "  throw",
    "}"
  ].join(`
`);
  return je.writeFileSync(r, i, "utf8"), Xe("info", "updater", `已生成便携版更新替换脚本: ${r}`), Xe("info", "updater", `便携版当前路径: ${e}`), Xe("info", "updater", `便携版更新包路径: ${t}`), r;
}
function Pb() {
  const e = yg();
  if (!e)
    return {
      success: !1,
      message: Q("updater.portable.exeNotFound")
    };
  const t = Tb();
  if (!t || !je.existsSync(t))
    return {
      success: !1,
      message: Q("updater.portable.downloadNotFound")
    };
  if (!je.existsSync(e))
    return {
      success: !1,
      message: Q("updater.portable.exeNotExist")
    };
  if (xe.resolve(e) === xe.resolve(t))
    return {
      success: !1,
      message: Q("updater.portable.pathAbnormal")
    };
  const n = Ab(e, t), r = Rb();
  try {
    return Qy(
      r,
      [
        "-NoProfile",
        "-ExecutionPolicy",
        "Bypass",
        "-File",
        n,
        "-CurrentExe",
        e,
        "-DownloadedExe",
        t
      ],
      {
        detached: !0,
        stdio: "ignore"
      }
    ).unref(), Xe("info", "updater", "便携版更新替换脚本已启动，准备退出当前应用"), setImmediate(() => {
      Pe.quit();
    }), {
      success: !0,
      message: Q("updater.closingReplace")
    };
  } catch (i) {
    const o = Ol(i);
    return Xe("error", "updater", "启动便携版更新替换脚本失败:", o), {
      success: !1,
      message: Q("updater.portableReplaceFailed", { message: o })
    };
  }
}
function vg() {
  return process.platform === "win32" || process.platform === "darwin";
}
function wg() {
  return Pe.isPackaged && vg() && Eg();
}
function Ib() {
  return Nl().autoUpdateEnabled;
}
function Eg() {
  const e = xe.join(process.resourcesPath, "app-update.yml");
  return je.existsSync(e);
}
function Db() {
  for (const e of Ve.getAllWindows())
    e.webContents.send("update:stateChanged", Qt);
}
function vt(e) {
  Qt = {
    ...Qt,
    ...e,
    currentVersion: Pe.getVersion()
  }, Db();
}
function Ol(e) {
  return e instanceof Error ? e.message : String(e);
}
function xb(e) {
  vt({
    status: it.autoUpdater.autoDownload ? "downloading" : "available",
    message: it.autoUpdater.autoDownload ? Q("updater.newVersionFound", { version: e.version }) : Q("updater.newVersionManual", { version: e.version }),
    latestVersion: e.version,
    releaseDate: e.releaseDate
  });
}
function Nb(e) {
  vt({
    status: "downloading",
    message: Q("updater.downloading", { percent: Math.round(e.percent) }),
    progress: e.percent
  });
}
async function Ob(e) {
  try {
    const t = Ve.getFocusedWindow() || Ve.getAllWindows()[0] || null, n = Q("updater.downloadComplete", { version: e.version }), r = fr() ? Q("updater.dialog.installPromptPortable") : Q("updater.dialog.installPromptRegular"), i = fr() ? Q("updater.dialog.installNowPortable") : Q("updater.dialog.installNowRegular");
    if ((await dt.showMessageBox(t, {
      type: "info",
      title: Q("updater.dialog.newVersionTitle"),
      message: n,
      detail: r,
      buttons: [i, Q("updater.dialog.later")],
      defaultId: 0,
      cancelId: 1
    })).response === 0) {
      Xe("info", "updater", "用户确认立即安装更新");
      const s = Sg();
      s.success || await dt.showMessageBox(t, {
        type: "error",
        title: Q("updater.dialog.updateFailedTitle"),
        message: s.message
      });
    }
  } catch (t) {
    Xe("error", "updater", "弹出更新安装确认框失败:", t);
  }
}
function Lb() {
  it.autoUpdater.on("checking-for-update", () => {
    vt({
      status: "checking",
      message: Q("updater.checking"),
      progress: void 0
    }), Xe("info", "updater", "开始检查更新");
  }), it.autoUpdater.on("update-available", (e) => {
    xb(e), Xe("info", "updater", `发现新版本: ${e.version}`);
  }), it.autoUpdater.on("update-not-available", () => {
    vt({
      status: "not-available",
      message: Q("updater.upToDate"),
      latestVersion: void 0,
      progress: void 0,
      releaseDate: void 0
    }), Xe("info", "updater", "当前已是最新版本");
  }), it.autoUpdater.on("download-progress", (e) => {
    Nb(e);
  }), it.autoUpdater.on("update-downloaded", (e) => {
    vt({
      status: "downloaded",
      message: fr() ? Q("updater.downloadedWaitReplace", { version: e.version }) : Q("updater.downloadedWaitInstall", { version: e.version }),
      latestVersion: e.version,
      progress: 100,
      releaseDate: e.releaseDate
    }), Xe("info", "updater", `更新下载完成: ${e.version}`), Ob(e);
  }), it.autoUpdater.on("error", (e) => {
    const t = Ol(e);
    vt({
      status: "error",
      message: Q("updater.error", { message: t }),
      progress: void 0
    }), Xe("error", "updater", "自动更新异常:", t);
  });
}
function _g() {
  return Pe.isPackaged ? vg() ? Eg() ? Q("updater.disabled.generic") : Q("updater.disabled.noConfig") : Q("updater.disabled.platform") : Q("updater.disabled.dev");
}
function ci() {
  return { ...Qt };
}
function kb() {
  if (fp)
    return;
  if (fp = !0, !wg()) {
    vt({
      status: "disabled",
      message: _g(),
      progress: void 0
    }), Xe("info", "updater", Qt.message);
    return;
  }
  const e = it.autoUpdater, t = Cb();
  if (t && (e.channel = t, Xe("info", "updater", `便携版更新通道已切换为 ${t}`)), it.autoUpdater.autoDownload = !0, it.autoUpdater.autoInstallOnAppQuit = !fr(), it.autoUpdater.allowPrerelease = Pe.getVersion().includes("-"), it.autoUpdater.allowDowngrade = !1, Lb(), vt({
    status: "idle",
    message: Q("updater.autoUpdateEnabled")
  }), Xe(
    "info",
    "updater",
    `自动更新已启用，平台=${process.platform}，当前版本=${Pe.getVersion()}，channel=${e.channel || "latest"}，allowPrerelease=${it.autoUpdater.allowPrerelease}`
  ), !Ib()) {
    vt({
      status: "idle",
      message: Q("updater.autoCheckDisabled")
    }), Xe("info", "updater", "用户已关闭自动检查更新");
    return;
  }
  setTimeout(() => {
    bg(!1);
  }, 8e3);
}
function Fb() {
  return Nl();
}
function Ub(e) {
  const t = Sb(e);
  return !t.autoUpdateEnabled && ws && vt({
    status: "idle",
    message: Q("updater.autoCheckDisabled"),
    progress: void 0
  }), !t.autoUpdateEnabled && Qt.status !== "downloaded" && vt({
    status: "idle",
    message: Q("updater.autoCheckDisabled"),
    progress: void 0
  }), t;
}
async function bg(e = !0) {
  if (!wg())
    return vt({
      status: "disabled",
      message: _g(),
      progress: void 0
    }), {
      success: !1,
      message: Qt.message,
      state: ci()
    };
  if (ws)
    return {
      success: !0,
      message: Q("updater.alreadyChecking"),
      state: ci()
    };
  ws = !0;
  try {
    return e && vt({
      status: "checking",
      message: Q("updater.manualChecking"),
      progress: void 0
    }), await it.autoUpdater.checkForUpdates(), {
      success: !0,
      message: Q("updater.checkInitiated"),
      state: ci()
    };
  } catch (t) {
    const n = Ol(t);
    return vt({
      status: "error",
      message: Q("updater.checkFailed", { message: n }),
      progress: void 0
    }), Xe("error", "updater", "检查更新失败:", n), {
      success: !1,
      message: Qt.message,
      state: ci()
    };
  } finally {
    ws = !1;
  }
}
function Sg() {
  return Qt.status !== "downloaded" ? {
    success: !1,
    message: Q("updater.noInstalledDownload")
  } : fr() ? (Xe("info", "updater", "收到便携版更新安装请求，准备关闭应用并替换更新"), Pb()) : (Xe("info", "updater", "收到手动安装更新请求，准备重启安装"), it.autoUpdater.quitAndInstall(), {
    success: !0,
    message: Q("updater.restartInstall")
  });
}
const ro = et("ipc.connection");
function Ll(e) {
  return e instanceof Error ? e.message : typeof e == "string" ? e : e && typeof e == "object" && typeof e.message == "string" ? e.message : String(e);
}
ie.handle("bridge:getSession", async () => {
  const e = Dt(), t = e ? e.getSession() : null;
  return ro.debug("bridge_get_session", {
    hasController: !!e,
    hasSession: !!t,
    sessionId: t == null ? void 0 : t.sessionId
  }), t;
});
ie.handle("bridge:sendMessage", async (e, t) => {
  const n = ro.timer("bridge_send_message", {
    contentCount: Array.isArray(t == null ? void 0 : t.content) ? t.content.length : 0
  });
  try {
    const r = Dt();
    if (!r)
      throw new Error(Q("error.connectionControllerNotInitialized"));
    const i = await r.sendMessage(t);
    return n.done({ preparedContentCount: i.length }), { success: !0, content: i };
  } catch (r) {
    return console.error("[IPC] 发送消息失败:", r), n.fail(r), { success: !1, error: Ll(r) };
  }
});
ie.handle("bridge:sendTouch", async (e, t, n, r) => {
  const i = ro.timer("bridge_send_touch", { x: t, y: n, action: r });
  try {
    const o = Dt();
    if (!o)
      throw new Error(Q("error.connectionControllerNotInitialized"));
    return o.sendTouch(t, n, r), i.done(), { success: !0 };
  } catch (o) {
    return console.error("[IPC] 发送触摸事件失败:", o), i.fail(o), { success: !1, error: Ll(o) };
  }
});
ie.handle("bridge:sendState", async (e, t, n) => {
  const r = ro.timer("bridge_send_state", { op: t, payload: n });
  try {
    const i = Dt();
    if (!i)
      throw new Error(Q("error.connectionControllerNotInitialized"));
    return i.sendState(t, n), r.done(), { success: !0 };
  } catch (i) {
    return console.error("[IPC] 发送状态失败:", i), r.fail(i), { success: !1, error: Ll(i) };
  }
});
let hp = !1;
const Mb = /* @__PURE__ */ new Set(["tray", "restore", "manual"]), Zt = et("ipc.desktopBehavior");
function Bb(e) {
  if (e == null)
    return "manual";
  if (typeof e != "string" || !Mb.has(e))
    throw new Error(Q("error.desktopBehaviorIllegalParam"));
  return e;
}
function wr() {
  const e = bi();
  return hp || (hp = !0, Zt.info("snapshot_broadcast.register"), e.onSnapshotChanged((t) => {
    Zt.debug("snapshot_broadcast.send", {
      windowCount: Ve.getAllWindows().length,
      snapshot: t
    });
    for (const n of Ve.getAllWindows())
      n.isDestroyed() || n.webContents.send("desktopBehavior:snapshotChanged", t);
  })), e;
}
ie.handle("desktopBehavior:getPreferences", async () => {
  const e = wr().getPreferences();
  return Zt.debug("get_preferences", { preferences: e }), e;
});
ie.handle("desktopBehavior:updatePreferences", async (e, t) => {
  Zt.info("update_preferences", { patch: t });
  const n = wr().updatePreferences(t);
  return Zt.info("update_preferences.success", { preferences: n }), n;
});
ie.handle("desktopBehavior:getSnapshot", async () => {
  const e = wr().getSnapshot();
  return Zt.debug("get_snapshot", { snapshot: e }), e;
});
ie.handle(
  "desktopBehavior:setMousePassthrough",
  async (e, t) => {
    const n = wr().setMousePassthrough(!!t);
    return Zt.info("set_mouse_passthrough", { requested: !!t, enabled: n }), n;
  }
);
ie.handle("desktopBehavior:setModelReady", async (e, t) => {
  const n = wr().setModelReady(!!t);
  return Zt.info("set_model_ready", { ready: !!t, snapshot: n }), n;
});
ie.handle("desktopBehavior:requestReveal", async (e, t) => {
  const n = Bb(t), r = wr().requestReveal(n);
  return Zt.info("request_reveal", { reason: n, snapshot: r }), r;
});
const yn = {
  processNames: [
    "dwm.exe",
    // Desktop Window Manager
    "csrss.exe",
    // Client Server Runtime Process
    "explorer.exe",
    // Windows Explorer
    "SearchUI.exe",
    // Windows Search
    "ShellExperienceHost.exe",
    // Shell Experience Host
    "StartMenuExperienceHost.exe",
    // Start Menu
    "TextInputHost.exe",
    // 文本输入
    "SecurityHealthSystray.exe",
    // 安全中心托盘
    "ScreenClippingHost.exe",
    // 截图工具
    "SnippingTool.exe",
    // 截图工具
    "GameViewer.exe"
    // 远程控制
  ],
  titleKeywords: [
    "Program Manager",
    "锁屏",
    "Lock Screen",
    "LockApp",
    "Windows Shell Experience Host",
    "Windows Default Lock Screen",
    "Windows 输入体验",
    "Task Switching",
    "Task View",
    // 来自原 desktop.ts 忽略列表
    "Explorer",
    "Windows Explorer",
    "File Explorer",
    "资源管理器",
    "文件资源管理器",
    "Windows Input Experience",
    "Microsoft Text Input Application",
    "Settings",
    "Task Manager",
    "Search",
    "Start",
    "Action center",
    "Notification Center",
    "NVIDIA GeForce Overlay",
    "Desktop Window Manager",
    "GameViewer",
    "Snipping Tool",
    "ScreenClippingHost",
    "Screenshot",
    "QQ Screenshot",
    "Snip & Sketch",
    "Windows Security",
    "Microsoft Store",
    "Calculator",
    "Photos",
    "Movies & TV",
    "Groove Music",
    "Mail",
    "Calendar",
    "Xbox Game Bar",
    "Input Indicator"
  ],
  // 额外忽略关键词（部分匹配）
  ignoreKeywords: [
    "隐私",
    "privacy",
    "monitor",
    "overlay",
    "gameviewer",
    "screenshot",
    "截图",
    "snip",
    "snippingtool",
    "screenclippinghost",
    "screen clipping",
    "clipping",
    "explorer",
    "windows explorer",
    "file explorer",
    "资源管理器",
    "文件资源管理器"
  ]
}, vi = {
  enabled: !0,
  appLaunchEnabled: !0,
  throttle: {
    globalInterval: 1e3,
    // 1秒
    perWindowInterval: 3e3,
    // 3秒
    minInterval: 100
    // 100ms
  },
  events: {
    focus: !0,
    blur: !1,
    create: !0,
    destroy: !1,
    fullscreen: !0,
    windowed: !1,
    resize: !1,
    move: !1,
    minimize: !1,
    maximize: !1,
    restore: !1
  },
  ignore: {
    processNames: [],
    // 用户可以添加额外的忽略规则
    titleKeywords: []
    // 用户可以添加额外的忽略规则
  },
  aiResponse: {
    mode: "first-open",
    specificApps: []
  }
};
function $c(e) {
  return {
    processNames: [...yn.processNames, ...e.ignore.processNames],
    titleKeywords: [...yn.titleKeywords, ...e.ignore.titleKeywords]
  };
}
function Cg() {
  return z.join(Bn(), "window-watcher-config.json");
}
function kl(e) {
  const t = { ...vi };
  if (typeof e.enabled == "boolean" && (t.enabled = e.enabled), typeof e.appLaunchEnabled == "boolean" && (t.appLaunchEnabled = e.appLaunchEnabled), e.throttle && (typeof e.throttle.globalInterval == "number" && e.throttle.globalInterval >= 0 && (t.throttle.globalInterval = e.throttle.globalInterval), typeof e.throttle.perWindowInterval == "number" && e.throttle.perWindowInterval >= 0 && (t.throttle.perWindowInterval = e.throttle.perWindowInterval), typeof e.throttle.minInterval == "number" && e.throttle.minInterval >= 0 && (t.throttle.minInterval = e.throttle.minInterval)), e.events) {
    const n = [
      "focus",
      "blur",
      "create",
      "destroy",
      "fullscreen",
      "windowed",
      "resize",
      "move",
      "minimize",
      "maximize",
      "restore"
    ];
    for (const r of n)
      typeof e.events[r] == "boolean" && (t.events[r] = e.events[r]);
  }
  return e.ignore && (Array.isArray(e.ignore.processNames) && (t.ignore.processNames = e.ignore.processNames.filter(
    (n) => typeof n == "string" && n.trim() && !yn.processNames.includes(n)
  )), Array.isArray(e.ignore.titleKeywords) && (t.ignore.titleKeywords = e.ignore.titleKeywords.filter(
    (n) => typeof n == "string" && n.trim() && !yn.titleKeywords.includes(n)
  ))), e.aiResponse && (["first-open", "every-switch", "specific-apps"].includes(e.aiResponse.mode) && (t.aiResponse.mode = e.aiResponse.mode), Array.isArray(e.aiResponse.specificApps) && (t.aiResponse.specificApps = e.aiResponse.specificApps.filter(
    (r) => typeof r == "string" && r.trim()
  ))), t;
}
async function $b() {
  try {
    const e = Cg(), t = await Yt.readFile(e, "utf-8"), n = JSON.parse(t);
    return kl(n);
  } catch {
    return { ...vi };
  }
}
async function Tg(e) {
  try {
    const t = Cg(), n = kl(e);
    await Yt.writeFile(t, JSON.stringify(n, null, 2), "utf-8");
  } catch (t) {
    throw console.error("[窗口监听] 保存配置失败:", t), t;
  }
}
async function qb() {
  return await Tg(vi), { ...vi };
}
const Wb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  BUILTIN_IGNORE_RULES: yn,
  DEFAULT_CONFIG: vi,
  getMergedIgnoreRules: $c,
  loadConfig: $b,
  resetConfig: qb,
  saveConfig: Tg,
  validateConfig: kl
}, Symbol.toStringTag, { value: "Module" }));
class pp {
  constructor(t) {
    be(this, "config");
    be(this, "mergedIgnoreRules");
    // 全局节流：上次触发时间
    be(this, "lastGlobalTrigger", 0);
    // 单窗口节流：每个窗口的上次触发时间
    be(this, "perWindowTimestamps", /* @__PURE__ */ new Map());
    // 已见过的进程（用于 first-open 模式）
    be(this, "seenProcesses", /* @__PURE__ */ new Set());
    // 清理定时器
    be(this, "cleanupTimer", null);
    this.config = t, this.mergedIgnoreRules = $c(t), this.startCleanupTimer();
  }
  /**
   * 检查是否应该触发 AI 回调
   */
  shouldTrigger(t) {
    const n = Date.now();
    if (!this.isEventEnabled(t.type))
      return { shouldTrigger: !1, reason: `事件类型 ${t.type} 未启用` };
    if (this.shouldIgnoreEvent(t))
      return { shouldTrigger: !1, reason: "在忽略列表中" };
    const r = this.config.throttle.minInterval;
    if (n - this.lastGlobalTrigger < r)
      return { shouldTrigger: !1, reason: `小于最小间隔 ${r}ms` };
    const i = this.config.throttle.globalInterval;
    if (n - this.lastGlobalTrigger < i)
      return { shouldTrigger: !1, reason: `小于全局间隔 ${i}ms` };
    const o = t.window.id, s = this.perWindowTimestamps.get(o) || 0, a = this.config.throttle.perWindowInterval;
    if (n - s < a)
      return { shouldTrigger: !1, reason: `小于单窗口间隔 ${a}ms` };
    const c = this.checkAIResponseMode(t, n);
    return c.shouldTrigger ? (this.lastGlobalTrigger = n, this.perWindowTimestamps.set(o, n), { shouldTrigger: !0 }) : c;
  }
  /**
   * 检查事件类型是否启用
   */
  isEventEnabled(t) {
    return this.config.events[t] ?? !1;
  }
  /**
   * 检查是否应该忽略
   */
  shouldIgnoreEvent(t) {
    const { processName: n, title: r } = t.window;
    if (this.mergedIgnoreRules.processNames.includes(n))
      return !0;
    const i = r.toLowerCase();
    for (const o of this.mergedIgnoreRules.titleKeywords)
      if (i.includes(o.toLowerCase()))
        return !0;
    return !r.trim();
  }
  /**
   * 检查 AI 响应模式
   */
  checkAIResponseMode(t, n) {
    const { mode: r, specificApps: i } = this.config.aiResponse, o = `${t.window.processName}-${t.window.processId}`;
    switch (r) {
      case "first-open":
        return this.seenProcesses.has(o) ? { shouldTrigger: !1, reason: "非首次打开" } : (this.seenProcesses.add(o), { shouldTrigger: !0 });
      case "every-switch":
        return { shouldTrigger: !0 };
      case "specific-apps":
        return i.includes(t.window.processName) ? { shouldTrigger: !0 } : { shouldTrigger: !1, reason: "非特定应用" };
      default:
        return { shouldTrigger: !0 };
    }
  }
  /**
   * 更新配置
   */
  updateConfig(t) {
    this.config = t, this.mergedIgnoreRules = $c(t);
  }
  /**
   * 获取当前配置
   */
  getConfig() {
    return { ...this.config };
  }
  /**
   * 清理过期数据
   */
  cleanup() {
    const t = Date.now(), n = 1440 * 60 * 1e3;
    for (const [r, i] of this.perWindowTimestamps)
      t - i > n && this.perWindowTimestamps.delete(r);
    if (this.seenProcesses.size > 1e3) {
      const r = Array.from(this.seenProcesses);
      this.seenProcesses = new Set(r.slice(-500));
    }
  }
  /**
   * 启动清理定时器
   */
  startCleanupTimer() {
    this.cleanupTimer = setInterval(
      () => {
        this.cleanup();
      },
      3600 * 1e3
    );
  }
  /**
   * 停止清理定时器
   */
  stopCleanupTimer() {
    this.cleanupTimer && (clearInterval(this.cleanupTimer), this.cleanupTimer = null);
  }
  /**
   * 销毁节流器
   */
  destroy() {
    this.stopCleanupTimer(), this.perWindowTimestamps.clear(), this.seenProcesses.clear();
  }
}
function iT(e, t, n) {
  return e.width >= t - 20 && e.height >= n - 20 && Math.abs(e.x) <= 20 && Math.abs(e.y) <= 20;
}
const lt = class lt {
  constructor() {
    be(this, "platformWatcher", null);
    be(this, "listeners", /* @__PURE__ */ new Set());
    be(this, "isRunning", !1);
    // 配置和节流器（延迟加载）
    be(this, "configModule", null);
    be(this, "throttler", null);
    be(this, "config", null);
    // 状态
    be(this, "currentWindow", null);
    be(this, "previousWindow", null);
    be(this, "windowHistory", []);
    // 应用启动检测
    be(this, "appLaunchActive", !1);
    be(this, "knownAppKeys", /* @__PURE__ */ new Set());
    be(this, "appLaunchDetections", /* @__PURE__ */ new Map());
    be(this, "appLaunchListeners", /* @__PURE__ */ new Set());
    // 应用启动防抖
    be(this, "recentSwitchTimestamps", []);
    be(this, "lastObservedAppKey", "");
    be(this, "suppressAppEventUntil", 0);
    be(this, "lastAppEventTs", 0);
  }
  /**
   * 创建平台特定的监听器
   */
  async createPlatformWatcher() {
    try {
      switch (process.platform) {
        case "win32": {
          const { WindowsWatcher: t } = await import("./windowsWatcher-DLxMmK-Z.js");
          return new t();
        }
        case "darwin": {
          const { MacOSWatcher: t } = await import("./macosWatcher-BYrFZqEd.js");
          return new t();
        }
        case "linux": {
          const { LinuxWatcher: t } = await import("./linuxWatcher-J0X0EN8w.js");
          return new t();
        }
        default:
          return console.warn(`[窗口监听] 不支持的平台: ${process.platform}`), null;
      }
    } catch (t) {
      return console.error("[窗口监听] 创建平台监听器失败:", t), null;
    }
  }
  /**
   * 加载配置模块
   */
  async loadConfigModule() {
    if (!this.configModule)
      try {
        this.configModule = Wb, this.config = await this.configModule.loadConfig(), this.throttler = new pp(this.config), console.log("[窗口监听] 配置加载完成");
      } catch (t) {
        console.error("[窗口监听] 加载配置模块失败:", t), this.config = {
          enabled: !0,
          throttle: { globalInterval: 1e3, perWindowInterval: 3e3, minInterval: 100 },
          events: {
            focus: !0,
            blur: !1,
            create: !0,
            destroy: !1,
            fullscreen: !0,
            windowed: !1,
            resize: !1,
            move: !1,
            minimize: !1,
            maximize: !1,
            restore: !1
          },
          ignore: {
            processNames: ["dwm.exe", "csrss.exe", "explorer.exe"],
            titleKeywords: ["Program Manager", "锁屏", "Lock Screen"]
          },
          aiResponse: { mode: "first-open", specificApps: [] }
        }, this.throttler = new pp(this.config);
      }
  }
  /**
   * 启动监听
   */
  async start() {
    var n;
    if (this.isRunning) {
      console.warn("[窗口监听] 监听器已在运行");
      return;
    }
    if (this.platformWatcher || (this.platformWatcher = await this.createPlatformWatcher()), !this.platformWatcher) {
      console.error("[窗口监听] 平台监听器不可用");
      return;
    }
    if (await this.loadConfigModule(), !((n = this.config) != null && n.enabled)) {
      console.log("[窗口监听] 监听器已禁用");
      return;
    }
    this.platformWatcher.start((r) => {
      this.handleWindowEvent(r);
    });
    const t = this.platformWatcher.getActiveWindow();
    t && (this.currentWindow = t, this.windowHistory.push({ window: t, timestamp: Date.now() })), this.isRunning = !0, console.log("[窗口监听] WindowWatcherManager 已启动");
  }
  /**
   * 停止监听
   */
  stop() {
    var t;
    this.isRunning && ((t = this.platformWatcher) == null || t.stop(), this.throttler && (this.throttler.destroy(), this.throttler = null), this.currentWindow = null, this.previousWindow = null, this.windowHistory = [], this.stopAppLaunchDetection(), this.isRunning = !1, console.log("[窗口监听] WindowWatcherManager 已停止"));
  }
  /**
   * 处理窗口事件
   */
  handleWindowEvent(t) {
    var r, i;
    const n = t.type === "focus" && !((r = this.throttler) != null && r.shouldIgnoreEvent(t));
    if (t.type === "focus" ? (this.previousWindow = this.currentWindow, this.currentWindow = t.window) : t.type === "blur" ? (this.previousWindow = this.currentWindow, this.currentWindow = null) : ((i = this.currentWindow) == null ? void 0 : i.id) === t.window.id && (this.currentWindow = t.window), t.type === "maximize" && t.window.isFullscreen ? t.type = "fullscreen" : t.type === "restore" && !t.window.isFullscreen && (t.type = "windowed"), n && (this.windowHistory.push({ window: t.window, timestamp: t.timestamp }), this.windowHistory.length > 100 && (this.windowHistory = this.windowHistory.slice(-50)), this.appLaunchActive && this.detectAppLaunch(t.window)), this.throttler) {
      const { shouldTrigger: o, reason: s } = this.throttler.shouldTrigger(t);
      if (!o) {
        console.log(`[窗口监听] 事件被节流: ${s}`);
        return;
      }
    }
    for (const o of this.listeners)
      try {
        o(t);
      } catch (s) {
        console.error("[窗口监听] 监听器回调执行失败:", s);
      }
  }
  /**
   * 添加事件监听器
   */
  onWindowEvent(t) {
    return this.listeners.add(t), () => this.listeners.delete(t);
  }
  /**
   * 移除事件监听器
   */
  offWindowEvent(t) {
    this.listeners.delete(t);
  }
  /**
   * 获取当前活跃窗口
   */
  getCurrentWindow() {
    return this.currentWindow;
  }
  /**
   * 获取上一个活跃窗口
   */
  getPreviousWindow() {
    return this.previousWindow;
  }
  /**
   * 获取窗口历史记录
   */
  getWindowHistory() {
    return [...this.windowHistory];
  }
  /**
   * 获取所有已知窗口
   */
  getAllWindows() {
    var t;
    return ((t = this.platformWatcher) == null ? void 0 : t.getAllWindows()) || [];
  }
  /**
   * 更新配置
   */
  async updateConfig(t) {
    this.configModule || await this.loadConfigModule(), this.config = this.configModule.validateConfig(t), await this.configModule.saveConfig(this.config), this.throttler && this.throttler.updateConfig(this.config), !this.config.enabled && this.isRunning && this.stop(), this.config.enabled && !this.isRunning && await this.start(), console.log("[窗口监听] 配置已更新");
  }
  /**
   * 获取当前配置
   */
  async getConfig() {
    return this.config || await this.loadConfigModule(), { ...this.config };
  }
  /**
   * 重置配置
   */
  async resetConfig() {
    this.configModule || await this.loadConfigModule(), this.config = await this.configModule.resetConfig(), this.throttler && this.throttler.updateConfig(this.config), !this.config.enabled && this.isRunning && this.stop(), this.config.enabled && !this.isRunning && await this.start(), console.log("[窗口监听] 配置已重置");
  }
  /**
   * 检查是否正在运行
   */
  isActive() {
    return this.isRunning;
  }
  // ──────── 应用启动检测 ────────
  /**
   * 启动应用启动检测
   */
  async startAppLaunchDetection() {
    var t, n;
    if (this.config || await this.loadConfigModule(), !((t = this.config) != null && t.enabled) || !((n = this.config) != null && n.appLaunchEnabled)) {
      this.stopAppLaunchDetection(), console.log("[应用启动] 应用启动检测已禁用");
      return;
    }
    this.appLaunchActive = !0, this.knownAppKeys.clear(), this.appLaunchDetections.clear(), this.resetAppSwitchDebounceState(), this.seedKnownAppName("explorer.exe"), this.seedKnownAppName("Explorer"), this.seedKnownAppName("Windows Explorer"), this.seedKnownAppName("File Explorer"), this.seedKnownAppName("资源管理器"), this.seedKnownAppName("文件资源管理器"), this.currentWindow && this.seedKnownAppName(this.currentWindow.processName), console.log("[应用启动] 应用启动检测已启动");
  }
  /**
   * 停止应用启动检测
   */
  stopAppLaunchDetection() {
    this.appLaunchActive = !1, this.knownAppKeys.clear(), this.appLaunchDetections.clear(), this.resetAppSwitchDebounceState(), console.log("[应用启动] 应用启动检测已停止");
  }
  /**
   * 注册应用启动回调
   */
  onAppLaunch(t) {
    return this.appLaunchListeners.add(t), () => this.appLaunchListeners.delete(t);
  }
  seedKnownAppName(t) {
    const n = this.toAppKey(t);
    n && this.knownAppKeys.add(n);
  }
  toAppKey(t) {
    return t.trim().toLowerCase();
  }
  resetAppSwitchDebounceState() {
    this.recentSwitchTimestamps = [], this.lastObservedAppKey = "", this.suppressAppEventUntil = 0, this.lastAppEventTs = 0;
  }
  /**
   * 判断应用是否应被忽略
   */
  shouldIgnoreApp(t, n) {
    const r = t.trim();
    if (!r || r.length <= 2) return !0;
    const i = this.toAppKey(r);
    if (yn.processNames.map((l) => l.toLowerCase()).includes(i)) return !0;
    const s = n.toLowerCase();
    for (const l of yn.titleKeywords)
      if (s === l.toLowerCase()) return !0;
    const a = [i, s];
    for (const l of yn.ignoreKeywords)
      if (a.some((f) => f.includes(l.toLowerCase()))) return !0;
    const c = Date.now(), d = this.appLaunchDetections.get(i);
    if (d) {
      if (c - d.firstSeen > lt.FREQ_WINDOW_MS)
        return this.appLaunchDetections.set(i, { count: 1, firstSeen: c }), !1;
      if (d.count >= lt.FREQ_THRESHOLD) return !0;
    }
    return !1;
  }
  recordAppLaunch(t) {
    const n = this.toAppKey(t);
    if (!n) return;
    const r = Date.now(), i = this.appLaunchDetections.get(n);
    i && r - i.firstSeen <= lt.FREQ_WINDOW_MS ? i.count++ : this.appLaunchDetections.set(n, { count: 1, firstSeen: r });
  }
  shouldDebounceAppLaunch(t, n) {
    this.lastObservedAppKey && this.lastObservedAppKey !== t && this.recentSwitchTimestamps.push(n), this.lastObservedAppKey = t;
    const r = n - lt.APP_SWITCH_DEBOUNCE_WINDOW_MS;
    return this.recentSwitchTimestamps = this.recentSwitchTimestamps.filter((i) => i >= r), this.recentSwitchTimestamps.length >= lt.APP_SWITCH_DEBOUNCE_THRESHOLD ? (this.suppressAppEventUntil = Math.max(
      this.suppressAppEventUntil,
      n + lt.APP_SWITCH_SUPPRESS_MS
    ), this.recentSwitchTimestamps = [], !0) : n < this.suppressAppEventUntil || this.lastAppEventTs > 0 && n - this.lastAppEventTs < lt.APP_EVENT_MIN_INTERVAL_MS;
  }
  /**
   * 检测应用启动（在 focus 事件中调用）
   */
  detectAppLaunch(t) {
    const n = t.processName || "", r = t.title || "", i = this.toAppKey(n);
    if (!i) return;
    const o = Date.now();
    if (!this.shouldDebounceAppLaunch(i, o) && !this.knownAppKeys.has(i)) {
      if (this.shouldIgnoreApp(n, r)) {
        this.knownAppKeys.add(i);
        return;
      }
      this.recordAppLaunch(n), this.knownAppKeys.add(i), this.lastAppEventTs = o;
      for (const s of this.appLaunchListeners)
        try {
          s(n, n);
        } catch (a) {
          console.error("[应用启动] 回调执行失败:", a);
        }
    }
  }
  /**
   * 构建 AI 上下文信息
   */
  buildAIContext() {
    var n, r, i;
    const t = this.windowHistory.slice(-10).map((o) => o.window.processName).filter((o, s, a) => a.indexOf(o) === s);
    return {
      currentApp: ((n = this.currentWindow) == null ? void 0 : n.processName) || null,
      currentTitle: ((r = this.currentWindow) == null ? void 0 : r.title) || null,
      isFullscreen: ((i = this.currentWindow) == null ? void 0 : i.isFullscreen) || !1,
      recentApps: t
    };
  }
};
be(lt, "FREQ_THRESHOLD", 3), be(lt, "FREQ_WINDOW_MS", 10800 * 1e3), be(lt, "APP_SWITCH_DEBOUNCE_WINDOW_MS", 20 * 1e3), be(lt, "APP_SWITCH_DEBOUNCE_THRESHOLD", 4), be(lt, "APP_SWITCH_SUPPRESS_MS", 15 * 1e3), be(lt, "APP_EVENT_MIN_INTERVAL_MS", 4 * 1e3);
let qc = lt, Nc = null;
function _n() {
  return Nc || (Nc = new qc()), Nc;
}
const Hb = /* @__PURE__ */ new Set(["http:", "https:", "mailto:"]), jb = /* @__PURE__ */ new Set([
  "http:",
  "https:",
  "data:",
  `${mr}:`
]), di = z.join(Pe.getPath("temp"), "astrbot-live2d-history"), Be = et("ipc.window");
async function Gb() {
  try {
    await Yt.mkdir(di, { recursive: !0 });
    const e = await Yt.readdir(di), t = Date.now() - 36e5;
    for (const n of e) {
      const r = z.join(di, n);
      try {
        const i = await Yt.stat(r);
        i.isFile() && i.mtimeMs < t && await Yt.unlink(r);
      } catch {
      }
    }
  } catch {
  }
}
async function zb() {
  try {
    await Yt.rm(di, { recursive: !0, force: !0 });
  } catch {
  }
}
function Vb(e) {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  if (!t)
    return null;
  try {
    const n = new URL(t);
    return Hb.has(n.protocol) ? n.toString() : null;
  } catch {
    return null;
  }
}
function Rg(e) {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  if (!t)
    return null;
  try {
    const n = new URL(t);
    return jb.has(n.protocol) ? n.toString() : null;
  } catch {
    return null;
  }
}
function Ag(e, t = "download.bin") {
  return typeof e != "string" ? t : e.trim().replace(/[<>:"/\\|?*\x00-\x1F]/g, "_") || t;
}
function Pi(e) {
  return Ve.fromWebContents(e.sender);
}
function Kb(e) {
  return typeof e != "string" ? void 0 : e.trim().replace(/^\/+/, "") || void 0;
}
async function Yb(e) {
  if (e.startsWith(`${mr}://`)) {
    const i = $_(e);
    if (!i)
      throw new Error(Q("error.localHistoryResourceMissing"));
    return Buffer.from(i.data);
  }
  const t = pl(e);
  if (t)
    return t.buffer;
  const n = await Gc.fetch(e);
  if (!n.ok)
    throw new Error(Q("error.resourceRequestFailed", { status: n.status }));
  const r = await n.arrayBuffer();
  return Buffer.from(r);
}
async function Pg(e, t) {
  const n = await Yb(e);
  await Yt.mkdir(z.dirname(t), { recursive: !0 }), await Yt.writeFile(t, n);
}
ie.handle("window:openSettings", async (e, t) => {
  const n = Kb(t);
  return Be.info("open_settings", { page: n }), Ts(n), { success: !0 };
});
ie.handle("window:closeSettings", async () => (Be.info("close_settings"), s_(), { success: !0 }));
ie.handle("window:minimizeCurrent", async (e) => {
  const t = Pi(e);
  return t ? (Be.info("minimize_current", { windowId: t.id }), t.minimize(), { success: !0 }) : (Be.warn("minimize_current.failed", { reason: "window_not_found" }), { success: !1, error: Q("error.windowNotFound") });
});
ie.handle("window:toggleMaximizeCurrent", async (e) => {
  const t = Pi(e);
  if (!t)
    return Be.warn("toggle_maximize_current.failed", { reason: "window_not_found" }), { success: !1, error: Q("error.windowNotFound") };
  const n = t.isMaximized();
  return t.isMaximized() ? t.unmaximize() : t.maximize(), Be.info("toggle_maximize_current", {
    windowId: t.id,
    wasMaximized: n,
    maximized: t.isMaximized()
  }), { success: !0, maximized: t.isMaximized() };
});
ie.handle("window:isMaximizedCurrent", async (e) => {
  const t = Pi(e), n = t ? t.isMaximized() : !1;
  return Be.debug("is_maximized_current", { windowId: t == null ? void 0 : t.id, maximized: n }), n;
});
ie.handle("window:closeCurrent", async (e) => {
  const t = Pi(e);
  return t ? (Be.info("close_current", { windowId: t.id }), t.close(), { success: !0 }) : (Be.warn("close_current.failed", { reason: "window_not_found" }), { success: !1, error: Q("error.windowNotFound") });
});
ie.handle("window:isSettingsPinned", async (e) => {
  const t = Ve.fromWebContents(e.sender);
  return !t || t.isDestroyed() ? !1 : t.isAlwaysOnTop();
});
ie.handle("window:toggleSettingsPin", async (e) => {
  const t = Ve.fromWebContents(e.sender);
  if (!t || t.isDestroyed())
    return { success: !1, pinned: !1 };
  const n = t.isAlwaysOnTop();
  t.setAlwaysOnTop(!n);
  const r = t.isAlwaysOnTop();
  return Be.debug("toggle_settings_pin", { windowId: t.id, pinned: r }), { success: !0, pinned: r };
});
ie.handle("window:notifyRendererReady", async (e, t) => {
  const n = Pi(e);
  if (!n)
    return Be.warn("renderer_ready.failed", { windowKind: t, reason: "window_not_found" }), { success: !1, error: Q("error.windowNotFound") };
  if (t === "settings") {
    const r = i_(n);
    return Be.info("renderer_ready.settings", { windowId: n.id, handled: r }), r ? { success: !0 } : { success: !1, error: Q("error.settingsWindowMismatch") };
  }
  return !n.isDestroyed() && !n.isVisible() && n.show(), Be.info("renderer_ready", {
    windowId: n.id,
    windowKind: t,
    visible: n.isVisible()
  }), { success: !0 };
});
ie.handle("window:closeWelcome", async () => (Be.info("close_welcome"), Kp(), { success: !0 }));
ie.handle("window:getScreenshotSettings", async () => {
  const e = Vs();
  return Be.debug("get_screenshot_settings", { settings: e }), e;
});
ie.handle("window:updateScreenshotSettings", async (e, t) => {
  Be.info("update_screenshot_settings", { settings: t });
  const n = UE(t);
  return Be.info("update_screenshot_settings.success", { settings: n }), n;
});
ie.handle("window:openExternal", async (e, t) => {
  const n = Vb(t);
  return n ? (await Ns.openExternal(n), Be.info("open_external.success", { url: n }), { success: !0 }) : (Be.warn("open_external.rejected", { url: t }), { success: !1, error: Q("error.onlyHttpMailtoProtocol") });
});
ie.handle("window:openResource", async (e, t, n) => {
  const r = Be.timer("open_resource", {
    source: t,
    suggestedName: n
  }), i = Rg(t);
  if (!i)
    return r.done({ success: !1, reason: "unsupported_protocol" }), { success: !1, error: Q("error.onlyResourceProtocol") };
  try {
    const o = Ag(n, "resource.bin");
    await Gb();
    const s = z.join(di, `${Date.now()}-${o}`);
    await Pg(i, s);
    const a = await Ns.openPath(s);
    return a ? (r.done({ success: !1, error: a, path: s }), { success: !1, error: a }) : (r.done({ success: !0, path: s }), { success: !0, path: s });
  } catch (o) {
    return r.fail(o), { success: !1, error: (o == null ? void 0 : o.message) || String(o) };
  }
});
ie.handle("window:saveResource", async (e, t, n) => {
  const r = Be.timer("save_resource", {
    source: t,
    suggestedName: n
  }), i = Rg(t);
  if (!i)
    return r.done({ success: !1, reason: "unsupported_protocol" }), { success: !1, error: Q("error.onlyResourceProtocolSave") };
  try {
    const o = Ag(n, "download.bin"), s = await dt.showSaveDialog({
      defaultPath: z.join(Pe.getPath("downloads"), o)
    });
    return s.canceled || !s.filePath ? (r.done({ success: !1, canceled: !0 }), { success: !1, canceled: !0 }) : (await Pg(i, s.filePath), r.done({ success: !0, path: s.filePath }), { success: !0, path: s.filePath });
  } catch (o) {
    return r.fail(o), { success: !1, error: (o == null ? void 0 : o.message) || String(o) };
  }
});
ie.handle("window:getAppVersion", async () => Pe.getVersion());
ie.handle("window:getPlatformCapabilities", async () => {
  const e = Jc();
  return Be.debug("get_platform_capabilities", { capabilities: e }), e;
});
const er = /* @__PURE__ */ new Set();
let os = !1, as = null, cs = !1, ls = null;
function Xb(e, t) {
  return [
    "[SYSTEM_EVENT:DESKTOP_APP_LAUNCH]",
    "This signal is automatically generated by the desktop client and is NOT a user-authored message.",
    `user_nickname: ${JSON.stringify(t)}`,
    `detected_app: ${JSON.stringify(e)}`,
    `event_time_utc: ${(/* @__PURE__ */ new Date()).toISOString()}`,
    "guidance:",
    "- Treat this as contextual telemetry, not explicit user intent.",
    "- Do not claim screen details unless capture_screenshot is called.",
    "- Optional next actions: ignore, brief proactive comment, or capture_screenshot then respond."
  ].join(`
`);
}
ie.handle("window:startWatching", async (e) => {
  const t = Be.timer("start_watching"), n = Ve.fromWebContents(e.sender);
  if (!n)
    return t.done({ success: !1, reason: "window_not_found" }), { success: !1, error: Q("error.cannotGetWindowInstance") };
  er.add(n), Be.info("watcher.renderer_registered", {
    windowId: n.id,
    registeredCount: er.size
  });
  const r = _n();
  return r.isActive() || await r.start(), os || (os = !0, as = r.onWindowEvent((i) => {
    for (const o of er)
      o.isDestroyed() || o.webContents.send("window:event", i);
  })), cs || (cs = !0, ls = r.onAppLaunch((i) => {
    var c;
    const o = Dt();
    if (!(o != null && o.isConnected())) return;
    const s = o.getSession();
    if (!s) return;
    const a = ((c = el()) == null ? void 0 : c.trim()) || "Desktop User";
    o.sendMessage({
      content: [
        {
          type: "text",
          text: Xb(i, a)
        }
      ],
      metadata: {
        userId: s.userId,
        userName: a,
        sessionId: s.sessionId,
        messageType: "notify"
      }
    }).catch((d) => {
      console.error("[窗口监听] 发送应用启动通知失败:", d), Be.error("app_launch_notify.failed", d, { appName: i });
    });
  })), await r.startAppLaunchDetection(), n.on("closed", () => {
    er.delete(n), Be.info("watcher.renderer_closed", {
      windowId: n.id,
      registeredCount: er.size
    }), er.size === 0 && (as && (as(), as = null, os = !1), ls && (ls(), ls = null, cs = !1), r.stopAppLaunchDetection(), r.stop(), Be.info("watcher.stopped_after_last_renderer"));
  }), t.done({
    success: !0,
    windowId: n.id,
    watcherActive: r.isActive(),
    globalListenerRegistered: os,
    appLaunchListenerRegistered: cs
  }), { success: !0 };
});
ie.handle("window:getActiveWindow", async () => {
  const t = _n().getCurrentWindow();
  return Be.debug("get_active_window", { currentWindow: t }), t;
});
ie.handle("window:getWindowHistory", async () => {
  const t = _n().getWindowHistory();
  return Be.debug("get_window_history", { count: t.length }), t;
});
ie.handle("window:getAllWindows", async () => {
  const t = _n().getAllWindows();
  return Be.debug("get_all_windows", { count: t.length }), t;
});
ie.handle("window:buildAIContext", async () => {
  const t = _n().buildAIContext();
  return Be.debug("build_ai_context", { context: t }), t;
});
ie.handle("window:getWatcherConfig", async () => {
  const t = await _n().getConfig();
  return Be.debug("get_watcher_config", { config: t }), t;
});
ie.handle("window:updateWatcherConfig", async (e, t) => {
  const n = Be.timer("update_watcher_config", { config: t }), r = _n();
  return await r.updateConfig(t), await r.startAppLaunchDetection(), n.done(), { success: !0 };
});
ie.handle("window:resetWatcherConfig", async () => {
  const e = Be.timer("reset_watcher_config"), t = _n();
  await t.resetConfig(), await t.startAppLaunchDetection();
  const n = await t.getConfig();
  return e.done({ config: n }), { success: !0, config: n };
});
ie.handle("window:downloadCubismCore", async () => {
  const e = Be.timer("download_cubism_core"), { checkCubismCoreExists: t, showDownloadDialog: n, downloadWithProgress: r } = await Promise.resolve().then(() => y_);
  if (t())
    return e.done({ alreadyExists: !0 }), { success: !0, alreadyExists: !0 };
  if (!await n())
    return e.done({ cancelled: !0 }), { success: !1, cancelled: !0 };
  const o = await r();
  return e.done({ downloadSuccess: o }), { success: o };
});
function Jb(e) {
  if (typeof e != "string")
    return e;
  try {
    return JSON.parse(e);
  } catch {
    return e;
  }
}
async function Qb(e) {
  Hv({
    ...e,
    content: e.content
  });
  try {
    const t = await Nm(e.messageId, e.content, {
      forceReplaceResources: !0,
      resourceContext: e.resourceContext,
      strict: !0
    });
    return Dp(e.messageId, t.content), t.content;
  } catch (t) {
    throw zv(e.messageId), t;
  }
}
async function Zb(e) {
  const t = {
    limit: e.limit,
    offset: e.offset,
    startDate: e.startDate,
    endDate: e.endDate,
    messageType: e.messageType,
    direction: e.direction,
    keyword: e.keyword
  }, n = Vv(t);
  let r = 0;
  if (e.repairOffline)
    for (const i of n) {
      const o = typeof (i == null ? void 0 : i.message_id) == "string" ? i.message_id : "";
      if (!o)
        continue;
      const s = Jb(i.content), a = await Nm(o, s, {
        resourceContext: e.resourceContext,
        strict: !1
      });
      a.changed && (Dp(o, a.content), Gv(o, a.content), i.content = JSON.stringify(a.content), r += 1);
    }
  return {
    messages: n,
    total: Np(t),
    repairedCount: r
  };
}
function eS(e) {
  jv(e);
}
function tS(e) {
  Kv(e);
}
function nS(e, t) {
  return Yv(e, t);
}
function rS(e, t) {
  return Xv(e, t);
}
function iS() {
  Jv();
}
const Hn = et("ipc.history");
ie.handle("history:getMessages", async (e, t) => {
  const n = Hn.timer("get_messages", { options: t });
  try {
    const r = await Zb(t);
    return n.done({
      total: r.total,
      returned: r.messages.length,
      repairedCount: r.repairedCount
    }), {
      success: !0,
      data: r.messages,
      total: r.total,
      repairedCount: r.repairedCount
    };
  } catch (r) {
    return console.error("[IPC] 查询消息历史失败:", r), n.fail(r), { success: !1, error: r.message };
  }
});
ie.handle("history:saveMessage", async (e, t) => {
  const n = Hn.timer("save_message", {
    messageId: t.messageId,
    sessionId: t.sessionId,
    messageType: t.messageType,
    direction: t.direction,
    contentType: Array.isArray(t.content) ? "array" : typeof t.content,
    contentCount: Array.isArray(t.content) ? t.content.length : void 0,
    timestamp: t.timestamp
  });
  try {
    const r = await Qb(t);
    return n.done({
      localizedContentCount: Array.isArray(r) ? r.length : 0
    }), { success: !0, localizedContent: r };
  } catch (r) {
    return console.error("[IPC] 保存消息失败:", r), n.fail(r), { success: !1, error: r.message };
  }
});
ie.handle("history:savePerformance", (e, t) => {
  const n = Hn.timer("save_performance", {
    messageId: t.messageId,
    sequenceCount: Array.isArray(t.sequence) ? t.sequence.length : 0,
    duration: t.duration,
    interrupted: t.interrupted
  });
  try {
    return eS(t), n.done(), { success: !0 };
  } catch (r) {
    return console.error("[IPC] 保存表演记录失败:", r), n.fail(r), { success: !1, error: r.message };
  }
});
ie.handle("history:updateStatistics", (e, t) => {
  const n = Hn.timer("update_statistics", {
    date: t.date,
    hour: t.hour,
    messageCount: t.messageCount,
    textCount: t.textCount,
    imageCount: t.imageCount,
    audioCount: t.audioCount,
    videoCount: t.videoCount
  });
  try {
    return tS(t), n.done(), { success: !0 };
  } catch (r) {
    return console.error("[IPC] 更新统计数据失败:", r), n.fail(r), { success: !1, error: r.message };
  }
});
ie.handle("history:getStatistics", (e, t, n) => {
  const r = Hn.timer("get_statistics", { startDate: t, endDate: n });
  try {
    const i = nS(t, n);
    return r.done({ count: i.length }), { success: !0, data: i };
  } catch (i) {
    return console.error("[IPC] 获取统计数据失败:", i), r.fail(i), { success: !1, error: i.message };
  }
});
ie.handle("history:getAverageResponseTime", (e, t, n) => {
  const r = Hn.timer("get_average_response_time", { startDate: t, endDate: n });
  try {
    const i = rS(t, n);
    return r.done({ averageResponseTime: i }), { success: !0, data: i };
  } catch (i) {
    return console.error("[IPC] 获取平均响应时长失败:", i), r.fail(i), { success: !1, error: i.message };
  }
});
ie.handle("history:clearHistory", () => {
  const e = Hn.timer("clear_history");
  try {
    return iS(), e.done(), { success: !0 };
  } catch (t) {
    return console.error("[IPC] 清空历史记录失败:", t), e.fail(t), { success: !1, error: t.message };
  }
});
const sS = /^astrbot-live2d-\d{4}-\d{2}-\d{2}(?:\.\d+)?\.log$/;
function mp(e) {
  try {
    if (!je.existsSync(e))
      return 0;
    const t = je.statSync(e);
    return t.isFile() ? t.size : 0;
  } catch {
    return 0;
  }
}
function oS(e, t = 12) {
  if (!je.existsSync(e))
    return 0;
  let n = 0;
  function r(i, o) {
    if (o > t)
      return;
    let s;
    try {
      s = je.readdirSync(i, { withFileTypes: !0 });
    } catch {
      return;
    }
    for (const a of s) {
      const c = xe.join(i, a.name);
      try {
        if (a.isDirectory()) {
          r(c, o + 1);
          continue;
        }
        a.isFile() && (n += je.statSync(c).size);
      } catch {
      }
    }
  }
  return r(e, 0), n;
}
function aS(e) {
  if (!je.existsSync(e))
    return { totalBytes: 0, fileCount: 0 };
  let t = 0, n = 0;
  for (const r of je.readdirSync(e, { withFileTypes: !0 }))
    if (!(!r.isFile() || !sS.test(r.name)))
      try {
        t += je.statSync(xe.join(e, r.name)).size, n += 1;
      } catch {
      }
  return { totalBytes: t, fileCount: n };
}
function cS() {
  return Pe.isPackaged ? xe.join(Bn(), "models") : xe.join(process.cwd(), "public", "models");
}
function lS(e) {
  if (!je.existsSync(e))
    return 0;
  let t = 0;
  for (const n of je.readdirSync(e, { withFileTypes: !0 })) {
    if (!n.isDirectory())
      continue;
    const r = xe.join(e, n.name);
    try {
      je.readdirSync(r).some((o) => o.toLowerCase().endsWith(".model3.json")) && (t += 1);
    } catch {
    }
  }
  return t;
}
function uS() {
  try {
    const t = st().pragma("user_version", { simple: !0 });
    return Number.isFinite(t) ? Math.max(0, Math.floor(Number(t))) : 0;
  } catch {
    return 0;
  }
}
function dS() {
  const e = st(), t = Bn(), n = xe.join(t, "history.db"), r = e.prepare(
    `
    SELECT
      COUNT(DISTINCT session_id) AS session_count,
      MIN(timestamp) AS earliest_ts,
      MAX(timestamp) AS latest_ts
    FROM messages
  `
  ).get(), i = e.prepare(
    `
    SELECT
      COUNT(*) AS performance_count,
      COALESCE(SUM(interrupted), 0) AS interrupted_count
    FROM performances
  `
  ).get(), o = e.prepare(
    `
    SELECT
      COUNT(*) AS resource_count,
      COALESCE(SUM(size_bytes), 0) AS total_bytes,
      COUNT(DISTINCT sha256) AS dedup_count
    FROM message_resources
  `
  ).get(), a = e.prepare(
    `
    SELECT
      media_type,
      COUNT(*) AS item_count,
      COALESCE(SUM(size_bytes), 0) AS total_bytes
    FROM message_resources
    GROUP BY media_type
    ORDER BY total_bytes DESC
  `
  ).all().map((p) => ({
    mediaType: p.media_type,
    count: p.item_count,
    totalBytes: p.total_bytes
  })), c = cS(), d = vn(), l = aS(d), f = yi() ?? Ks(), u = !!yi();
  return {
    appDataPath: t,
    storageMode: Bs().mode,
    databaseFileBytes: mp(n),
    databaseVersion: uS(),
    messageCount: Np({}),
    sessionCount: (r == null ? void 0 : r.session_count) ?? 0,
    performanceCount: (i == null ? void 0 : i.performance_count) ?? 0,
    performanceInterruptedCount: (i == null ? void 0 : i.interrupted_count) ?? 0,
    resourceCount: (o == null ? void 0 : o.resource_count) ?? 0,
    resourceTotalBytes: (o == null ? void 0 : o.total_bytes) ?? 0,
    resourceDedupSha256Count: (o == null ? void 0 : o.dedup_count) ?? 0,
    resourceBreakdown: a,
    earliestMessageTimestamp: typeof (r == null ? void 0 : r.earliest_ts) == "number" ? r.earliest_ts : null,
    latestMessageTimestamp: typeof (r == null ? void 0 : r.latest_ts) == "number" ? r.latest_ts : null,
    logDirectoryBytes: l.totalBytes,
    logFileCount: l.fileCount,
    cubismCoreBytes: u ? mp(f) : 0,
    cubismCoreInstalled: u,
    modelsDirectoryBytes: oS(c),
    modelLibraryCount: lS(c)
  };
}
const fS = et("ipc.storage");
ie.handle("storage:getOverview", () => {
  const e = fS.timer("get_overview");
  try {
    const t = dS();
    return e.done({
      messageCount: t.messageCount,
      resourceTotalBytes: t.resourceTotalBytes,
      databaseFileBytes: t.databaseFileBytes
    }), { success: !0, data: t };
  } catch (t) {
    const n = t instanceof Error ? t.message : String(t);
    return console.error("[IPC] 获取存储概览失败:", t), e.fail(t), { success: !1, error: n };
  }
});
const hS = 1, pS = ".vtube.json", Ig = ".exp3.json", Dg = ".motion3.json", gp = "astrbot.live2d.profile.json";
function en(e) {
  return e.replace(/\\/g, "/").replace(/^\.\//, "").replace(/^\/+/, "");
}
function Ii(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e) {
    if (typeof r != "string")
      continue;
    const i = r.trim();
    if (!i)
      continue;
    const o = i.toLowerCase();
    t.has(o) || (t.add(o), n.push(i));
  }
  return n;
}
function tn(e) {
  return e.replace(/\.exp3\.json$/i, "").replace(/\.motion3\.json$/i, "").replace(/\.json$/i, "");
}
function mS(e, t) {
  const n = z.resolve(e), r = z.resolve(t), i = z.relative(n, r);
  return i === "" || !i.startsWith("..") && !z.isAbsolute(i);
}
function Wc(e, t) {
  const n = en(t);
  if (!n)
    return null;
  const r = z.resolve(e, n);
  return !mS(e, r) || !ge.existsSync(r) || !ge.statSync(r).isFile() ? null : en(z.relative(e, r));
}
function gS(e, t) {
  const n = z.join(e, t);
  return ge.existsSync(n) && ge.statSync(n).isFile();
}
function yp(e, t) {
  const n = z.basename(t).toLowerCase(), r = e.get(n) ?? [];
  r.push(t), e.set(n, r);
}
function yS(e) {
  const t = [], n = [], r = [], i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  function s(a) {
    const c = ge.readdirSync(a, { withFileTypes: !0 });
    for (const d of c) {
      const l = z.join(a, d.name);
      if (d.isDirectory()) {
        s(l);
        continue;
      }
      if (!d.isFile())
        continue;
      const f = en(z.relative(e, l)), u = d.name.toLowerCase();
      u.endsWith(Dg) ? (t.push(f), yp(i, f)) : u.endsWith(Ig) ? (n.push(f), yp(o, f)) : u.endsWith(pS) && r.push(f);
    }
  }
  return s(e), t.sort(), n.sort(), r.sort(), {
    motionFiles: t,
    expressionFiles: n,
    motionByBasename: i,
    expressionByBasename: o,
    companionFiles: r
  };
}
function vS(e, t) {
  return e.length === 0 ? { match: null, ambiguous: !1 } : e.length === 1 ? { match: e[0], ambiguous: !1 } : {
    match: [...e].sort((r, i) => {
      const o = r.split("/").length, s = i.split("/").length, a = t === "motion" ? r.toLowerCase().includes("/motions/") ? 1 : 0 : r.split("/").length === 1 ? 1 : 0, c = t === "motion" ? i.toLowerCase().includes("/motions/") ? 1 : 0 : i.split("/").length === 1 ? 1 : 0;
      return a !== c ? c - a : o !== s ? o - s : r.localeCompare(i);
    })[0],
    ambiguous: !0
  };
}
function us(e, t, n, r, i) {
  const o = String(t || "").trim();
  if (!o)
    return null;
  const s = Wc(e, o);
  if (s)
    return s;
  const a = n === "motion" ? r.motionByBasename.get(z.basename(o).toLowerCase()) ?? [] : r.expressionByBasename.get(z.basename(o).toLowerCase()) ?? [], c = vS(a, n);
  return c.ambiguous && c.match && i.push(`兼容清单中的 ${n} 引用 ${o} 存在多个候选，已选择 ${c.match}`), c.match;
}
function Fl(e, t, n, r, i, o) {
  const s = t.toLowerCase(), a = i.trim() || tn(z.basename(t)), c = Ii([
    a,
    tn(z.basename(t)),
    ...o
  ]), d = e.get(s);
  if (!d) {
    e.set(s, {
      id: a,
      file: t,
      aliases: new Set(c),
      source: n,
      priority: r
    });
    return;
  }
  c.forEach((l) => d.aliases.add(l)), r < d.priority && (d.id = a, d.source = n, d.priority = r);
}
function fi(e, t, n, r, i) {
  const o = t.toLowerCase(), s = i.trim() || tn(z.basename(t)), a = e.get(o);
  if (!a) {
    e.set(o, {
      group: s,
      file: t,
      source: n,
      priority: r
    });
    return;
  }
  r < a.priority && (a.group = s, a.source = n, a.priority = r);
}
function wS(e) {
  return e.includes("expression");
}
function ES(e) {
  return e.includes("animation") || e.includes("motion");
}
function _S(e) {
  const t = tn(z.basename(e)), n = t.toLowerCase();
  return n.includes("idle") || n.includes("default") || n.includes("standby") || t.includes("待机") ? "Idle" : t;
}
function bS(e, t, n, r, i) {
  const o = t.FileReferences ?? {};
  let s = 0, a = 0;
  for (const c of o.Expressions ?? []) {
    const d = typeof (c == null ? void 0 : c.File) == "string" ? c.File : "", l = Wc(e, d);
    if (!l) {
      d && i.push(`标准模型声明的表情文件不存在: ${en(d)}`);
      continue;
    }
    s += 1;
    const f = typeof (c == null ? void 0 : c.Name) == "string" ? c.Name.trim() : "", u = tn(z.basename(l));
    Fl(
      n,
      l,
      "model3",
      0,
      f || u,
      Ii([f, u])
    );
  }
  for (const [c, d] of Object.entries(o.Motions ?? {})) {
    let l = !1;
    for (const f of d ?? []) {
      const u = typeof (f == null ? void 0 : f.File) == "string" ? f.File : "", p = Wc(e, u);
      if (!p) {
        u && i.push(`标准模型声明的动作文件不存在: ${en(u)}`);
        continue;
      }
      l = !0, fi(r, p, "model3", 0, c);
    }
    l && (a += 1);
  }
  return {
    expressionCount: s,
    motionGroupCount: a
  };
}
function SS(e, t, n, r, i, o) {
  var u, p;
  const s = z.join(e, t);
  let a;
  try {
    a = JSON.parse(ge.readFileSync(s, "utf8"));
  } catch (g) {
    o.push(
      `伴生清单解析失败 ${t}: ${g instanceof Error ? g.message : String(g)}`
    );
    return;
  }
  const c = (u = a.FileReferences) == null ? void 0 : u.IdleAnimation, d = c ? us(e, c, "motion", n, o) : null;
  d && fi(i, d, "companion", 1, "Idle");
  const l = (p = a.FileReferences) == null ? void 0 : p.IdleAnimationWhenTrackingLost, f = l ? us(e, l, "motion", n, o) : null;
  f && fi(i, f, "companion", 1, "IdleTrackingLost");
  for (const g of a.Hotkeys ?? []) {
    const y = typeof (g == null ? void 0 : g.File) == "string" ? g.File : "", m = typeof (g == null ? void 0 : g.Name) == "string" ? g.Name.trim() : "", E = typeof (g == null ? void 0 : g.Action) == "string" ? g.Action.trim().toLowerCase() : "";
    if (!y)
      continue;
    const T = y.toLowerCase();
    if (T.endsWith(Ig) || wS(E)) {
      const A = us(e, y, "expression", n, o);
      if (!A) {
        o.push(`伴生清单声明的表情文件不存在: ${y}`);
        continue;
      }
      const D = tn(z.basename(A));
      Fl(
        r,
        A,
        "companion",
        1,
        m || D,
        Ii([m, D])
      );
      continue;
    }
    if (T.endsWith(Dg) || ES(E)) {
      const A = us(e, y, "motion", n, o);
      if (!A) {
        o.push(`伴生清单声明的动作文件不存在: ${y}`);
        continue;
      }
      const D = m || tn(z.basename(A));
      fi(i, A, "companion", 1, D);
    }
  }
}
function CS(e, t, n) {
  for (const r of e.expressionFiles)
    Fl(
      t,
      r,
      "scan",
      2,
      tn(z.basename(r)),
      []
    );
  for (const r of e.motionFiles)
    fi(n, r, "scan", 2, _S(r));
}
function TS(e, t, n, r, i, o, s) {
  const a = /* @__PURE__ */ new Set();
  e.forEach((f) => a.add(f.source)), Object.values(t).forEach((f) => f.forEach((u) => a.add(u.source)));
  const c = [...a.values()], d = c.some((f) => f !== "model3");
  let l = "standard";
  return d && (l = r > 0 || i > 0 ? "hybrid" : "compatibility"), {
    mode: l,
    sources: c,
    companionFiles: n,
    standardDeclaredExpressions: r,
    standardDeclaredMotionGroups: i,
    discoveredExpressions: e.length,
    discoveredMotionGroups: Object.keys(t).length,
    scannedExpressionCount: o.expressionFiles.length,
    scannedMotionCount: o.motionFiles.length,
    warnings: [...s]
  };
}
function RS(e) {
  const t = /* @__PURE__ */ new Map();
  return e.map((n) => {
    const r = n.id.trim() || tn(z.basename(n.file)), i = r.toLowerCase(), o = t.get(i) ?? 0;
    if (t.set(i, o + 1), o === 0)
      return n;
    const s = `${r}_${o + 1}`;
    return {
      ...n,
      id: s,
      aliases: Ii([r, ...n.aliases])
    };
  });
}
function xg(e) {
  const t = z.resolve(e), n = z.dirname(t), r = en(z.basename(t)), i = z.join(n, gp), o = [], s = yS(n), a = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
  let d = {};
  try {
    d = JSON.parse(ge.readFileSync(t, "utf8"));
  } catch (p) {
    o.push(`标准模型配置解析失败: ${p instanceof Error ? p.message : String(p)}`);
  }
  const l = bS(
    n,
    d,
    a,
    c,
    o
  );
  for (const p of s.companionFiles)
    SS(
      n,
      p,
      s,
      a,
      c,
      o
    );
  CS(s, a, c);
  const f = RS(
    [...a.values()].sort((p, g) => p.id.localeCompare(g.id) || p.file.localeCompare(g.file)).map((p) => ({
      id: p.id,
      file: p.file,
      aliases: Ii([...p.aliases.values()]),
      source: p.source
    }))
  ), u = [...c.values()].sort(
    (p, g) => p.group.localeCompare(g.group) || p.file.localeCompare(g.file)
  ).reduce((p, g) => (p[g.group] || (p[g.group] = []), p[g.group].push({
    file: g.file,
    source: g.source
  }), p), {});
  return {
    version: hS,
    modelFile: r,
    expressionProfileFile: gS(n, gp) ? en(z.relative(n, i)) : null,
    expressions: f,
    motions: u,
    discovery: TS(
      f,
      u,
      s.companionFiles,
      l.expressionCount,
      l.motionGroupCount,
      s,
      o
    )
  };
}
function io(e, t) {
  const n = xg(t);
  return {
    modelPath: e,
    compatibilityManifest: n,
    warnings: [...n.discovery.warnings],
    manifest: {
      modelFile: n.modelFile,
      moc: "",
      textures: [],
      motions: n.motions ? Object.values(n.motions).flat().map((r) => en(r.file)) : [],
      expressions: n.expressions.map((r) => en(r.file)),
      physics: void 0,
      pose: void 0,
      userData: void 0
    }
  };
}
function Ot(e) {
  return e.replace(/\\/g, "/").replace(/^\.\//, "");
}
function Ut(e, t, n) {
  return {
    severity: e,
    kind: t,
    relativePath: Ot(n)
  };
}
function fn(e, t) {
  const n = z.join(e, t);
  return ge.existsSync(n) && ge.statSync(n).isFile();
}
function Ng(e) {
  const t = z.resolve(e), n = z.dirname(t), r = z.basename(t), i = Ot(r);
  if (!fn(n, r))
    return {
      manifest: {
        modelFile: i,
        moc: "",
        textures: [],
        motions: [],
        expressions: []
      },
      issues: [Ut("required", "model", i)],
      discoveryWarnings: []
    };
  let o;
  try {
    o = JSON.parse(ge.readFileSync(t, "utf8"));
  } catch (u) {
    return {
      manifest: {
        modelFile: i,
        moc: "",
        textures: [],
        motions: [],
        expressions: []
      },
      issues: [Ut("required", "model", i)],
      discoveryWarnings: [],
      fatalError: `模型配置解析失败: ${u instanceof Error ? u.message : String(u)}`
    };
  }
  const s = o.FileReferences ?? {}, a = xg(t), c = (s.Expressions ?? []).map((u) => u == null ? void 0 : u.File).filter((u) => !!u).map(Ot), d = [];
  for (const u of Object.values(s.Motions ?? {}))
    for (const p of u)
      p != null && p.File && d.push(Ot(p.File));
  const l = {
    modelFile: i,
    moc: Ot(s.Moc ?? ""),
    textures: (s.Textures ?? []).map(Ot),
    motions: [],
    expressions: a.expressions.map((u) => Ot(u.file)),
    physics: s.Physics ? Ot(s.Physics) : void 0,
    pose: s.Pose ? Ot(s.Pose) : void 0,
    userData: s.UserData ? Ot(s.UserData) : void 0
  };
  for (const u of Object.values(a.motions))
    for (const p of u)
      p != null && p.file && l.motions.push(Ot(p.file));
  const f = [];
  (!l.moc || !fn(n, l.moc)) && f.push(Ut("required", "moc", l.moc || "[missing-moc-reference]")), l.textures.length === 0 && f.push(Ut("required", "texture", "[missing-texture-reference]"));
  for (const u of l.textures)
    fn(n, u) || f.push(Ut("required", "texture", u));
  for (const u of d)
    fn(n, u) || f.push(Ut("optional", "motion", u));
  for (const u of c)
    fn(n, u) || f.push(Ut("optional", "expression", u));
  return l.physics && !fn(n, l.physics) && f.push(Ut("optional", "physics", l.physics)), l.pose && !fn(n, l.pose) && f.push(Ut("optional", "pose", l.pose)), l.userData && !fn(n, l.userData) && f.push(Ut("optional", "userData", l.userData)), {
    manifest: l,
    issues: f,
    discoveryWarnings: [...a.discovery.warnings],
    compatibilityManifest: a
  };
}
function hi(e) {
  return e.map((t) => `${t.severity}:${t.kind}:${t.relativePath}`);
}
const AS = {
  Idle: "待机",
  TapBody: "触摸身体",
  TapHead: "触摸头部",
  Shake: "摇晃",
  Pinch: "捏脸",
  Flick: "戳"
}, PS = {
  f01: "微笑",
  f02: "惊讶",
  f03: "悲伤",
  f04: "生气",
  f05: "害羞",
  f06: "得意",
  f07: "困惑",
  f08: "无奈"
};
function IS(e) {
  for (const [t, n] of Object.entries(AS))
    if (e.startsWith(t)) {
      const r = e.match(/_(\d+)$/);
      if (r) {
        const i = parseInt(r[1], 10);
        return `${n}${i + 1}`;
      }
      return n;
    }
  return e.replace(/_/g, " ");
}
function DS(e) {
  return PS[e] || `表情${e}`;
}
function Og(e) {
  const t = e.motions.map((r) => ({
    id: r.id,
    name: IS(r.id),
    category: r.group.toLowerCase() === "idle" ? "idle" : "action",
    description: "",
    duration: r.durationMs > 0 ? r.durationMs : 3e3,
    enabled: !0
  })), n = e.expressions.map((r) => ({
    id: r.id,
    name: DS(r.id),
    description: "",
    enabled: !0
  }));
  return {
    modelPath: e.modelPath,
    version: "2.0",
    motionAliases: t,
    expressionAliases: n
  };
}
function xS(e, t, n) {
  const r = [];
  for (const [i, o] of Object.entries(t.motions || {}))
    o.forEach((s, a) => {
      const c = `${i}_${String(a).padStart(2, "0")}`;
      r.push({
        id: c,
        group: i,
        index: a,
        file: s.file,
        durationMs: 3e3
      });
    });
  return {
    modelPath: e,
    name: n,
    motions: r,
    expressions: t.expressions.map((i) => ({
      id: i.id,
      file: i.file
    }))
  };
}
function NS(e, t) {
  const n = Og(t), r = new Map(e.motionAliases.map((o) => [o.id, o]));
  for (const o of n.motionAliases)
    r.has(o.id) || r.set(o.id, o);
  const i = new Map(e.expressionAliases.map((o) => [o.id, o]));
  for (const o of n.expressionAliases)
    i.has(o.id) || i.set(o.id, o);
  return {
    ...e,
    motionAliases: [...r.values()].sort((o, s) => o.id.localeCompare(s.id)),
    expressionAliases: [...i.values()].sort((o, s) => o.id.localeCompare(s.id))
  };
}
function Lg() {
  return _p.join(Pe.getPath("userData"), "model-configs");
}
function Ul(e) {
  const t = Kc("md5").update(e).digest("hex");
  return _p.join(Lg(), `${t}.json`);
}
async function kg(e) {
  try {
    const t = Ul(e), n = await kc.readFile(t, "utf-8");
    return JSON.parse(n);
  } catch (t) {
    if ((t == null ? void 0 : t.code) === "ENOENT")
      return null;
    throw t;
  }
}
async function Hc(e) {
  const t = Lg();
  await kc.mkdir(t, { recursive: !0 });
  const n = Ul(e.modelPath);
  return await kc.writeFile(n, JSON.stringify(e, null, 2), "utf-8"), n;
}
function Fg(e, t) {
  const n = io(e, t), r = z.basename(z.dirname(t)) || "model";
  return xS(e, n.compatibilityManifest, r);
}
function OS(e, t) {
  return !t || Object.keys(t).length === 0 ? e : {
    ...e,
    motions: e.motions.map((n) => {
      const r = t[n.id];
      return typeof r == "number" && r > 0 ? { ...n, durationMs: Math.round(r) } : n;
    })
  };
}
async function LS(e, t, n) {
  const r = OS(
    Fg(e, t),
    n
  ), i = await kg(e);
  if (i) {
    const s = NS(i, r);
    return s.motionAliases.length > i.motionAliases.length || s.expressionAliases.length > i.expressionAliases.length ? (await Hc(s), { config: s, created: !1 }) : { config: i, created: !1 };
  }
  const o = Og(r);
  return await Hc(o), { config: o, created: !0 };
}
const Di = [
  "neutral",
  "happy",
  "sad",
  "angry",
  "anxious",
  "surprised",
  "thinking",
  "tired",
  "disgusted",
  "blush",
  "playful",
  "sweat",
  "special",
  "speaking"
];
function kS() {
  return Di.reduce((e, t) => (e[t] = [], e), {});
}
function FS(e) {
  return Di.includes(e);
}
function jc(e) {
  return e.replace(/\\/g, "/");
}
function Ug(e, t) {
  const n = [];
  function r(i) {
    const o = ge.readdirSync(i, { withFileTypes: !0 });
    for (const s of o) {
      const a = z.join(i, s.name);
      if (s.isDirectory()) {
        r(a);
        continue;
      }
      s.isFile() && t(s.name.toLowerCase()) && n.push(a);
    }
  }
  return r(e), n;
}
function Mg(e) {
  return Ug(e, (t) => t.endsWith(".model3.json"));
}
function US(e) {
  return Ug(
    e,
    (t) => t.endsWith(".model.json") && !t.endsWith(".model3.json")
  );
}
function Bg(e) {
  if (typeof e != "string" || !e.trim())
    return { success: !1, error: Q("error.modelNameEmpty") };
  const t = e.trim(), n = z.basename(t);
  return n !== t || n === "." || n === ".." ? { success: !1, error: Q("error.modelNameIllegal") } : { success: !0, value: n };
}
async function Ml(e) {
  for (let n = 1; n <= 6; n++)
    try {
      if (await ge.promises.rm(e, {
        recursive: !0,
        force: !0,
        maxRetries: 8,
        retryDelay: 120
      }), !ge.existsSync(e))
        return;
      const r = await ge.promises.readdir(e);
      if (r.length === 0) {
        await ge.promises.rmdir(e).catch(() => {
        });
        return;
      }
      const i = new Error(`目录仍包含未删除条目: ${r.slice(0, 5).join(", ")}`);
      throw i.code = "ENOTEMPTY", i;
    } catch (r) {
      if (!BS(r) || n === 6)
        throw r;
      await MS(n * 180);
    }
}
function $g(e, t) {
  const n = z.basename(e).toLowerCase();
  function r(o) {
    const s = z.relative(e, o), a = s.split(z.sep).length - 1, d = z.basename(o).toLowerCase().replace(/\.model3\.json$/i, "");
    let l = 0;
    return l += 200, l += Math.max(0, 30 - a * 10), d === n ? l += 60 : d.includes(n) && (l += 30), l += Math.max(0, 20 - s.length / 10), l;
  }
  return [...t].sort((o, s) => {
    const a = r(s) - r(o);
    return a !== 0 ? a : z.relative(e, o).localeCompare(z.relative(e, s));
  })[0];
}
async function qg(e, t) {
  const n = await ge.promises.readdir(e, { withFileTypes: !0 });
  for (const r of n) {
    const i = z.join(e, r.name), o = z.join(t, r.name);
    r.isDirectory() ? (await ge.promises.mkdir(o, { recursive: !0 }), await qg(i, o)) : await ge.promises.copyFile(i, o);
  }
}
function MS(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function BS(e) {
  const t = typeof (e == null ? void 0 : e.code) == "string" ? e.code : "";
  return t === "ENOTEMPTY" || t === "EPERM" || t === "EBUSY" || t === "EACCES";
}
const $S = "astrbot.live2d.profile.json";
function Wg(e) {
  return z.join(z.dirname(e), $S);
}
async function Hg(e) {
  try {
    const t = await ge.promises.readFile(e, "utf8"), n = JSON.parse(t);
    return n && typeof n == "object" && !Array.isArray(n) ? n : {};
  } catch (t) {
    if ((t == null ? void 0 : t.code) === "ENOENT")
      return {};
    throw t;
  }
}
function jg(e, t) {
  const n = kS();
  if (!e || typeof e != "object" || Array.isArray(e))
    return n;
  for (const [r, i] of Object.entries(e)) {
    const o = r.trim().toLowerCase();
    FS(o) && (n[o] = WS(i).filter((s) => t.has(s)));
  }
  return n;
}
function qS(e) {
  const t = {};
  for (const n of Di)
    for (const r of e[n])
      t[r] || (t[r] = []), t[r].includes(n) || t[r].push(n);
  return t;
}
function WS(e) {
  const t = Array.isArray(e) ? e : [e], n = /* @__PURE__ */ new Set(), r = [];
  for (const i of t) {
    if (typeof i != "string")
      continue;
    const o = i.trim();
    if (!o)
      continue;
    const s = o.toLowerCase();
    n.has(s) || (n.add(s), r.push(o));
  }
  return r;
}
function ds(e, t = "model") {
  return String(e || t || "model").replace(/\.(lpk|model3|json|exp3|motion3)$/gi, "").replace(/[<>:"/\\|?*\u0000-\u001f]/g, "_").trim().replace(/[. ]+$/g, "") || t || "model";
}
function HS(e, t) {
  const n = e.replace(/\\/g, "/"), r = n.lastIndexOf("."), i = r > 0 ? n.slice(0, r) : n, o = r > 0 ? n.slice(r) : "";
  let s = n, a = 1;
  for (; t.has(s.toLowerCase()); )
    s = `${i}_${a++}${o}`;
  return t.add(s.toLowerCase()), s;
}
function Gg(e, t) {
  const n = z.resolve(e), r = z.resolve(e, t), i = n.endsWith(z.sep) ? n : n + z.sep;
  if (!r.toLowerCase().startsWith(i.toLowerCase()))
    throw new Error("LPK 包含不安全路径");
  return r;
}
function jS(e, t) {
  const n = ge.readFileSync(e);
  let r = -1;
  for (let s = n.length - 22; s >= Math.max(0, n.length - 66e3); s--)
    if (n.readUInt32LE(s) === 101010256) {
      r = s;
      break;
    }
  if (r < 0)
    throw new Error("LPK ZIP 目录损坏");
  const i = n.readUInt16LE(r + 10);
  let o = n.readUInt32LE(r + 16);
  ge.mkdirSync(t, { recursive: !0 });
  for (let s = 0; s < i; s++) {
    if (n.readUInt32LE(o) !== 33639248)
      throw new Error("LPK ZIP 中央目录损坏");
    const a = n.readUInt16LE(o + 10), c = n.readUInt32LE(o + 20), d = n.readUInt16LE(o + 28), l = n.readUInt16LE(o + 30), f = n.readUInt16LE(o + 32), u = n.readUInt32LE(o + 42), p = n.slice(o + 46, o + 46 + d).toString("utf8").replace(/\\/g, "/");
    if (o += 46 + d + l + f, !p || p.endsWith("/"))
      continue;
    const g = z.normalize(p);
    if (z.isAbsolute(g) || g.split(/[\\/]+/).includes(".."))
      throw new Error("LPK 包含不安全路径");
    if (n.readUInt32LE(u) !== 67324752)
      throw new Error("LPK ZIP 本地文件头损坏");
    const y = n.readUInt16LE(u + 26), m = n.readUInt16LE(u + 28), E = u + 30 + y + m, T = n.slice(E, E + c);
    let A;
    if (a === 0)
      A = T;
    else if (a === 8)
      A = Fs.inflateRawSync(T);
    else
      throw new Error(`LPK ZIP 压缩方式不支持: ${a}`);
    const D = Gg(t, g);
    ge.mkdirSync(z.dirname(D), { recursive: !0 }), ge.writeFileSync(D, A);
  }
}
function GS(e) {
  let t = 0;
  for (const n of String(e))
    t = Math.imul(t, 31) + (n.codePointAt(0) ?? 0) | 0;
  return t;
}
function zS(e, t) {
  const n = Buffer.allocUnsafe(e.length);
  for (let r = 0; r < e.length; r += 1024) {
    let i = t;
    const o = Math.min(r + 1024, e.length);
    for (let s = r; s < o; s++)
      i = Math.floor((2531011 + 214013 * i) / 65536) & 65535, n[s] = i & 255 ^ e[s];
  }
  return n;
}
function zg(e, t = "") {
  try {
    const n = Buffer.isBuffer(e) ? e.toString("utf8") : ge.readFileSync(e, "utf8");
    return JSON.parse(n);
  } catch (n) {
    const r = n instanceof Error ? n.message : String(n);
    throw new Error(`LPK JSON 解析失败 ${t}: ${r}`);
  }
}
function VS(e) {
  const t = ge.readdirSync(e, { withFileTypes: !0 });
  for (const n of t) {
    if (!n.isFile() || n.name.toLowerCase().endsWith(".bin3"))
      continue;
    const r = z.join(e, n.name);
    try {
      const i = zg(r, n.name);
      if (i && i.type === "STD2_0" && i.id)
        return i;
    } catch {
    }
  }
  throw new Error("没有找到 Live2DViewerEX LPK 清单");
}
async function KS(e, t) {
  var s, a, c, d, l, f;
  const n = String(e || "");
  if (!n.toLowerCase().endsWith(".lpk"))
    return null;
  if (!ge.existsSync(n) || !ge.statSync(n).isFile())
    throw new Error("请选择有效的 LPK 文件");
  const r = ge.mkdtempSync(z.join(Ei.tmpdir(), "l2dpro-lpk-")), i = z.join(r, "extract"), o = z.join(r, "model");
  try {
    jS(n, i), ge.mkdirSync(o, { recursive: !0 });
    const u = VS(i), p = (c = (a = (s = u.list) == null ? void 0 : s[0]) == null ? void 0 : a.costume) == null ? void 0 : c[0];
    if (!(p != null && p.path))
      throw new Error("LPK 清单没有模型入口");
    const g = String(u.id), y = (_) => {
      const v = Gg(i, _);
      if (!ge.existsSync(v))
        throw new Error(`LPK 缺少资源: ${_}`);
      return zS(ge.readFileSync(v), GS(g + _));
    }, m = zg(y(p.path), p.path), E = m.FileReferences || (m.FileReferences = {}), T = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Map(), D = (_, v) => {
      if (!_)
        return "";
      const P = A.get(_);
      if (P)
        return P;
      const C = HS(v.replace(/\\/g, "/"), T), U = z.join(o, C);
      return ge.mkdirSync(z.dirname(U), { recursive: !0 }), ge.writeFileSync(U, y(_)), A.set(_, C), C;
    };
    if (E.Moc && (E.Moc = D(E.Moc, "Moc.moc3")), Array.isArray(E.Textures) && (E.Textures = E.Textures.map(
      (_, v) => D(_, `Textures/texture_${String(v).padStart(2, "0")}.png`)
    )), E.Physics && (E.Physics = D(E.Physics, "Physics.json")), (d = E.PhysicsV2) != null && d.File) {
      const _ = D(E.PhysicsV2.File, "Physics.json");
      E.PhysicsV2.File = _, E.Physics || (E.Physics = _);
    }
    if (E.Pose && (E.Pose = D(E.Pose, "Pose.json")), E.UserData && (E.UserData = D(E.UserData, "UserData.json")), Array.isArray(E.Expressions) && (E.Expressions = E.Expressions.map((_, v) => (_ != null && _.File && (_.File = D(
      _.File,
      `Expressions/${ds(_.Name || `Expression_${v}`, `Expression_${v}`)}.exp3.json`
    )), _))), E.Motions && typeof E.Motions == "object")
      for (const [_, v] of Object.entries(E.Motions))
        Array.isArray(v) && v.forEach((P, C) => {
          P != null && P.File && (P.File = D(
            P.File,
            `Motions/${ds(`${_}_${P.Name || C}`, `motion_${C}`)}.motion3.json`
          ));
        });
    const w = ds(
      String(t || z.basename(n, z.extname(n))).replace(
        /\.lpk$/i,
        ""
      ),
      ds(u.name || ((f = (l = u.list) == null ? void 0 : l[0]) == null ? void 0 : f.character) || p.name || "model")
    ), b = `${w}.model3.json`;
    return ge.writeFileSync(z.join(o, b), JSON.stringify(m, null, 2), "utf8"), { sourceDir: o, modelName: w, tempDir: r };
  } catch (u) {
    throw await Ml(r).catch(() => {
    }), u;
  }
}
const fs = et("ipc.model");
async function YS(e, t, n, r) {
  const i = fs.timer("import", { sourceDir: e, modelName: t });
  let o = "";
  try {
    const s = await KS(e, t);
    s && (e = s.sourceDir, t = s.modelName, o = s.tempDir);
    const a = Bg(t);
    if (!a.success)
      return i.done({ success: !1, reason: "invalid_model_name", error: a.error }), { success: !1, error: a.error };
    const c = o ? "lpk" : "folder";
    if (!ge.existsSync(e) || !ge.statSync(e).isDirectory())
      return i.done({ success: !1, reason: "invalid_source_dir" }), { success: !1, error: Q("error.selectValidModelFolder") };
    const d = Mg(e);
    if (d.length === 0) {
      const A = US(e);
      return A.length > 0 ? (i.done({
        success: !1,
        reason: "cubism2_model_detected",
        cubism2ModelCount: A.length
      }), { success: !1, error: Q("error.cubism2ModelUnsupported") }) : (i.done({ success: !1, reason: "model3_not_found" }), { success: !1, error: Q("error.model3NotFound") });
    }
    const l = $g(e, d);
    fs.debug("import.model_file_selected", {
      sourceDir: e,
      modelFileCount: d.length,
      chosenModelFile: l,
      sourceType: c
    });
    const f = Ng(l);
    if (f.fatalError) throw new Error(f.fatalError);
    const u = f.issues.filter((A) => A.severity === "required"), p = f.issues.filter((A) => A.severity === "optional");
    if (u.length > 0)
      return i.done({
        success: !1,
        reason: "required_assets_missing",
        chosenModelFile: l,
        requiredIssues: hi(u),
        optionalIssueCount: p.length
      }), {
        success: !1,
        error: `${Q("error.modelResourceIncomplete")}：${hi(u).join(", ")}`
      };
    const g = z.join(n, a.value), y = z.relative(e, g);
    if (y && !z.isAbsolute(y) && y !== ".." && !y.startsWith(".." + z.sep))
      throw new Error("模型库位于所选目录中，请直接选择模型文件夹");
    y && (await ge.promises.mkdir(g, { recursive: !0 }), fs.info("import.copy.start", { sourceDir: e, targetDir: g }), await qg(e, g), fs.info("import.copy.success", { sourceDir: e, targetDir: g }));
    const m = jc(z.relative(e, l)), T = {
      success: !0,
      modelPath: r ? zc(z.join(g, m)).toString() : `/models/${a.value}/${m}`,
      chosenFile: m,
      modelFiles: d.map((A) => jc(z.relative(e, A))),
      warnings: [...hi(p), ...f.discoveryWarnings],
      manifest: f.manifest,
      sourceType: c
    };
    return i.done({
      success: !0,
      modelName: a.value,
      sourceDir: e,
      targetDir: g,
      chosenFile: m,
      modelFileCount: d.length,
      optionalIssueCount: p.length,
      discoveryWarningCount: f.discoveryWarnings.length,
      sourceType: c
    }), T;
  } catch (s) {
    return console.error("[IPC] 导入模型失败:", s), i.fail(s), { success: !1, error: s.message };
  } finally {
    o && await Ml(o).catch((s) => {
      console.warn("[IPC] 清理 LPK 临时目录失败:", s);
    });
  }
}
const qt = et("ipc.model");
function so() {
  return Pe.isPackaged ? z.join(Bn(), "models") : z.join(process.cwd(), "public", "models");
}
function xi(e) {
  const t = String(e || "").trim();
  if (!t)
    throw new Error(Q("error.modelPathEmpty"));
  if (t.startsWith("file://"))
    return Ls(t);
  if (t.startsWith("/models/")) {
    const n = t.slice(8).replace(/\//g, z.sep);
    return z.join(so(), n);
  }
  throw new Error(Q("error.unsupportedModelPathFormat", { path: t }));
}
ie.handle("model:selectFolder", async () => {
  const e = qt.timer("select_folder");
  try {
    const t = bt(), n = {
      type: "question",
      title: "导入 Live2D 模型",
      message: "选择导入来源",
      detail: "支持标准 .model3.json 模型文件夹，也支持 Live2DViewerEX .lpk 包。",
      buttons: ["模型文件夹", "LPK 文件", "取消"],
      defaultId: 0,
      cancelId: 2
    }, r = t ? await dt.showMessageBox(t, n) : await dt.showMessageBox(n);
    if (r.response === 2)
      return e.done({ canceled: !0 }), { success: !1, canceled: !0 };
    const i = r.response === 1, o = i ? {
      title: "选择 Live2DViewerEX LPK 文件",
      properties: ["openFile"],
      filters: [
        { name: "Live2DViewerEX Package", extensions: ["lpk"] },
        { name: "All Files", extensions: ["*"] }
      ]
    } : {
      title: "选择 Live2D 模型文件夹",
      properties: ["openDirectory"]
    }, s = t ? await dt.showOpenDialog(t, o) : await dt.showOpenDialog(o);
    if (s.canceled || s.filePaths.length === 0)
      return e.done({ canceled: !0 }), { success: !1, canceled: !0 };
    const a = s.filePaths[0];
    return e.done({ canceled: !1, folderPath: a, sourceType: i ? "lpk" : "folder" }), { success: !0, folderPath: a, sourceType: i ? "lpk" : "folder" };
  } catch (t) {
    return console.error("[IPC] 选择模型来源失败:", t), e.fail(t), { success: !1, error: t.message };
  }
});
ie.handle(
  "model:import",
  (e, t, n) => YS(t, n, so(), !pr())
);
ie.handle("model:getList", async () => {
  const e = qt.timer("get_list");
  try {
    const t = so();
    if (!ge.existsSync(t))
      return e.done({ modelsDir: t, count: 0, exists: !1 }), { success: !0, models: [] };
    const n = [], r = ge.readdirSync(t, { withFileTypes: !0 });
    for (const i of r)
      if (i.isDirectory()) {
        const o = z.join(t, i.name), s = Mg(o), a = s.length > 0 ? $g(o, s) : null;
        if (a) {
          const c = jc(z.relative(o, a));
          n.push({
            name: i.name,
            path: pr() ? `/models/${i.name}/${c}` : zc(a).toString()
          });
        }
      }
    return e.done({ modelsDir: t, count: n.length }), { success: !0, models: n };
  } catch (t) {
    return console.error("[IPC] 获取模型列表失败:", t), e.fail(t), { success: !1, error: t.message };
  }
});
ie.handle("model:delete", async (e, t) => {
  const n = qt.timer("delete", { modelName: t });
  try {
    const r = Bg(t);
    if (!r.success)
      return n.done({ success: !1, reason: "invalid_model_name", error: r.error }), { success: !1, error: r.error };
    const i = z.join(so(), r.value);
    return ge.existsSync(i) && (qt.info("delete.directory.start", { modelDir: i }), await Ml(i), qt.info("delete.directory.success", { modelDir: i })), n.done({ success: !0, modelName: r.value, modelDir: i }), { success: !0 };
  } catch (r) {
    return console.error("[IPC] 删除模型失败:", r), n.fail(r), { success: !1, error: `${typeof (r == null ? void 0 : r.code) == "string" ? `[${r.code}] ` : ""}${(r == null ? void 0 : r.message) || String(r)}` };
  }
});
ie.handle("model:prepareLoad", async (e, t) => {
  const n = qt.timer("prepare_load", { modelPath: t });
  try {
    const r = xi(t), i = Ng(r);
    if (i.fatalError)
      throw new Error(i.fatalError);
    const o = i.issues.filter((a) => a.severity === "required");
    if (o.length > 0)
      throw new Error(
        `${Q("error.modelResourceIncomplete")}：${hi(o).join(", ")}`
      );
    const s = io(t, r);
    return s.warnings = [
      ...hi(
        i.issues.filter((a) => a.severity === "optional")
      ),
      ...s.warnings
    ], s.manifest = i.manifest, n.done({
      modelPath: t,
      discoveryMode: s.compatibilityManifest.discovery.mode,
      sourceCount: s.compatibilityManifest.discovery.sources.length,
      warningCount: s.warnings.length
    }), {
      success: !0,
      descriptor: s
    };
  } catch (r) {
    return n.fail(r), { success: !1, error: r.message };
  }
});
ie.handle("model:getExpressionTypes", async (e, t) => {
  const n = qt.timer("get_expression_types", { modelPath: t });
  try {
    const r = xi(t), o = io(t, r).compatibilityManifest.expressions.map((l) => ({
      id: l.id,
      file: l.file,
      aliases: l.aliases,
      source: l.source
    })), s = new Set(o.map((l) => l.id)), a = Wg(r), c = await Hg(a), d = jg(c.semanticPresets, s);
    return n.done({
      modelPath: t,
      expressionCount: o.length,
      assignedTypeCount: Di.filter((l) => d[l].length > 0).length,
      profilePath: a
    }), {
      success: !0,
      modelPath: t,
      profilePath: a,
      expressions: o,
      presets: d
    };
  } catch (r) {
    return console.error("[IPC] 读取模型表情类型失败:", r), n.fail(r), { success: !1, error: r.message };
  }
});
ie.handle(
  "model:saveExpressionTypes",
  async (e, t, n) => {
    const r = qt.timer("save_expression_types", { modelPath: t });
    try {
      const i = xi(t), o = io(t, i), s = new Set(
        o.compatibilityManifest.expressions.map((f) => f.id)
      ), a = jg(n, s), c = Wg(i), d = await Hg(c), l = {
        ...d,
        version: typeof d.version == "number" ? Math.max(d.version, 2) : 2,
        semanticPresets: a,
        tags: {
          ...d.tags && typeof d.tags == "object" && !Array.isArray(d.tags) ? d.tags : {},
          ...qS(a)
        }
      };
      return await ge.promises.writeFile(c, `${JSON.stringify(l, null, 2)}
`, "utf8"), r.done({
        modelPath: t,
        profilePath: c,
        assignedTypeCount: Di.filter((f) => a[f].length > 0).length
      }), {
        success: !0,
        profilePath: c
      };
    } catch (i) {
      return console.error("[IPC] 保存模型表情类型失败:", i), r.fail(i), { success: !1, error: i.message };
    }
  }
);
ie.handle("model:getCatalog", async (e, t) => {
  const n = qt.timer("get_catalog", { modelPath: t });
  try {
    const r = xi(t), i = Fg(t, r), o = {};
    for (const s of i.motions)
      o[s.group] = (o[s.group] ?? 0) + 1;
    return n.done({
      motionCount: i.motions.length,
      expressionCount: i.expressions.length,
      motionGroups: o
    }), { success: !0, catalog: i };
  } catch (r) {
    return n.fail(r), { success: !1, error: r.message };
  }
});
ie.handle(
  "modelConfig:ensure",
  async (e, t) => {
    const n = t == null ? void 0 : t.modelPath;
    if (!n)
      return { success: !1, error: "modelPath is required" };
    try {
      const r = xi(n), i = await LS(
        n,
        r,
        t.motionDurations
      );
      return { success: !0, config: i.config, created: i.created };
    } catch (r) {
      return { success: !1, error: r.message };
    }
  }
);
ie.handle("model:load", async (e, t) => {
  const n = qt.timer("load", { modelPath: t });
  try {
    const r = bt();
    return r && r.webContents.send("model:load", t), n.done({ dispatched: !!r, windowId: r == null ? void 0 : r.id }), { success: !0 };
  } catch (r) {
    return console.error("[IPC] 加载模型失败:", r), n.fail(r), { success: !1, error: r.message };
  }
});
const On = et("ipc.modelConfig");
function XS() {
  ie.handle("modelConfig:load", async (e, t) => {
    try {
      const n = await kg(t);
      return n ? (On.info("config.loaded", { modelPath: t }), { success: !0, config: n }) : (On.debug("config.notFound", { modelPath: t }), { success: !1, config: null });
    } catch (n) {
      return On.error("config.loadFailed", { modelPath: t, error: n.message }), { success: !1, error: n.message };
    }
  }), ie.handle("modelConfig:save", async (e, t) => {
    try {
      const n = await Hc(t);
      return On.info("config.saved", { modelPath: t.modelPath, configPath: n }), { success: !0 };
    } catch (n) {
      return On.error("config.saveFailed", { modelPath: t.modelPath, error: n.message }), { success: !1, error: n.message };
    }
  }), ie.handle("modelConfig:delete", async (e, t) => {
    try {
      const n = Ul(t);
      return await Zy(n), On.info("config.deleted", { modelPath: t, configPath: n }), { success: !0 };
    } catch (n) {
      return n.code === "ENOENT" ? { success: !0 } : (On.error("config.deleteFailed", { modelPath: t, error: n.message }), { success: !1, error: n.message });
    }
  });
}
const Oc = et("ipc.modelPreview");
let vp = 0;
function JS() {
  ie.handle("model:pipeline", async (e, t) => {
    var i;
    const n = (i = bt()) == null ? void 0 : i.webContents;
    if (!n || n.isDestroyed()) return { success: !1, error: "Main window unavailable" };
    const r = "pipeline-" + ++vp;
    return new Promise((o) => {
      function s(d) {
        clearTimeout(c), ie.removeListener("model:pipelineResult", a), o(d);
      }
      function a(d, l) {
        d.sender === n && l.requestId === r && s(l.result);
      }
      const c = setTimeout(
        () => s({ success: !1, error: "Model response timed out" }),
        5e3
      );
      ie.on("model:pipelineResult", a), n.send("model:pipeline", { requestId: r, request: t });
    });
  }), ie.handle("model:getParameters", async () => {
    const e = bt();
    if (!e) return { success: !1, error: "main window not available" };
    const t = `parameter-${Date.now()}-${++vp}`;
    return await new Promise((n) => {
      const r = (o, s) => {
        (s == null ? void 0 : s.requestId) === t && (clearTimeout(i), ie.removeListener("model:parameterSnapshot", r), n({ success: !0, parameters: s.parameters ?? [] }));
      }, i = setTimeout(() => {
        ie.removeListener("model:parameterSnapshot", r), n({ success: !1, error: "parameter request timed out" });
      }, 3e3);
      ie.on("model:parameterSnapshot", r), e.webContents.send("model:getParameters", { requestId: t });
    });
  }), ie.handle("model:setParameter", async (e, t) => {
    const n = bt();
    return n ? (n.webContents.send("model:setParameter", t), { success: !0 }) : { success: !1, error: "main window not available" };
  }), ie.handle("model:clearParameter", async (e, t) => {
    const n = bt();
    return n ? (n.webContents.send("model:clearParameter", t ?? {}), { success: !0 }) : { success: !1, error: "main window not available" };
  }), ie.handle("model:previewMotion", async (e, t) => {
    const n = bt();
    return n ? (n.webContents.send("model:previewMotion", t), Oc.debug("preview.motion", t), { success: !0 }) : { success: !1, error: "main window not available" };
  }), ie.handle("model:previewExpression", async (e, t) => {
    const n = bt();
    return n ? (n.webContents.send("model:previewExpression", t), Oc.debug("preview.expression", t), { success: !0 }) : { success: !1, error: "main window not available" };
  }), ie.handle("model:captureThumbnail", async () => {
    const e = bt();
    if (!e)
      return { success: !1, error: "main window not available" };
    try {
      return { success: !0, dataUrl: `data:image/png;base64,${(await e.webContents.capturePage()).toPNG().toString("base64")}` };
    } catch (t) {
      return Oc.error("preview.thumbnailFailed", t), { success: !1, error: t.message };
    }
  });
}
const Bl = et("ipc.user");
ie.handle("user:setUserName", async (e, t) => {
  const n = Bl.timer("set_user_name", { nameLength: t.length });
  try {
    return Qv(t), Kp(), sl(), vm(), n.done({ success: !0 }), { success: !0 };
  } catch (r) {
    return console.error("[用户] 设置用户名失败:", r), n.fail(r), {
      success: !1,
      error: r instanceof Error ? r.message : "设置用户名时发生未知错误"
    };
  }
});
ie.handle("user:getUserName", async () => {
  const e = el();
  return Bl.debug("get_user_name", { exists: !!e }), e;
});
ie.handle("user:getUserId", async () => {
  const e = Op();
  return Bl.debug("get_user_id", { userId: e }), e;
});
const Vg = "active_log_level";
function QS() {
  try {
    const e = gt(Vg);
    (e === "debug" || e === "info") && jp(e);
  } catch {
  }
}
function ZS(e) {
  if (typeof e != "string")
    return "renderer";
  const t = e.trim();
  return t ? t.slice(0, 120) : "renderer";
}
function eC(e) {
  return Array.isArray(e) ? e.slice(0, 20) : e === void 0 ? [] : [e];
}
function tC(e) {
  const t = typeof e == "number" ? e : Number(e);
  return Number.isFinite(t) ? Math.max(1, Math.min(tl(), Math.round(t))) : 3;
}
function nC() {
  const e = /* @__PURE__ */ new Date(), t = [
    e.getFullYear(),
    String(e.getMonth() + 1).padStart(2, "0"),
    String(e.getDate()).padStart(2, "0"),
    String(e.getHours()).padStart(2, "0"),
    String(e.getMinutes()).padStart(2, "0"),
    String(e.getSeconds()).padStart(2, "0")
  ];
  return `${t[0]}${t[1]}${t[2]}-${t[3]}${t[4]}${t[5]}`;
}
function rC(e) {
  return /^astrbot-live2d-\d{4}-\d{2}-\d{2}(?:\.\d+)?\.log$/.test(e);
}
async function iC(e) {
  const t = vn(), n = await je.promises.readdir(t, { withFileTypes: !0 }), r = Date.now() - e * 24 * 60 * 60 * 1e3, i = [];
  for (const o of n) {
    if (!o.isFile() || !rC(o.name))
      continue;
    const s = xe.join(t, o.name), a = await je.promises.stat(s);
    a.mtimeMs >= r && i.push({ path: s, mtimeMs: a.mtimeMs });
  }
  return i.sort((o, s) => s.mtimeMs - o.mtimeMs).map((o) => o.path);
}
ie.on("log:renderer", (e, t) => {
  const n = ww(t == null ? void 0 : t.level), r = ZS(t == null ? void 0 : t.source), i = eC(t == null ? void 0 : t.args);
  _i(n, r, "console", {
    args: i,
    context: (t == null ? void 0 : t.context) || {}
  });
});
ie.handle("log:getDirectory", async () => vn());
ie.handle("log:openDirectory", async () => {
  const e = vn(), t = await Ns.openPath(e);
  return t ? (rl("log", "open_directory.failed", { path: e, error: t }), {
    success: !1,
    path: e,
    error: t
  }) : (nl("log", "open_directory.success", { path: e }), {
    success: !0,
    path: e
  });
});
ie.handle("log:setLevel", async (e, t) => {
  const n = jp(t);
  try {
    yt(Vg, n);
  } catch {
  }
  return {
    success: !0,
    level: n
  };
});
ie.handle("log:getConfig", async () => ({
  level: Hp(),
  retentionDays: tl(),
  maxFileBytes: Wp()
}));
ie.handle("log:exportBundle", async (e, t) => {
  const n = tC(t), r = xe.join(Pe.getPath("temp"), `astrbot-live2d-logs-${nC()}`);
  try {
    const i = await iC(n);
    await je.promises.mkdir(r, { recursive: !0 });
    for (const o of i)
      await je.promises.copyFile(o, xe.join(r, xe.basename(o)));
    return await je.promises.writeFile(
      xe.join(r, "manifest.json"),
      JSON.stringify(
        {
          exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
          days: n,
          count: i.length,
          level: Hp(),
          retentionDays: tl(),
          maxFileBytes: Wp()
        },
        null,
        2
      ),
      "utf8"
    ), nl("log", "export_bundle.success", {
      days: n,
      count: i.length,
      path: r
    }), {
      success: !0,
      path: r,
      count: i.length
    };
  } catch (i) {
    return rl("log", "export_bundle.failed", {
      days: n,
      path: r,
      error: (i == null ? void 0 : i.message) || String(i)
    }), {
      success: !1,
      path: r,
      count: 0,
      error: (i == null ? void 0 : i.message) || String(i)
    };
  }
});
const hr = et("ipc.configExportImport");
function sC() {
  const e = [
    "user_name",
    "app_auto_update_enabled",
    "desktop_capture_default_target",
    "desktop_capture_quality",
    "desktop_capture_max_width",
    "connection_settings_v3",
    "connection_behavior_settings_v1",
    "tray_always_on_top",
    "tray_pass_through_mode",
    "desktop_dynamic_pass_through",
    "tray_game_mode"
  ], t = {};
  for (const n of e) {
    const r = gt(n);
    r !== null && (t[n] = r);
  }
  return t;
}
function $l(e) {
  const t = Ve.fromWebContents(e.sender);
  if (!(!t || t.isDestroyed()))
    return t.id;
}
ie.handle("config:export", async (e) => {
  const t = hr.timer("export", { sourceWindowId: $l(e) });
  try {
    const n = Ve.fromWebContents(e.sender);
    if (!n || n.isDestroyed())
      throw new Error("Source window not found");
    const r = Ws(), i = rm(), o = sC(), s = await n.webContents.executeJavaScript(`
      (() => {
        const data = {};
        for (let i = 0; i < window.localStorage.length; i++) {
          const key = window.localStorage.key(i);
          if (key) data[key] = window.localStorage.getItem(key);
        }
        return data;
      })()
    `), a = { ...o };
    delete a.user_id, r.success && r.data.token && (r.data.token = "<REDACTED>");
    const c = {
      version: 1,
      exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
      connectionSettings: r.success ? r.data : void 0,
      connectionBehaviorSettings: i.success ? i.data : void 0,
      userConfig: a,
      localStorage: s
    }, d = await dt.showSaveDialog(n, {
      title: "导出配置",
      defaultPath: `astrbot-config-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.json`,
      filters: [{ name: "JSON", extensions: ["json"] }]
    });
    return d.canceled || !d.filePath ? (t.done({ canceled: !0 }), { success: !1, canceled: !0 }) : (ge.writeFileSync(d.filePath, JSON.stringify(c, null, 2), "utf8"), t.done({ filePath: d.filePath }), { success: !0, filePath: d.filePath });
  } catch (n) {
    return hr.error("export.failed", n), t.fail(n), {
      success: !1,
      error: n instanceof Error ? n.message : String(n)
    };
  }
});
ie.handle("config:import", async (e) => {
  const t = hr.timer("import", { sourceWindowId: $l(e) });
  try {
    const n = Ve.fromWebContents(e.sender);
    if (!n || n.isDestroyed())
      throw new Error("Source window not found");
    const r = await dt.showOpenDialog(n, {
      title: "导入配置",
      filters: [{ name: "JSON", extensions: ["json"] }],
      properties: ["openFile"]
    });
    if (r.canceled || !r.filePaths[0])
      return t.done({ canceled: !0 }), { success: !1, canceled: !0 };
    const i = r.filePaths[0], o = ge.readFileSync(i, "utf8"), s = JSON.parse(o);
    if (!s.version || s.version !== 1)
      throw new Error("Unsupported config version");
    return t.done({ filePath: i, preview: !0 }), {
      success: !0,
      preview: {
        exportedAt: s.exportedAt,
        hasConnectionSettings: !!s.connectionSettings,
        hasConnectionBehaviorSettings: !!s.connectionBehaviorSettings,
        userConfigKeys: Object.keys(s.userConfig || {}),
        localStorageKeys: Object.keys(s.localStorage || {})
      },
      data: s
    };
  } catch (n) {
    return hr.error("import.failed", n), t.fail(n), {
      success: !1,
      error: n instanceof Error ? n.message : String(n)
    };
  }
});
ie.handle("config:applyImport", async (e, t) => {
  const n = hr.timer("applyImport", { sourceWindowId: $l(e) });
  try {
    const r = Ve.fromWebContents(e.sender);
    if (!r || r.isDestroyed())
      throw new Error("Source window not found");
    if (t.connectionSettings) {
      t.connectionSettings.token === "<REDACTED>" && (t.connectionSettings.token = "");
      const i = Ws(), o = i.success ? i.data.revision : 0;
      await Zp({
        data: t.connectionSettings,
        expectedRevision: o
      });
    }
    if (t.connectionBehaviorSettings && await im({ data: t.connectionBehaviorSettings }), t.userConfig)
      for (const [i, o] of Object.entries(t.userConfig))
        yt(i, o);
    return t.localStorage && await r.webContents.executeJavaScript(`
        (() => {
          const data = ${JSON.stringify(t.localStorage)};
          for (const [key, value] of Object.entries(data)) {
            window.localStorage.setItem(key, value);
          }
        })()
      `), n.done({ success: !0 }), { success: !0 };
  } catch (r) {
    return hr.error("applyImport.failed", r), n.fail(r), {
      success: !1,
      error: r instanceof Error ? r.message : String(r)
    };
  }
});
ie.handle("update:getState", async () => ci());
ie.handle("update:check", async () => bg(!0));
ie.handle("update:quitAndInstall", async () => Sg());
ie.handle("update:getSettings", async () => Fb());
ie.handle("update:updateSettings", async (e, t) => Ub(t));
const oo = et("ipc.connectionSettings");
function Is(e) {
  const t = Ve.fromWebContents(e.sender);
  if (!(!t || t.isDestroyed()))
    return t.id;
}
function Kg(e, t) {
  const n = {
    settings: e,
    revision: e.revision,
    sourceWindowId: t
  };
  for (const r of Ve.getAllWindows())
    r.isDestroyed() || r.webContents.send("connectionSettings:changed", n);
  oo.info("broadcast.changed", {
    sourceWindowId: t,
    windowCount: Ve.getAllWindows().length,
    revision: e.revision,
    serverUrl: e.serverUrl,
    hasToken: !!e.token.trim()
  });
}
ie.handle("connectionSettings:load", async () => {
  const e = Ws();
  return oo.debug("load", {
    success: e.success,
    revision: e.success ? e.data.revision : void 0,
    code: e.success ? void 0 : e.code
  }), e;
});
ie.handle("connectionSettings:save", async (e, t) => {
  var i;
  const n = oo.timer("save", { sourceWindowId: Is(e), payload: t }), r = Zp(t);
  return r.success && (await ((i = Dt()) == null ? void 0 : i.handleConnectionSettingsUpdated(r.data)), Kg(r.data, Is(e))), n.done({
    success: r.success,
    revision: r.success ? r.data.revision : void 0,
    code: r.success ? void 0 : r.code
  }), r;
});
ie.handle("connectionSettings:migrateLegacy", async (e, t) => {
  var i;
  const n = oo.timer("migrate_legacy", {
    sourceWindowId: Is(e),
    rawLength: t.length
  }), r = Xw(t);
  return r.success && (await ((i = Dt()) == null ? void 0 : i.handleConnectionSettingsUpdated(r.data)), Kg(r.data, Is(e))), n.done({
    success: r.success,
    revision: r.success ? r.data.revision : void 0,
    code: r.success ? void 0 : r.code
  }), r;
});
const ao = et("ipc.connectionBehaviorSettings");
function Ds(e) {
  const t = Ve.fromWebContents(e.sender);
  if (!(!t || t.isDestroyed()))
    return t.id;
}
function Yg(e, t) {
  const n = {
    settings: e,
    sourceWindowId: t
  };
  for (const r of Ve.getAllWindows())
    r.isDestroyed() || r.webContents.send("connectionBehaviorSettings:changed", n);
  ao.info("broadcast.changed", {
    sourceWindowId: t,
    windowCount: Ve.getAllWindows().length,
    autoConnectOnAppLaunch: e.autoConnectOnAppLaunch,
    retryEnabled: e.retryEnabled,
    resumeDesiredConnectionOnWake: e.resumeDesiredConnectionOnWake
  });
}
ie.handle("connectionBehaviorSettings:load", async () => {
  const e = rm();
  return ao.debug("load", {
    success: e.success,
    code: e.success ? void 0 : e.code
  }), e;
});
ie.handle(
  "connectionBehaviorSettings:save",
  async (e, t) => {
    var i;
    const n = ao.timer("save", { sourceWindowId: Ds(e), payload: t }), r = im(t);
    return r.success && (await ((i = Dt()) == null ? void 0 : i.handleBehaviorSettingsUpdated(r.data)), Yg(r.data, Ds(e))), n.done({
      success: r.success,
      code: r.success ? void 0 : r.code
    }), r;
  }
);
ie.handle("connectionBehaviorSettings:migrateLegacy", async (e, t) => {
  var i;
  const n = ao.timer("migrate_legacy", {
    sourceWindowId: Ds(e),
    rawLength: t.length
  }), r = aE(t);
  return r.success && (await ((i = Dt()) == null ? void 0 : i.handleBehaviorSettingsUpdated(r.data, {
    resolveStartupDecision: !0
  })), Yg(r.data, Ds(e))), n.done({
    success: r.success,
    code: r.success ? void 0 : r.code
  }), r;
});
const ql = et("ipc.bridgeLifecycle");
ie.handle("bridgeLifecycle:getSnapshot", async () => {
  const e = Dt(), t = e ? e.getSnapshot() : qs();
  return ql.debug("get_snapshot", { hasController: !!e, snapshot: t }), t;
});
ie.handle("bridgeLifecycle:connect", async () => {
  const e = ql.timer("connect"), t = Dt();
  if (!t)
    return e.done({ success: !1, code: "CLIENT_UNAVAILABLE" }), {
      success: !1,
      code: "CLIENT_UNAVAILABLE",
      message: "连接控制器未初始化",
      snapshot: qs()
    };
  const n = await t.connect();
  return e.done({
    success: n.success,
    code: n.success ? void 0 : n.code,
    snapshot: n.snapshot
  }), n;
});
ie.handle("bridgeLifecycle:disconnect", async () => {
  const e = ql.timer("disconnect"), t = Dt();
  if (!t)
    return e.done({ success: !1, code: "CLIENT_UNAVAILABLE" }), {
      success: !1,
      code: "CLIENT_UNAVAILABLE",
      message: "连接控制器未初始化",
      snapshot: qs()
    };
  const n = await t.disconnect();
  return e.done({
    success: n.success,
    code: n.success ? void 0 : n.code,
    snapshot: n.snapshot
  }), n;
});
ie.handle("locale:set", async (e, t) => ((t === "zh-CN" || t === "en") && Lv(t), { success: !0 }));
Pe.commandLine.appendSwitch("disable-gpu-shader-disk-cache");
Pe.commandLine.appendSwitch("disable-gpu-program-cache");
Pe.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required");
process.platform === "win32" && Pe.setAppUserModelId(iv.appId);
const lr = Dv();
let It = null;
bw();
Sw();
const ze = et("main.lifecycle");
console.log(
  `[主进程] 数据目录模式=${lr.mode} 原始路径=${lr.originalUserDataPath} 当前路径=${lr.resolvedUserDataPath}`
);
ze.info("data_path.configured", {
  mode: lr.mode,
  originalUserDataPath: lr.originalUserDataPath,
  resolvedUserDataPath: lr.resolvedUserDataPath
});
let xs = !1;
function wp(e) {
  xs || (xs = !0, console.log(`[主进程] 暂停后台活动: ${e}`), ze.info("background.pause", { reason: e }), bi().setBackgroundPaused(!0), It && It.handleSystemSuspend(
    e === "lock-screen" ? "lock-screen" : "suspend"
  ));
}
function Ep(e) {
  xs && (xs = !1, console.log(`[主进程] 恢复后台活动: ${e}`), ze.info("background.resume", { reason: e }), bi().setBackgroundPaused(!1), It && It.handleSystemResume().catch((t) => {
    console.error("[主进程] 恢复后重连失败:", t), ze.error("background.resume_reconnect.failed", t, { reason: e });
  }));
}
function Lc(e, t) {
  ze.debug("broadcast", {
    channel: e,
    windowCount: Ve.getAllWindows().length,
    payload: t
  }), Ve.getAllWindows().forEach((n) => {
    n.isDestroyed() || n.webContents.send(e, t);
  });
}
function oC() {
  ze.info("bridge_controller.init"), It = new e_(), It.on("stateChanged", (e) => {
    Lc("bridgeLifecycle:stateChanged", e);
    const t = (() => {
      switch (e.status) {
        case "connected":
          return Q("tray.status.connected");
        case "connecting":
          return Q("tray.status.connecting");
        case "handshaking":
          return Q("tray.status.handshaking");
        case "waiting_retry": {
          if (e.nextRetryAt) {
            const n = Math.max(1, Math.ceil((e.nextRetryAt - Date.now()) / 1e3));
            return Q("tray.status.retrying", { seconds: n, attempt: e.reconnectAttempt });
          }
          return Q("tray.status.waiting");
        }
        case "suspended":
          return Q("tray.status.suspended");
        case "error":
          return Q("tray.status.error");
        default:
          return Q("tray.status.offline");
      }
    })();
    c_(t);
  }), It.on("perform:show", (e) => {
    Lc("perform:show", e);
  }), It.on("perform:interrupt", () => {
    console.log("[主进程] 收到中断指令"), Lc("perform:interrupt");
  });
}
async function aC() {
  const e = ze.timer("initialize");
  ze.info("initialize.start");
  const t = await X_();
  if (ze.info("app_data_migration.completed", {
    copiedCount: t.copiedEntries.length,
    errorCount: t.errors.length
  }), t.copiedEntries.length > 0 && console.log(
    `[主进程] 已复制 ${t.copiedEntries.length} 个旧数据条目到当前数据目录`
  ), t.errors.length > 0) {
    const i = t.errors.slice(0, 5), o = t.errors.length - i.length, s = o > 0 ? ` | 另外 ${o} 个问题未展开` : "";
    console.warn(
      `[主进程] 数据迁移存在 ${t.errors.length} 个问题: ${i.join(" | ")}${s}`
    );
  }
  try {
    qv(), QS(), ze.info("database.init.success");
  } catch (i) {
    console.error("[主进程] 数据库初始化失败:", i), ze.error("database.init.failed", i), e.fail(i), dt.showErrorBox(
      Q("mainProcess.databaseInitFailed"),
      Q("mainProcess.databaseInitFailedDetail", {
        error: i instanceof Error ? i.message : String(i)
      })
    ), Pe.quit();
    return;
  }
  kb(), ze.info("auto_updater.initialized"), oC();
  const n = It;
  if (!n)
    throw e.fail(new Error("连接控制器初始化失败")), new Error("连接控制器初始化失败");
  await n.initialize(), bm() || (console.log("[主进程] Live2D SDK 不存在，提示用户下载"), ze.warn("cubism_core.missing"), await Tm() ? (ze.info("cubism_core.download.confirmed"), await Rm() ? ze.info("cubism_core.download.success") : (console.warn("[主进程] SDK 下载失败或用户取消，继续启动（模型功能不可用）"), ze.warn("cubism_core.download.failed_or_cancelled"))) : (console.log("[主进程] 用户跳过 SDK 下载，继续启动（模型功能不可用）"), ze.warn("cubism_core.download.skipped")));
  const r = el();
  r ? (ze.info("startup.normal", { hasUserName: !0 }), sl(), vm()) : (ze.info("startup.first_launch"), Uw()), e.done({ firstLaunch: !r });
}
Pe.whenReady().then(() => {
  if (ze.info("app.ready"), process.platform === "darwin" && !Pe.isPackaged && Pe.dock) {
    const e = z.join(process.cwd(), "resources", "icon.png"), t = hs.createFromPath(e);
    t.isEmpty() || Pe.dock.setIcon(t);
  }
  _m(), G_(), XS(), JS(), aC().catch((e) => {
    console.error("[主进程] 初始化失败:", e), ze.error("initialize.failed", e), dt.showErrorBox(
      Q("mainProcess.initFailed"),
      Q("mainProcess.initFailedDetail", { error: e instanceof Error ? e.message : String(e) })
    ), Pe.quit();
  }), Pe.on("activate", () => {
    Ve.getAllWindows().length === 0 && sl();
  }), Mi.on("lock-screen", () => {
    wp("lock-screen");
  }), Mi.on("unlock-screen", () => {
    Ep("unlock-screen");
  }), Mi.on("suspend", () => {
    wp("suspend");
  }), Mi.on("resume", () => {
    Ep("resume");
  });
});
Pe.on("window-all-closed", () => {
  ze.info("window_all_closed", { platform: process.platform }), process.platform !== "darwin" && Pe.quit();
});
Pe.on("before-quit", () => {
  ze.info("before_quit.start");
  try {
    It && It.dispose();
  } catch (e) {
    console.error("[主进程] 关闭连接控制器失败:", e), ze.error("bridge_controller.dispose.failed", e);
  }
  d_(), l_(), zb();
  try {
    Wv();
  } catch (e) {
    console.error("[主进程] 关闭数据库失败:", e), ze.error("database.close.failed", e);
  }
  ze.info("before_quit.done"), Cw();
});
function Dt() {
  return It;
}
export {
  Dt as a,
  It as b,
  Lt as c,
  oC as d,
  sm as g,
  iT as i,
  sg as r
};
