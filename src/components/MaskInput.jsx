import {CheckBox} from "react-admin-base-bootstrap";

export default function MaskInput({ value, onChange, keys, mask = 0 }) {
    return <div>
        {
            Object.entries(keys)
                .map(([id,label]) => <CheckBox
                    label={label}
                    checked={(value & +id) === +id}
                    onChange={e => onChange((value || 0) ^ +id)}
                    disabled={(mask & +id) == +id}
                />)
        }
    </div>;
}
