import React, {useCallback, useMemo, useRef} from "react";
import {useSearchParams} from "react-router-dom";
import {useFetch} from "react-admin-base";

export function useCustomDefParams(initialParams, currentParams, deps) {
    const used = useRef(false);

    return useMemo(function () {
        if (used.current) {
            return {...currentParams()};
        } else {
            used.current = true;
            return {...initialParams, ...currentParams()};
        }
    }, [used, currentParams, ...deps]);
}

export function useFilterParam(param) {
    const [searchParams, setSearchParams] = useSearchParams();

    const ref = useRef(searchParams);
    ref.current = searchParams;

    const value = useMemo(() => searchParams.get(param), [searchParams, param]);
    const onChange = useCallback(function (value) {
        if (!value && value !== 0) {
            ref.current.delete(param);
        } else {
            ref.current.set(param, value);
        }

        setSearchParams(ref.current);
    }, [ref]);

    return useMemo(() => [value, onChange], [value, onChange]);
}

export function QuerySelect({qkey, url, children}) {
    const [id, setId] = useFilterParam(qkey);
    const [data] = useFetch(id && (url + id));
    const child = React.Children.only(children);

    return React.cloneElement(child, {
        value: data,
        onChange: a => setId((a && a.id) || a)
    });
}
