import {useIntl} from "react-intl";
import {useMemo} from "react";
import {DefaultValidatorOptions} from "react-admin-base-bootstrap";
import {ValidatorOptionProvider} from "react-admin-base";

export default function ValidatorOptions({ children }) {
    const intl = useIntl();

    const options = useMemo(() => ({
        validators: {
            max_refund: {
              message: intl.formatMessage({ id: 'MIN_REFUND_QTY' }),
              rule: function (val, params) {
                  return val <= +params[0];
              }
            },
            palette_check: {
                message: intl.formatMessage({ id: 'PALETTE_CHECK_ERROR' }),
                rule: function (val, params) {
                    return !!val;
                }
            }
        }
    }), [intl]);

    return <DefaultValidatorOptions>
        <ValidatorOptionProvider value={options}>
            { children }
        </ValidatorOptionProvider>
    </DefaultValidatorOptions>;
}
