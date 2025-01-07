import React, {useMemo} from 'react';
import {ApiSelect, CreateSelect, Relative} from "react-admin-base-bootstrap";
import {ADMIN, useCheckRole, useUser} from "../providers/UserProvider";
import UserEntity from "../pages/User/UserEntity";
import BookEntity from "../pages/Book/BookEntity.jsx";
import MemberEntity from '../pages/Member/MemberEntity';

export function LanguageSelect(props) {
    return <ApiSelect url="/language" {...props}>
        {row => <>
            {row.icon && <Relative><img style={{width: '16px', height: '16px', marginRight: '5px'}} src={row.icon.access_url} alt={row.name}/></Relative>}
            {row.name}
        </>}
    </ApiSelect>;
}

export const UserRoles = {
    '512': 'Admin',
    '256': 'Manager',
};

export function BookLabel({ row }) {
  return <div>
    {row.name} <b>({row.author})</b><br />
    <b>{row.isbn}</b>
  </div>;
}

export function BookSelect(props) {
    return <AutoSelect
        role={ADMIN }
        Component={BookEntity}
        url="/book"
        {...props}
    >
    {row => <BookLabel row={row} />}
    </AutoSelect>;
}

export function MemberLabel({ row }) {
  return <div>
    {row.name}<br />
    <b>{row.email}</b>
  </div>;
}

export function MemberSelect(props) {
    return <AutoSelect
        role={ADMIN}
        Component={MemberEntity}
        url="/member"
        {...props}
    >
      {row => <MemberLabel row={row} />}
    </AutoSelect>;
}

export function useUserRoles() {
    const user = useUser();

    const userType = user.type;
    return useMemo(() => Object.fromEntries(Object.entries(UserRoles)
        .filter(([id, value]) => id <= userType)), [userType]);
}

export function UserRoleSelect(props) {
    const roles = useUserRoles();

    return <MapSelect
        staticOptions={roles}
        {...props}
    />;
}

function AutoSelect({ role, Component, ...props }) {
    const hasRole = useCheckRole();

    if (hasRole(role))
        return <CreateSelect
            Component={Component}
            {...props}
        />;

    return <ApiSelect
        {...props}
    />;
}

export function MapSelect(props) {
    const {value, onChange, staticOptions} = props;

    const options = useMemo(() => Object.entries(staticOptions).map(a => ({id: +a[0], name: a[1]})), [staticOptions]);

    const option = props.value && options.find(a => a.id === props.value);

    return <ApiSelect
        {...props}
        staticOptions={options}
        value={option || null}
        onChange={a => onChange(a && a.id)}
    />;
}


export function UserSelect(props) {
    return <AutoSelect
        role={ADMIN}
        Component={UserEntity}
        url="/user?sort=id&desc=false"
        filterOption={_ => true}
        {...props}
        >
        { row => <><b>{row.first_name} {row.last_name}</b> ({row.email})</> }
    </AutoSelect>;
}
