import * as React from "react";
import FileChooser from "../common/FileChooser";
import Dropdown, { Divider, MenuItem } from "../common/Dropdown";
import Icon from "../common/Icon";
import * as flowsActions from "../../ducks/flows";
import HideInStatic from "../common/HideInStatic";
import { useAppDispatch, useAppSelector } from "../../ducks";
import { FilterName } from "../../ducks/ui/filter";
import { useTranslation } from "../../i18n";

export default React.memo(function FileMenu() {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const filter = useAppSelector(
        (state) => state.ui.filter[FilterName.Search],
    );
    return (
        <Dropdown
            className="pull-left special"
            text={t("navigation.file")}
            options={{ placement: "bottom-start" }}
        >
            <li>
                <FileChooser
                    icon="openFolder"
                    text={` ${t("file.open")}`}
                    onClick={
                        // stop event propagation: we must keep the input in DOM for upload to work.
                        (e) => e.stopPropagation()
                    }
                    onOpenFile={(file) => {
                        dispatch(flowsActions.upload(file));
                        document.body.click(); // "restart" event propagation
                    }}
                />
            </li>
            <MenuItem onClick={() => location.replace("/flows/dump")}>
                <Icon name="save" />
                {` ${t("common.save")}`}
            </MenuItem>
            <MenuItem
                onClick={() => location.replace("/flows/dump?filter=" + filter)}
            >
                <Icon name="save" />
                {` ${t("file.saveFiltered")}`}
            </MenuItem>
            <MenuItem
                onClick={() =>
                    confirm(t("file.clearConfirm")) &&
                    dispatch(flowsActions.clear())
                }
            >
                <Icon name="delete" />
                {` ${t("file.clearAll")}`}
            </MenuItem>
            <HideInStatic>
                <Divider />
                <li>
                    <a href="http://mitm.it/" target="_blank" rel="noreferrer">
                        <Icon name="external" />
                        {` ${t("file.installCertificates")}`}
                    </a>
                </li>
            </HideInStatic>
        </Dropdown>
    );
});
