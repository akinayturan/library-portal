import React, {useMemo} from 'react';
import {Card, CardBody, CardHeader, Col, FormGroup, FormText, Input, Label, Row} from "reactstrap";
import {useEntity, useFetch, useFreeFetch} from "react-admin-base";
import {LanguageSelect} from "../../components/Selects";
import {CheckBox, EntityEditor, SingleFilePicker} from "react-admin-base-bootstrap";
import {Breadcrumb} from 'react-admin-base-falcon';
import {Navigate, useParams} from 'react-router-dom';
import {Field} from "../../components/Field";
import {FormattedMessage} from "react-intl";
import TranslateButton from '../../components/TranslateButton';

export default function LanguageEntity() {
    const {id} = useParams();
    const entity = useEntity('/language', id, {values: {}});
    const [data, setData] = entity;

    const [keys] = useFetch('/language/keys');
    const [messages] = useFreeFetch(data.parent && data.parent.precompiled_json && data.parent.precompiled_json.access_url);

    if (!data || !keys) {
        return null;
    }

    return <Breadcrumb
        title={<FormattedMessage id={"LANGUAGE"}/>}
        data={
            [
                {
                    href: '/language',
                    name: <FormattedMessage id={"LANGUAGE"}/>
                },
                {
                    href: id ? '/language/' + data.id + '/edit' : '/language/create',
                    name: id ? <FormattedMessage id={"EDIT"}/> : <FormattedMessage id={"CREATE"}/>
                }
            ]
        }
    >
        {!id && data.id && <Navigate to={"/language/" + data.id + "/edit"} replace/>}
        <EntityEditor entity={entity}>
            <Card>
                <CardBody>
                    <FormGroup>
                        <CheckBox
                            id="active"
                            label="Active"
                            checked={!!data.enabled}
                            onChange={a => setData({enabled: !data.enabled})}
                        />
                    </FormGroup>
                    <FormGroup>
                        <Field translate={"NAME"} type="required">
                            <Input
                                type="text"
                                value={data.name || ''}
                                onChange={a => setData({name: a.currentTarget.value})}
                            />
                        </Field>
                    </FormGroup>
                    <Row>
                        <Col md="6">
                            <FormGroup>
                                <Field translate={"LANGUAGE"} type="required">
                                    <Input
                                        type="text"
                                        value={data.language_name || ''}
                                        onChange={a => setData({language_name: a.currentTarget.value})}
                                    />
                                </Field>
                            </FormGroup>
                        </Col>
                        <Col md="3">
                            <FormGroup>
                                <Field translate={"LANGUAGE_CODE"} type="required">
                                    <Input
                                        type="text"
                                        value={data.language_code || ''}
                                        onChange={a => setData({language_code: a.currentTarget.value})}
                                    />
                                </Field>
                            </FormGroup>
                        </Col>
                        <Col md="3">
                            <FormGroup>
                                <Field translate={"PRIORITY"} type="numeric">
                                    <Input
                                        type="number"
                                        value={data.priority || ''}
                                        onChange={a => setData({priority: a.currentTarget.value})}
                                    />
                                </Field>
                            </FormGroup>
                        </Col>
                    </Row>
                    <FormGroup>
                        <Field translate={"ICON"}>
                            <SingleFilePicker
                                accepts="image/*"
                                value={data.icon}
                                onChange={a => setData({icon: a})}
                            />
                        </Field>
                    </FormGroup>
                    <FormGroup>
                        <Field translate={"PARENT_LANGUAGE"}>
                            <LanguageSelect
                                filter={row => !id || (row.id !== +id)}
                                value={data.parent}
                                onChange={a => setData({parent: a})}
                            />
                        </Field>
                    </FormGroup>
                </CardBody>
            </Card>
            <Card>
                <CardHeader>
                  <Row>
                    <Col className="align-self-center">
                    <b><FormattedMessage id={"TRANSLATION_MANAGEMENT"}/></b>
                    </Col>
                    { data.id && data.parent?.id && <Col className="col-auto">
                      <LanguageTranslateButton
                        source={data.parent}
                        targetId={data.id}
                        type="html"
                        skip={Object.entries(data.values).filter(([key, val]) => val?.length > 0).map(([key]) => key)}
                        onChange={a => setData({
                          values: {
                            ...(data.values || {}),
                            ...a
                          }
                        })}
                      />
                    </Col> }
                  </Row>
                </CardHeader>
                <CardBody>
                    <Row>
                        {keys.map(b => <Col md="6" key={b.key}>
                            <FormGroup>
                                <Label>{b.key}</Label>
                                <Input
                                    type="text"
                                    value={data.values[b.key] || ''}
                                    onChange={a => setData({
                                        values: {
                                            ...data.values,
                                            [b.key]: a.currentTarget.value || null
                                        }
                                    })}
                                    placeholder={messages && messages[b.key]}
                                />
                                {!!b.description && <FormText color="muted">
                                    {b.description}
                                </FormText>}
                            </FormGroup>
                        </Col>)}
                    </Row>
                </CardBody>
            </Card>
        </EntityEditor>
    </Breadcrumb>
}

function LanguageTranslateButton({ source, onChange, skip, ...props }) {
  const [ messages ] = useFreeFetch(source?.precompiled_json?.access_url);

  const replacedMessages = useMemo(() => messages && Object.fromEntries(
    Object.entries(messages)
      .filter(([key]) => skip.indexOf(key) === -1)
      .map(([key,value]) => [key, value?.replace(/\{(.*?)\}/g, (_, text) => `<${text} />`)])), [skip, messages]);

  return <TranslateButton
    disabled={!replacedMessages || Object.keys(replacedMessages).length === 0}
    sourceId={source?.id}
    values={replacedMessages}
    onChange={messages => onChange(
      Object.fromEntries(Object.entries(messages)
        .map(([key,value]) => [key, value?.replace(/<([^>]+) \/>/g, (_, text) => `{${text}}`)]))
    )}
    {...props}
  />;
}
