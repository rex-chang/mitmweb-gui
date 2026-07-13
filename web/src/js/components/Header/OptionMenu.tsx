import * as React from "react";
import { CommandBarToggle, EventlogToggle, OptionsToggle } from "./MenuToggle";
import Button from "../common/Button";
import DocsLink from "../common/DocsLink";
import HideInStatic from "../common/HideInStatic";
import * as modalActions from "../../ducks/ui/modal";
import { useAppDispatch } from "../../ducks";
import { SUPPORTED_LOCALES, useTranslation } from "../../i18n";

OptionMenu.title = "Options";

export default function OptionMenu() {
    const { locale, setLocale, t } = useTranslation();
    const dispatch = useAppDispatch();
    const openOptions = () => modalActions.setActiveModal("OptionModal");

    return (
        <div>
            <HideInStatic>
                <div className="menu-group">
                    <div className="menu-content">
                        <Button
                            title={t("options.open")}
                            icon="settings"
                            iconClassName="text-primary"
                            onClick={() => dispatch(openOptions())}
                        >
                            {t("options.edit")}
                        </Button>
                    </div>
                    <div className="menu-legend">{t("options.editor")}</div>
                </div>

                <div className="menu-group">
                    <div className="menu-content">
                        <OptionsToggle name="anticache">
                            {t("options.stripCache")} {" "}
                            <DocsLink resource="overview/features/#anticache" />
                        </OptionsToggle>
                        <OptionsToggle name="showhost">
                            {t("options.useHostHeader")} {" "}
                            <DocsLink resource="concepts/options/#showhost" />
                        </OptionsToggle>
                        <OptionsToggle name="ssl_insecure">
                            {t("options.sslInsecure")} {" "}
                            <DocsLink resource="concepts/options/#ssl_insecure" />
                        </OptionsToggle>
                    </div>
                    <div className="menu-legend">{t("options.quick")}</div>
                </div>
            </HideInStatic>

            <div className="menu-group">
                <div className="menu-content">
                    <EventlogToggle />
                    <CommandBarToggle />
                    <label>
                        {t("options.language")}
                        <select value={locale} onChange={(event) => setLocale(event.target.value)}>
                            {SUPPORTED_LOCALES.map((item) => (
                                <option key={item.code} value={item.code}>{item.label}</option>
                            ))}
                        </select>
                    </label>
                </div>
                <div className="menu-legend">{t("options.view")}</div>
            </div>
        </div>
    );
}
