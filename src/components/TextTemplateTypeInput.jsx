import MaskInput from "./MaskInput";

const TextTemplateTypes = {
    '1': 'Rechnung',
    '2': 'Guttschrift',
    '4': 'Proforma',
    '8': 'Transaction'
};

export default function TextTemplateTypeInput(props) {
  return <MaskInput
    {...props}
    keys={TextTemplateTypes}
  />;
}
