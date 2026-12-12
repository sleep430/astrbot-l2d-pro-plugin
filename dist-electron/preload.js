const { contextBridge: k, ipcRenderer: n } = require("electron"), l = 512, m = 4, w = 6;
function i(e, t) {
  const o = (r, ...s) => t(...s);
  return n.on(e, o), () => {
    n.removeListener(e, o);
  };
}
function p(e) {
  const t = e && typeof e == "object" ? e.code : void 0;
  return !!e && typeof e == "object" && (typeof e.name == "string" || typeof e.message == "string" || typeof e.stack == "string" || typeof t == "string" || typeof t == "number");
}
function h(e) {
  if (typeof e == "string" || typeof e == "number")
    return e;
  if (e != null)
    return String(e);
}
function d(e) {
  if (e.startsWith("data:")) {
    const t = e.indexOf(","), o = t >= 0 ? e.slice(0, t + 1) : e;
    return `${o}<省略 ${Math.max(0, e.length - o.length)} 字符>`;
  }
  return e.length <= l ? e : `${e.slice(0, l)}...(总长 ${e.length} 字符)`;
}
function c(e, t, o) {
  if (typeof e == "string")
    return d(e);
  if (typeof e != "object" || e === null)
    return e;
  if (p(e))
    return {
      name: typeof e.name == "string" ? e.name : "UnknownError",
      message: typeof e.message == "string" ? d(e.message) : String(e),
      stack: typeof e.stack == "string" ? d(e.stack) : void 0,
      code: h(e.code)
    };
  if (t.has(e))
    return "[Circular]";
  if (o >= m)
    return Array.isArray(e) ? `[Array:${e.length}]` : "[Object]";
  if (t.add(e), Array.isArray(e)) {
    const s = e.slice(0, w).map((a) => c(a, t, o + 1));
    return t.delete(e), {
      __type: "array",
      length: e.length,
      preview: s
    };
  }
  const r = {};
  for (const [s, a] of Object.entries(e))
    r[s] = c(a, t, o + 1);
  return t.delete(e), r;
}
function u(e) {
  if (typeof e == "string")
    return d(e);
  if (e instanceof Error)
    return d(e.stack || `${e.name}: ${e.message}`);
  if (p(e)) {
    const t = typeof e.stack == "string" ? d(e.stack) : "";
    if (t)
      return t;
    const o = typeof e.name == "string" ? e.name : "UnknownError", r = typeof e.message == "string" ? d(e.message) : String(e);
    return `${o}: ${r}`;
  }
  try {
    return JSON.stringify(c(e, /* @__PURE__ */ new WeakSet(), 0));
  } catch {
    return String(e);
  }
}
function f() {
  var r, s, a;
  const e = (s = (r = document.body) == null ? void 0 : r.dataset) == null ? void 0 : s.windowKind;
  if (e)
    return e;
  const t = (a = window.location.pathname.split("/").filter(Boolean).pop()) == null ? void 0 : a.replace(/\.html$/i, "");
  return t || window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean)[0] || "unknown";
}
function g(e, t) {
  var o;
  try {
    const r = (o = window.location.pathname.split("/").filter(Boolean).pop()) == null ? void 0 : o.replace(/\.html$/i, ""), s = f(), a = r ? `renderer:${s || r}` : window.location.hash ? `renderer${window.location.hash}` : "renderer";
    n.send("log:renderer", {
      level: e,
      source: a,
      args: t.map((v) => u(v)),
      context: {
        windowKind: s,
        path: window.location.pathname,
        hash: window.location.hash
      }
    });
  } catch {
  }
}
k.exposeInMainWorld("electron", {
  // 连接管理
  bridge: {
    getSession: () => n.invoke("bridge:getSession"),
    sendMessage: (e) => n.invoke("bridge:sendMessage", e),
    sendTouch: (e, t, o) => n.invoke("bridge:sendTouch", e, t, o),
    sendState: (e, t) => n.invoke("bridge:sendState", e, t),
    onPerformShow: (e) => i("perform:show", e),
    onPerformInterrupt: (e) => i("perform:interrupt", e)
  },
  bridgeLifecycle: {
    getSnapshot: () => n.invoke("bridgeLifecycle:getSnapshot"),
    connect: () => n.invoke("bridgeLifecycle:connect"),
    disconnect: () => n.invoke("bridgeLifecycle:disconnect"),
    onStateChanged: (e) => i("bridgeLifecycle:stateChanged", e)
  },
  // 窗口管理
  window: {
    openSettings: (e) => n.invoke("window:openSettings", e),
    closeSettings: () => n.invoke("window:closeSettings"),
    minimizeCurrent: () => n.invoke("window:minimizeCurrent"),
    toggleMaximizeCurrent: () => n.invoke("window:toggleMaximizeCurrent"),
    isMaximizedCurrent: () => n.invoke("window:isMaximizedCurrent"),
    closeCurrent: () => n.invoke("window:closeCurrent"),
    notifyRendererReady: (e) => n.invoke("window:notifyRendererReady", e),
    closeWelcome: () => n.invoke("window:closeWelcome"),
    getScreenshotSettings: () => n.invoke("window:getScreenshotSettings"),
    updateScreenshotSettings: (e) => n.invoke("window:updateScreenshotSettings", e),
    onMaximizedChanged: (e) => i("window:maximizedChanged", e),
    openExternal: (e) => n.invoke("window:openExternal", e),
    openResource: (e, t) => n.invoke("window:openResource", e, t),
    saveResource: (e, t) => n.invoke("window:saveResource", e, t),
    getAppVersion: () => n.invoke("window:getAppVersion"),
    getPlatformCapabilities: () => n.invoke("window:getPlatformCapabilities"),
    // 窗口事件监听
    startWatching: () => n.invoke("window:startWatching"),
    getActiveWindow: () => n.invoke("window:getActiveWindow"),
    getWindowHistory: () => n.invoke("window:getWindowHistory"),
    getAllWindows: () => n.invoke("window:getAllWindows"),
    buildAIContext: () => n.invoke("window:buildAIContext"),
    getWatcherConfig: () => n.invoke("window:getWatcherConfig"),
    updateWatcherConfig: (e) => n.invoke("window:updateWatcherConfig", e),
    resetWatcherConfig: () => n.invoke("window:resetWatcherConfig"),
    downloadCubismCore: () => n.invoke("window:downloadCubismCore"),
    toggleSettingsPin: () => n.invoke("window:toggleSettingsPin"),
    isSettingsPinned: () => n.invoke("window:isSettingsPinned"),
    onWindowEvent: (e) => {
      const t = (o, r) => e(r);
      return n.on("window:event", t), () => n.removeListener("window:event", t);
    }
  },
  desktopBehavior: {
    getPreferences: () => n.invoke("desktopBehavior:getPreferences"),
    updatePreferences: (e) => n.invoke("desktopBehavior:updatePreferences", e),
    getSnapshot: () => n.invoke("desktopBehavior:getSnapshot"),
    setMousePassthrough: (e) => n.invoke("desktopBehavior:setMousePassthrough", e),
    setModelReady: (e) => n.invoke("desktopBehavior:setModelReady", e),
    requestReveal: (e) => n.invoke("desktopBehavior:requestReveal", e),
    onSnapshotChanged: (e) => i("desktopBehavior:snapshotChanged", e)
  },
  // 设置窗口专用
  settings: {
    getPendingPage: () => n.invoke("settings:getPendingPage"),
    onNavigateTo: (e) => i("settings:navigateTo", e)
  },
  // 用户配置
  user: {
    setUserName: (e) => n.invoke("user:setUserName", e),
    getUserName: () => n.invoke("user:getUserName"),
    getUserId: () => n.invoke("user:getUserId")
  },
  // 连接配置（主进程持久化）
  connectionSettings: {
    load: () => n.invoke("connectionSettings:load"),
    save: (e) => n.invoke("connectionSettings:save", e),
    migrateLegacy: (e) => n.invoke("connectionSettings:migrateLegacy", e),
    onChanged: (e) => i("connectionSettings:changed", e)
  },
  connectionBehaviorSettings: {
    load: () => n.invoke("connectionBehaviorSettings:load"),
    save: (e) => n.invoke("connectionBehaviorSettings:save", e),
    migrateLegacy: (e) => n.invoke("connectionBehaviorSettings:migrateLegacy", e),
    onChanged: (e) => i("connectionBehaviorSettings:changed", e)
  },
  // 历史记录
  history: {
    getMessages: (e) => n.invoke("history:getMessages", e),
    saveMessage: (e) => n.invoke("history:saveMessage", e),
    savePerformance: (e) => n.invoke("history:savePerformance", e),
    updateStatistics: (e) => n.invoke("history:updateStatistics", e),
    getStatistics: (e, t) => n.invoke("history:getStatistics", e, t),
    getAverageResponseTime: (e, t) => n.invoke("history:getAverageResponseTime", e, t),
    clearHistory: () => n.invoke("history:clearHistory")
  },
  storage: {
    getOverview: () => n.invoke("storage:getOverview")
  },
  // 模型管理
  model: {
    selectFolder: () => n.invoke("model:selectFolder"),
    import: (e, t) => n.invoke("model:import", e, t),
    getList: () => n.invoke("model:getList"),
    delete: (e) => n.invoke("model:delete", e),
    prepareLoad: (e) => n.invoke("model:prepareLoad", e),
    getCatalog: (e) => n.invoke("model:getCatalog", e),
    pipeline: (e) => n.invoke("model:pipeline", e),
    onPipeline: (e) => i("model:pipeline", e),
    replyPipeline: (e) => n.send("model:pipelineResult", e),
    previewMotion: (e) => n.invoke("model:previewMotion", e),
    previewExpression: (e) => n.invoke("model:previewExpression", e),
    captureThumbnail: () => n.invoke("model:captureThumbnail"),
    getParameters: () => n.invoke("model:getParameters"),
    setParameter: (e) => n.invoke("model:setParameter", e),
    clearParameter: (e) => n.invoke("model:clearParameter", { id: e }),
    onGetParameters: (e) => i("model:getParameters", e),
    replyParameters: (e) => n.send("model:parameterSnapshot", e),
    onSetParameter: (e) => i("model:setParameter", e),
    onClearParameter: (e) => i("model:clearParameter", e),
    onPreviewMotion: (e) => i("model:previewMotion", e),
    onPreviewExpression: (e) => i("model:previewExpression", e),
    getExpressionTypes: (e) => n.invoke("model:getExpressionTypes", e),
    saveExpressionTypes: (e, t) => n.invoke("model:saveExpressionTypes", e, t),
    load: (e) => n.invoke("model:load", e),
    onLoad: (e) => i("model:load", e)
  },
  modelConfig: {
    load: (e) => n.invoke("modelConfig:load", e),
    save: (e) => n.invoke("modelConfig:save", e),
    delete: (e) => n.invoke("modelConfig:delete", e),
    ensure: (e) => n.invoke("modelConfig:ensure", e)
  },
  // 全局快捷键
  shortcut: {
    register: (e) => n.invoke("shortcut:register", e),
    unregister: () => n.invoke("shortcut:unregister"),
    isRegistered: (e) => n.invoke("shortcut:isRegistered", e),
    setRecordingState: (e) => n.invoke("shortcut:setRecordingState", e),
    onRecordingStart: (e) => i("shortcut:recording-start", e),
    onRecordingStop: (e) => i("shortcut:recording-stop", e)
  },
  // 日志
  log: {
    debug: (...e) => g("debug", e),
    info: (...e) => g("info", e),
    warn: (...e) => g("warn", e),
    error: (...e) => g("error", e),
    getDirectory: () => n.invoke("log:getDirectory"),
    openDirectory: () => n.invoke("log:openDirectory"),
    setLevel: (e) => n.invoke("log:setLevel", e),
    getConfig: () => n.invoke("log:getConfig"),
    exportBundle: (e) => n.invoke("log:exportBundle", e)
  },
  // 自动更新
  update: {
    check: () => n.invoke("update:check"),
    getState: () => n.invoke("update:getState"),
    getSettings: () => n.invoke("update:getSettings"),
    updateSettings: (e) => n.invoke("update:updateSettings", e),
    quitAndInstall: () => n.invoke("update:quitAndInstall"),
    onStateChanged: (e) => i("update:stateChanged", e)
  },
  // 语言设置
  locale: {
    set: (e) => n.invoke("locale:set", e)
  }
});
