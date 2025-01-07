import {useUser} from "../providers/UserProvider";
import {LanguageSwitcher} from "react-admin-base-bootstrap";
import {Link} from "react-router-dom";
import {FormattedMessage} from "react-intl";

export default function NotEnabledWarning() {
    const user = useUser();

    return <div className="w-100 text-center mt-5">
        <img src="/logo.png" className="d-block mx-auto" alt="Goran Tee" />

        <div className="mx-auto my-5" style={{ width: '100px' }}>
            <LanguageSwitcher />
        </div>

        <div>
            <h1><FormattedMessage id="ACCOUNT_VERIFICATION_TITLE" /></h1>
        </div>
        <div className="mt-5">
            <FormattedMessage
                id="ACCOUNT_VERIFICATION_TEXT"
                values={{
                    a: text => <p>{text}</p>,
                    name: <b>{user.first_name} {user.last_name}</b>
                }}
            />
            <Link className="btn btn-outline-danger mt-5 btn-lg" to="/logout"><i className="fas fa-right-from-bracket me-1" /> <FormattedMessage id="LOGOUT" /></Link>
        </div>
    </div>;
}