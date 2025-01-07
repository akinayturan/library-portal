import React from 'react';
import {Col, Input, ModalBody, Row} from "reactstrap";
import {useEntity} from "react-admin-base";
import {ModalEntityEditor} from "react-admin-base-bootstrap";
import {Field} from "../../components/Field";
import LanguageTab from "../../components/LanguageTab";
import LanguageInput from "../../components/LanguageInput";

export default function MemberEntity({url, onReload, id}) {
    const entity = useEntity('/member', id, {});
    const [data, setData] = entity;

    if (!data) {
        return null;
    }

    return <ModalEntityEditor size="xl" title="Member Management" url={url} onReload={onReload} entity={entity}>
      <ModalBody>
          <Field translate="NAME" type="required">
              <Input
                  type="text"
                  value={data.name || ''}
                  onChange={a => setData({name: a.currentTarget.value})}
              />
          </Field>
          <Row>
              <Col>
                  <Field translate="EMAIL" type="email">
                      <Input
                          type="text"
                          value={data.email || ''}
                          onChange={a => setData({email: a.currentTarget.value || null})}
                      />
                  </Field>
              </Col>
              <Col>
                  <Field translate="PHONE">
                      <Input
                          type="text"
                          value={data.phone || ''}
                          onChange={a => setData({phone: a.currentTarget.value})}
                      />
                  </Field>
              </Col>
          </Row>
          <Field translate="ADDRESS">
              <Input
                  type="text"
                  value={data.address || ''}
                  onChange={a => setData({address: a.currentTarget.value})}
              />
          </Field>
      </ModalBody>
    </ModalEntityEditor>;
}
