import React, {useContext} from 'react';
import {useFetch} from "react-admin-base";
import NotEnabledWarning from "../components/NotEnabledWarning";
import Themes from "react-admin-base-falcon/lib/esm/Themes";

const UserContext = React.createContext();

export const ADMIN = 512;
export const MANAGER = 256;
export const ACCOUNTANT = 128;
export const OPERATIONS = 64;
export const CUSTOMER = 8;

export function useUser() {
    return useContext(UserContext);
}

export function UserProvider({children}) {
    const [user] = useFetch('/user/me');

    if (!user)
        return null;

    if (user.company && !user.company.enabled)
        return <Themes>
            <UserContext.Provider value={user}>
                <NotEnabledWarning />
            </UserContext.Provider>
        </Themes>;

    return <UserContext.Provider value={user}>
        {children}
    </UserContext.Provider>
}

export function useCheckRole() {
    const user = useUser();
    return function(role) {
        return (user.type & role) > 0;
    };
}
