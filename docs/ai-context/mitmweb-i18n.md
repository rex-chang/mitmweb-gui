# mitmweb i18n 维护说明

## 运行边界

国际化仅位于 `web/src/js/i18n`，不改变 Python 代理核心、CLI 参数或捕获到的网络报文。`I18nProvider` 在 React 根节点内维护语言偏好；偏好键为 `mitmweb.locale`。

## 当前语言

`en-US` 是资源结构基准，`zh-CN` 是完整中文翻译。语言注册位于 `web/src/js/i18n/index.tsx` 的 `SUPPORTED_LOCALES`；未知语言、非法持久化值与缺失文案均回退到英文。

## 新增语言

1. 在 `messages.ts` 按 `enUS` 的完全相同层级增加语言资源。
2. 使用 `satisfies typeof enUS` 让 TypeScript 校验字段结构。
3. 在 `SUPPORTED_LOCALES` 注册 locale code、原生显示名、文本方向和资源。
4. 执行 `pnpm test:i18n`；它会校验语言选择、回退和资源结构。
5. 不翻译 HTTP 报文、Header、URL、协议字段与后端返回的原始数据。

## 上游同步

先合并上游 `main`，再单独提交 i18n 改动。上游新增 UI 文案时，将其移入 `enUS`，更新所有已注册语言，并在组件中通过 `useTranslation().t("namespace.key")` 读取。
