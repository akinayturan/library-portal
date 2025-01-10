import React from 'react';
import {Col, Input, ModalBody, Row} from "reactstrap";
import {useEntity} from "react-admin-base";
import {ModalEntityEditor} from "react-admin-base-bootstrap";
import {Field} from "../../components/Field";
import LanguageTab from "../../components/LanguageTab";
import LanguageInput from "../../components/LanguageInput";

export default function PublisherEntity({url, onReload, id, parent_id}) {
    const entity = useEntity('/publisher', id, {parent: parent_id && {id: parent_id}});
    const [data, setData] = entity;

    if (!data) {
        return null;
    }

    return <ModalEntityEditor size="xl" title="Publisher Management" url={url} onReload={onReload} entity={entity}>
            <ModalBody>
                <Row>
                    <Col>
                        <Field translate="NAME" type="required">
                            <Input
                                type="text"
                                value={data.name || ''}
                                onChange={a => setData({name: a.currentTarget.value})}
                            />
                        </Field>
                    </Col>
                    <Col md="2">
                        <Field translate="PRIORITY" type="numeric">
                            <Input
                                type="number"
                                value={data.priority ?? ''}
                                onChange={a => setData({
                                    priority: a.currentTarget.value
                                })}
                            />
                        </Field>
                    </Col>
                </Row>
            </ModalBody>
    </ModalEntityEditor>;
}