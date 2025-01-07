import CurrencyInput, {formatValue} from 'react-currency-input-field';

const intlConfig = {
    currency: 'EUR',
    locale: 'de-DE'
};

const format = new Intl.NumberFormat('de-DE', {});

export function price_round(price) {
    return Math.round(price * 100) / 100;
}

export function decimal_input(e) {
    return e.currentTarget.valueAsNumber || e.currentTarget.value;
}

export default function CurrencyEdit({value, onChange, disabled}) {
    return <CurrencyInput
        className="form-control"
        intlConfig={intlConfig}
        value={value ?? ''}
        onValueChange={(a, b, c) => {
            onChange(a && (a.indexOf(',') === a.length - 1 || a.indexOf(',0') === a.length - 2) ? a : (c.float === 0 ? c.float : c.float || a));
        }}
        disabled={disabled}
    />;
}

export function formatNumber(value) {
    return format.format(value);
}

export function formatMoney(value) {
    return formatValue({
        value: value.toString(),
        intlConfig
    });
}

export function Money({value}) {
    return <>
        {(value && formatValue({
            value: (Math.round(value * 100) / 100).toString(),
            decimalScale: 2,
            intlConfig
        })) || '-'}
    </>;
}
