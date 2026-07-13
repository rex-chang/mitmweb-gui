import * as React from "react";
import { render, screen, userEvent } from "../../__tests__/test-utils";
import {
    I18nProvider,
    resolveLocale,
    translate,
    useTranslation,
    validateLocaleResources,
} from "../index";
import { enUS, zhCN } from "../messages";

function LocaleProbe() {
    const { locale, setLocale, t } = useTranslation();
    return (
        <>
            <output data-testid="locale">{locale}</output>
            <output data-testid="copy">{t("common.save")}</output>
            <button onClick={() => setLocale("zh-CN")}>switch</button>
        </>
    );
}

describe("i18n", () => {
    beforeEach(() => window.localStorage.clear());

    it("resolves locales and falls back to English", () => {
        expect(resolveLocale("zh-CN")).toBe("zh-CN");
        expect(resolveLocale("zh")).toBe("zh-CN");
        expect(resolveLocale("de-DE")).toBe("en-US");
        expect(translate("common.save", "zh-CN")).toBe("保存");
        expect(translate("missing.key", "zh-CN")).toBe("missing.key");
    });

    it("persists an explicit language choice and updates document metadata", async () => {
        const user = userEvent.setup();
        render(<I18nProvider><LocaleProbe /></I18nProvider>);
        await user.click(screen.getByRole("button", { name: "switch" }));
        expect(screen.getByTestId("locale")).toHaveTextContent("zh-CN");
        expect(screen.getByTestId("copy")).toHaveTextContent("保存");
        expect(window.localStorage.getItem("mitmweb.locale")).toBe("zh-CN");
        expect(document.documentElement.lang).toBe("zh-CN");
    });

    it("keeps locale resource schemas identical", () => {
        expect(validateLocaleResources(enUS, zhCN)).toEqual([]);
    });
});
