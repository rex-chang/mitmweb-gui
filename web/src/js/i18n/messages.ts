export interface MessageTree {
    readonly [key: string]: string | MessageTree;
}

export type MessageValue = string | MessageTree;

type ResourceSchema<T> = {
    readonly [K in keyof T]: T[K] extends string ? string : ResourceSchema<T[K]>;
};

export const enUS = {
    common: {
        cancel: "Cancel",
        close: "Close",
        copy: "Copy",
        copied: "Copied!",
        save: "Save",
    },
    navigation: {
        capture: "Capture",
        file: "File",
        flow: "Flow",
        flowList: "Flow List",
        options: "Options",
    },
    file: {
        clearAll: "Clear All",
        clearConfirm: "Delete all flows?",
        installCertificates: "Install Certificates",
        open: "Open...",
        saveFiltered: "Save filtered",
    },
    options: {
        commandBar: "Command Bar",
        edit: "Edit Options",
        editor: "Options Editor",
        eventLog: "Event Log",
        displayCommandBar: "Display Command Bar",
        displayEventLog: "Display Event Log",
        language: "Language",
        open: "Open Options",
        quick: "Quick Options",
        stripCache: "Strip cache headers",
        sslInsecure: "Don't verify server certificates",
        useHostHeader: "Use host header for display",
        view: "View Options",
    },
    capture: {
        advanced: "Advanced",
        description: "Configure how you want to intercept traffic with mitmproxy.",
        interceptTraffic: "Intercept Traffic",
        localRedirect: "Local Redirect Mode",
        recommended: "Recommended",
        transparentProxy: "Transparent Proxy",
        transparentUnsupported: "This mode is only supported on Linux and macOS.",
    },
    command: {
        argumentSuggestion: "Argument suggestion:",
        availableCommands: "Available Commands:",
        enter: "Enter command",
        result: "Command Result",
        signatureHelp: "Signature help:",
    },
    error: {
        crashed: "mitmproxy has crashed.",
        report: "Please lodge a bug report at",
    },
    flowTable: {
        comment: "Comment",
        method: "Method",
        path: "Path",
        size: "Size",
        startTime: "Start time",
        status: "Status",
        time: "Time",
        version: "Version",
    },
} as const satisfies MessageTree;

export const zhCN = {
    common: {
        cancel: "取消",
        close: "关闭",
        copy: "复制",
        copied: "已复制！",
        save: "保存",
    },
    navigation: {
        capture: "捕获",
        file: "文件",
        flow: "流量",
        flowList: "流量列表",
        options: "选项",
    },
    file: {
        clearAll: "清除全部",
        clearConfirm: "要删除所有流量吗？",
        installCertificates: "安装证书",
        open: "打开…",
        saveFiltered: "保存筛选结果",
    },
    options: {
        commandBar: "命令栏",
        edit: "编辑选项",
        editor: "选项编辑器",
        eventLog: "事件日志",
        displayCommandBar: "显示命令栏",
        displayEventLog: "显示事件日志",
        language: "语言",
        open: "打开选项",
        quick: "快捷选项",
        stripCache: "移除缓存请求头",
        sslInsecure: "不验证服务器证书",
        useHostHeader: "使用 Host 请求头显示地址",
        view: "视图选项",
    },
    capture: {
        advanced: "高级",
        description: "配置 mitmproxy 拦截流量的方式。",
        interceptTraffic: "拦截流量",
        localRedirect: "本地重定向模式",
        recommended: "推荐",
        transparentProxy: "透明代理",
        transparentUnsupported: "此模式仅支持 Linux 和 macOS。",
    },
    command: {
        argumentSuggestion: "参数建议：",
        availableCommands: "可用命令：",
        enter: "输入命令",
        result: "命令结果",
        signatureHelp: "签名帮助：",
    },
    error: {
        crashed: "mitmproxy 已崩溃。",
        report: "请在以下地址提交错误报告：",
    },
    flowTable: {
        comment: "备注",
        method: "方法",
        path: "路径",
        size: "大小",
        startTime: "开始时间",
        status: "状态",
        time: "耗时",
        version: "版本",
    },
} as const satisfies ResourceSchema<typeof enUS>;
