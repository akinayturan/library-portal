import React from 'react';
import {Card, CardBody, Col, Input, Row} from "reactstrap";
import {useEntity} from "react-admin-base";
import {EntityEditor, PasswordInput} from 'react-admin-base-bootstrap';
import {Breadcrumb} from 'react-admin-base-falcon';
import {FormattedMessage} from "react-intl";
import {Field} from "../../components/Field";
import {useUser} from "../../providers/UserProvider";

export default function ProfileEdit() {
    const user = useUser();

    const entity = useEntity('/user', user.id);
    const [data, setData] = entity;

    return <Breadcrumb
        title={<FormattedMessage id={"MY_PROFILE"}/>}
        data={
            [
                {
                    href: '/profil',
                    name: <FormattedMessage id={"MY_PROFILE"}/>
                }
            ]
        }>
        <EntityEditor entity={entity}>
            <Card>
                <CardBody>
                    <Row className="mb-3">
                        <Col>
                            <Field translate="FIRST_NAME" type="required">
                                <Input
                                    type="text"
                                    value={data.first_name || ''}
                                    onChange={a => setData({first_name: a.currentTarget.value})}
                                />
                            </Field>
                        </Col>
                        <Col>
                            <Field translate="LAST_NAME" type="required">
                                <Input
                                    type="text"
                                    value={data.last_name || ''}
                                    onChange={a => setData({last_name: a.currentTarget.value})}
                                />
                            </Field>
                        </Col>
                    </Row>

                    <Field translate="EMAIL" type="required">
                        <Input type="text" value={data.email || ''}
                               onChange={a => setData({email: a.currentTarget.value})}/>
                    </Field>

                    <PasswordInput
                        value={data.password}
                        onChange={password => setData({password})}
                    />
                </CardBody>
            </Card>
        </EntityEditor>
    </Breadcrumb>
}
