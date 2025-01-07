import {useMemo} from "react";
import {MultiValue} from "react-admin-base";
import {ApiSelect} from "react-admin-base-bootstrap";
import {Button, Input, Table} from "reactstrap";
import {Field} from "./Field";

function Text({ value, onChange, disabled }) {
    return <Input
        type="text"
        value={value || ''}
        onChange={a => onChange(a.currentTarget.value)}
        disabled={disabled}
    />;
}

function TextArea({ value, onChange, disabled }) {
    return <Input
        type="textarea"
        value={value || ''}
        onChange={a => onChange(a.currentTarget.value)}
        rows={4}
        disabled={disabled}
    />;
}

const types = {
    1: ['Text', Text],
    2: ['Textarea', TextArea]
};

export function CustomField({ type, value, onChange, disabled }) {
    const Component = types[type][1];

    return <Component
        value={value}
        onChange={a => onChange(a)}
        disabled={disabled}
    />;
}

export function CustomFieldsEditor({ fields, value, onChange, disabled }) {
    if (!fields)
        return null;

    return <>
    { Object.entries(fields).map(([key, type]) => {
        const Component = types[type][1];

        return <Field key={key} title={key}>
            <Component
                value={value && value[key]}
                onChange={a => onChange({ ...(value || {}), [key]: a })}
                disabled={disabled}
            />
        </Field>;
    }) }
    </>;
}

export function CustomFieldTypeSelect(props) {
    const { value, onChange } = props;

    const values = useMemo(() => Object.entries(types).map(a => ({ id: a[0], name: a[1][0] })), [types]);

    return <ApiSelect
        {...props}
        value={+value && { id: value, name: types[value][0] }}
        onChange={a => onChange((a && +a.id) || null)}
        staticOptions={values}
    />;
}

export default function CustomFields({ value, onChange, disabled }) {
    return <Table>
        <thead>
            <th>Name</th>
            <th style={{ width: '20%' }}>Type</th>
            <th />
        </thead>
        <tbody>
            <MultiValue add value={Object.entries(value || {})} onChange={a => onChange(Object.fromEntries(a))}>
                {
					(row, onChange, index) => <tr key={index}>
                        <td>
                            <Input
                                type="text"
                                value={(row && row[0]) || ''}
                                onChange={a => onChange([a.currentTarget.value, (row && row[1]) || 1])}
                                disabled={disabled}
                            />
                        </td>
                        <td>
                            <CustomFieldTypeSelect
                                value={(row && row[1]) || 1}
                                onChange={type => onChange([row[0], type])}
                                disabled={disabled || !row}
                            />
                        </td>
                        <td className="min">
                            <Button type="button" color="danger" disabled={!row} outline onClick={_ => onChange(null)}>
                                <i className="fas fa-trash" />
                            </Button>
                        </td>
                    </tr>
				}
            </MultiValue>
        </tbody>
    </Table>;
}
