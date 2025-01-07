import {Input} from "reactstrap";
import {Field} from "./Field";

export default function CustomBrokerInput({value, onChange}) {
    return <>
        <Field translate="CUSTOMS_COMPANY_NAME">
            <Input
                type="text"
                value={value?.company_name || ''}
                onChange={a => onChange({...(value || {}), company_name: a.currentTarget.value})}
            />
        </Field>
        <Field translate="CUSTOMS_NAME">
            <Input
                type="text"
                value={value?.name || ''}
                onChange={a => onChange({...(value || {}), name: a.currentTarget.value})}
            />
        </Field>
        <Field translate="CUSTOMS_EMAIL" type="email">
            <Input
                type="text"
                value={value?.email || ''}
                onChange={a => onChange({...(value || {}), email: a.currentTarget.value})}
            />
        </Field>
        <Field translate="CUSTOMS_PHONE">
            <Input
                type="text"
                value={value?.phone || ''}
                onChange={a => onChange({...(value || {}), phone: a.currentTarget.value})}
            />
        </Field>
        <Field translate="CUSTOMS_ADDRESS">
            <Input
                type="text"
                value={value?.address || ''}
                onChange={a => onChange({...(value || {}), address: a.currentTarget.value})}
            />
        </Field>
    </>;
}
