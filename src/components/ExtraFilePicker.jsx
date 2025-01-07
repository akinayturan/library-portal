import {useMemo} from "react";
import {MultiFilePicker} from "react-admin-base-bootstrap";

export default function ExtraFilePicker({ value, onChange, type, ...props }) {
  const items = useMemo(() => value?.filter(a => a.type === type)?.map(a => a.file), [value]);

  return <MultiFilePicker
    value={items}
    onChange={items => onChange((value || []).filter(a => a.type !== type).concat(items.map(a => ({file: a, type}))))}
  />;
}
