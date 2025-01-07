import {useDataTableContext} from "react-admin-base-bootstrap/lib/esm/Components/BootstrapDataTable";
import { FormattedMessage } from "react-intl";
import {Button, ButtonGroup} from "reactstrap";

export default function ActiveFilterButton() {
	const [params, setParams] = useDataTableContext();

	return <ButtonGroup className="w-100">
		<Button color="primary" type="button" outline={!(params.enabled !== true && params.enabled !== false)} onClick={a => setParams(params => ({ ...params, enabled: null }))}>
		  <FormattedMessage id="ALL"/>
		</Button>
		<Button color="success" type="button" outline={!(params.enabled === true)} onClick={a => setParams(params => ({ ...params, enabled: true }))}>
      <FormattedMessage id="ACTIVE"/>
		</Button>
		<Button color="danger" type="button" outline={!(params.enabled === false)} onClick={a => setParams(params => ({ ...params, enabled: false }))}>
  		<FormattedMessage id="CLOSED"/>
		</Button>
	</ButtonGroup>;
}
