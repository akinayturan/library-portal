import {useReducer} from "react";
import CompanyEntity from "../pages/Company/CompanyEntity";
import {ACCOUNTANT, ADMIN, useCheckRole} from "../providers/UserProvider";

export default function ComponentLink({component, id, children}) {
    const [show, toggle] = useReducer((a, e) => {
        e?.preventDefault?.();
        return e?.id ? a : !a;
    }, false);

    const Comp = component;
    return <>
    {show && <Comp id={id} onReload={toggle}/>}
        <a href="#" onClick={toggle}>
            {children}
        </a>
    </>;
}

export function CompanySpan({value}) {
    const hasRole = useCheckRole();

    if (!value)
        return <>-</>;

    if (!hasRole(ADMIN | ACCOUNTANT))
        return value.name;

    return <ComponentLink component={CompanyEntity} id={value.id}>
        {value.name}
    </ComponentLink>
}
