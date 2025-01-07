import {Field} from "./Field";
import {CustomFieldsEditor} from "./CustomFields";
import {TextTemplateSelect} from "./Selects";

export default function TextInput({ title, value, onChange, type = -1, disabled = false }) {
    return <>
        <Field translate={title}>
            <TextTemplateSelect
                value={value?.template || null}
                onChange={template => onChange({ template })}
                disabled={disabled}
                type={type}
            />
        </Field>
        <CustomFieldsEditor
            fields={value?.template?.custom_fields}
            value={value?.custom_fields}
            onChange={custom_fields => onChange({ template: value.template, custom_fields })}
            disabled={disabled}
        />
    </>;
}
