import * as React from "react";
import { enUS, type MessageTree, type MessageValue, zhCN } from "./messages";

export type LocaleCode = "en-US" | "zh-CN";

export type LocaleDefinition = Readonly<{
    code: LocaleCode;
    label: string;
    direction: "ltr" | "rtl";
    messages: MessageTree;
}>;

export const SUPPORTED_LOCALES: readonly LocaleDefinition[] = [
    { code: "en-US", label: "English (US)", direction: "ltr", messages: enUS },
    { code: "zh-CN", label: "简体中文", direction: "ltr", messages: zhCN },
];

const STORAGE_KEY = "mitmweb.locale";
const DEFAULT_LOCALE: LocaleCode = "en-US";

function isLocaleCode(value: string): value is LocaleCode {
    return SUPPORTED_LOCALES.some((locale) => locale.code === value);
}

export function resolveLocale(value: string | undefined): LocaleCode {
    if (value && isLocaleCode(value)) return value;
    if (value?.toLowerCase().startsWith("zh")) return "zh-CN";
    return DEFAULT_LOCALE;
}

function getValue(messages: MessageTree, key: string): string | undefined {
    const value = key.split(".").reduce<MessageValue | undefined>(
        (current, part) =>
            current && typeof current !== "string" ? current[part] : undefined,
        messages,
    );
    return typeof value === "string" ? value : undefined;
}

export function translate(key: string, locale: LocaleCode): string {
    const localeMessages = SUPPORTED_LOCALES.find((item) => item.code === locale)?.messages;
    return (localeMessages && getValue(localeMessages, key)) ?? getValue(enUS, key) ?? key;
}

type I18nContextValue = Readonly<{
    locale: LocaleCode;
    setLocale: (value: string) => void;
    t: (key: string) => string;
}>;

const I18nContext = React.createContext<I18nContextValue | undefined>(undefined);

function initialLocale(): LocaleCode {
    try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) return resolveLocale(saved);
    } catch {
        // Storage can be unavailable in private or embedded browser contexts.
    }
    return resolveLocale(navigator.languages[0] ?? navigator.language);
}

export function I18nProvider({ children }: Readonly<{ children: React.ReactNode }>) {
    const [locale, setCurrentLocale] = React.useState<LocaleCode>(initialLocale);
    const setLocale = React.useCallback((value: string) => {
        const nextLocale = resolveLocale(value);
        setCurrentLocale(nextLocale);
        try {
            window.localStorage.setItem(STORAGE_KEY, nextLocale);
        } catch {
            // A locale preference is non-critical; continue for this session.
        }
    }, []);
    const definition = SUPPORTED_LOCALES.find((item) => item.code === locale)!;

    React.useEffect(() => {
        document.documentElement.lang = locale;
        document.documentElement.dir = definition.direction;
    }, [definition.direction, locale]);

    const value = React.useMemo<I18nContextValue>(
        () => ({ locale, setLocale, t: (key) => translate(key, locale) }),
        [locale, setLocale],
    );
    return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslation(): I18nContextValue {
    const context = React.useContext(I18nContext);
    if (!context) throw new Error("useTranslation must be used within I18nProvider");
    return context;
}

export function validateLocaleResources(base: MessageTree, candidate: MessageTree, path = ""): string[] {
    const errors: string[] = [];
    for (const key of Object.keys(base)) {
        const currentPath = path ? `${path}.${key}` : key;
        const source = base[key];
        const target = candidate[key];
        if (target === undefined) errors.push(`missing:${currentPath}`);
        else if (typeof source !== typeof target) errors.push(`type:${currentPath}`);
        else if (typeof source !== "string" && typeof target !== "string") errors.push(...validateLocaleResources(source, target, currentPath));
    }
    for (const key of Object.keys(candidate)) {
        if (!(key in base)) errors.push(`orphan:${path ? `${path}.` : ""}${key}`);
    }
    return errors;
}
