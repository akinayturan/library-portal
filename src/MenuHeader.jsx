import React, {useCallback, useState} from 'react';
import {Header} from 'react-admin-base-falcon';
import {Dropdown, DropdownItem, DropdownMenu, DropdownToggle} from "reactstrap";
import {FormattedMessage} from "react-intl";
import {Link} from "react-router-dom";
import {useUser} from "./providers/UserProvider";
import {useAuth} from "react-admin-base";
import {LanguageSwitcher, useIsMobile} from "react-admin-base-bootstrap";

export default function MenuHeader() {
    return <Header>
        <LanguageSwitcher/>
        <UserPart />
    </Header>;
}

function UserPart() {
    const user = useUser();
    const [api] = useAuth();
    const [show, setShow] = useState(false);
    const isMobile = useIsMobile();

    const logout = useCallback(function () {
        api.logout();
    }, [api]);

    return <Dropdown isOpen={show} toggle={() => setShow(!show)}>
        <DropdownToggle nav caret>
            <FormattedMessage
                id="HELLO_USER"
                values={{
                    name: <b>{user.first_name || user.last_name ? [user.first_name, user.last_name].join(" ") : user.email}</b>
                }}
            />
        </DropdownToggle>
        <DropdownMenu end>
            {isMobile && <>
                <DropdownItem tag={Link} to="/"><FormattedMessage id={"PORTAL"}/></DropdownItem>
                <DropdownItem divider/>
            </>}
            <DropdownItem tag={Link} to="/profile"><FormattedMessage id={"MY_PROFILE"}/></DropdownItem>
            <DropdownItem divider/>
            <DropdownItem onClick={logout}><FormattedMessage id={"LOGOUT"}/></DropdownItem>
        </DropdownMenu>
    </Dropdown>;
}