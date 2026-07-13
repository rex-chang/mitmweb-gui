import * as React from "react";
import Local from "./Modes/Local";
import Regular from "./Modes/Regular";
import Wireguard from "./Modes/Wireguard";
import Reverse from "./Modes/Reverse";
import { useAppSelector } from "../ducks";
import Transparent from "./Modes/Transparent";
import Socks from "./Modes/Socks";
import Upstream from "./Modes/Upstream";
import Dns from "./Modes/Dns";
import MissingMode from "./Modes/MissingMode";
import { useTranslation } from "../i18n";

export default function Modes() {
    const { t } = useTranslation();
    const { platform, localModeUnavailable } = useAppSelector(
        (state) => state.backendState,
    );

    return (
        <div className="modes">
            <h2>{t("capture.interceptTraffic")}</h2>
            <p>{t("capture.description")}</p>

            <div className="modes-category green-left-border">
                <h3>{t("capture.recommended")}</h3>
                <div className="modes-container">
                    <Regular />
                    {localModeUnavailable !== null ? (
                        <MissingMode
                            title={t("capture.localRedirect")}
                            description={localModeUnavailable}
                        />
                    ) : (
                        <Local />
                    )}
                    <Wireguard />
                    <Reverse />
                </div>
            </div>
            <div className="modes-category gray-left-border">
                <h3>{t("capture.advanced")}</h3>
                <div className="modes-container">
                    <Socks />
                    <Upstream />
                    <Dns />
                    {!platform.startsWith("win32") ? (
                        <Transparent />
                    ) : (
                        <MissingMode
                            title={t("capture.transparentProxy")}
                            description={t("capture.transparentUnsupported")}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
