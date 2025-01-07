import React from 'react';
import {Col, FormGroup, Input, ModalBody, Row} from "reactstrap";
import {useEntity} from "react-admin-base";
import {CheckBox, ModalEntityEditor} from "react-admin-base-bootstrap";
import {Field} from "../../components/Field";
import LanguageTab from "../../components/LanguageTab";
import LanguageInput from "../../components/LanguageInput";
import {FormattedMessage} from "react-intl";
import CustomBrokerInput from '../../components/CustomBrokerInput';
import {BookSelect} from '../../components/Selects';

export default function LibEntity({url, onReload, id}) {
    const entity = useEntity('/book', id, {enabled: true});
    const [data, setData] = entity;

    if (!data) {
        return null;
    }

    return <ModalEntityEditor size="xl" title="Book Management" url={url} onReload={onReload} entity={entity}>
        <LanguageTab>
            <ModalBody>
                <FormGroup>
                    <CheckBox
                        id="enabled"
                        checked={!!data.enabled}
                        onChange={a => setData({enabled: !data.enabled})}
                    >
                        <FormattedMessage id="ENABLED"/>
                    </CheckBox>
                </FormGroup>

                <BookSelect
                    value={data.book}
                    onChange={book => setData({book})}
                />
                <hr/>
                <Row>
                    <Col>
                        <Field translate="TIME_START">
                            <Input
                                type="date"
                                value={data.delivery_date_start || ''}
                                onChange={a => setData({delivery_date_start: a.currentTarget.value})}
                            />
                        </Field>
                    </Col>
                    <Col>
                        <Field translate="TIME_END">
                            <Input
                                type="date"
                                value={data.delivery_date_end || ''}
                                onChange={a => setData({delivery_date_end: a.currentTarget.value})}
                            />
                        </Field>
                    </Col>
                </Row>
                <hr/>
                <CustomBrokerInput
                    value={data.custom_broker}
                    onChange={custom_broker => setData({custom_broker})}
                />
            </ModalBody>
        </LanguageTab>
    </ModalEntityEditor>;
}
