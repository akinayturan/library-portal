import {useReducer} from "react";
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
