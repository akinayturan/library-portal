import React from 'react';
import {Col, Input, ModalBody, Row} from "reactstrap";
import {useEntity} from "react-admin-base";
import {ModalEntityEditor, PasswordInput} from 'react-admin-base-bootstrap';
import {useUser} from "../../providers/UserProvider";
import {Field} from '../../components/Field';
import { UserRoleSelect} from "../../components/Selects";

export default function UserEntity({url, onReload, id}) {
    const user = useUser();
    const entity = useEntity('/user', id, {type: user.type, company: user.company});
    const [data, setData] = entity;

    if (!data) {
        return null;
    }

    return <ModalEntityEditor title="User Administration" url={url} onReload={onReload} entity={entity}>
        <ModalBody>
            <Row>
                <Col>
                    <Field translate="FIRST_NAME" type="required">
                        <Input
                            type="text"
                            value={data.first_name}
                            onChange={a => setData({first_name: a.currentTarget.value})}
                        />
                    </Field>
                </Col>
                <Col>
                    <Field translate="LAST_NAME" type="required">
                        <Input
                            type="text"
                            value={data.last_name}
                            onChange={a => setData({last_name: a.currentTarget.value})}
                        />
                    </Field>
                </Col>
            </Row>

            <Field translate="EMAIL" type="required">
                <Input type="text" value={data.email}
                       onChange={a => setData({email: a.currentTarget.value})}/>
            </Field>

            <PasswordInput
                value={data.password}
                onChange={password => setData({password})}
            />

            <Field translate="STATUS">
                <UserRoleSelect
                    value={data.type}
                    onChange={type => setData({type})}
                />
            </Field>


        </ModalBody>
    </ModalEntityEditor>;
}
