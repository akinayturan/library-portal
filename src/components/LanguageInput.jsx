import {Input, InputGroup, InputGroupText} from "reactstrap";
import {useLanguageTab} from "./LanguageTab";

export default function LanguageInput(props) {
    const { value, onChange } = props;
    const language = useLanguageTab();

    return <InputGroup>
        <InputGroupText>{ language.toUpperCase() }</InputGroupText>
        <Input
            {...props}
            value={(value && value[language]) || ''}
            placeholder={value?.de}
            onChange={a => onChange({ ...(value), [language]: a.currentTarget.value }, language)}
        />
    </InputGroup>;
}

export function LanguageSpan({ text }) {
    const lang = useLanguageTab();

    return <span>
        { (text && text[lang]) || text?.de || '' }
    </span>;
}

export function useLanguageSpan() {
    const lang = useLanguageTab();
    return text => (text && text[lang]) || text?.de || '';
}
