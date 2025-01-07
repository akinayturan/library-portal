import {CustomFieldsEditor} from "./CustomFields";

export default function TextInput({ title, value, onChange, type = -1, disabled = false }) {
    return <>

        <CustomFieldsEditor
            fields={value?.template?.custom_fields}
            value={value?.custom_fields}
            onChange={custom_fields => onChange({ template: value.template, custom_fields })}
            disabled={disabled}
        />
    </>;
}
