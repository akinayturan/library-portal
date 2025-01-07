import React from 'react';
import {Col, FormGroup, Input, ModalBody, Row} from "reactstrap";
import {useEntity} from "react-admin-base";
import {CheckBox, ModalEntityEditor} from "react-admin-base-bootstrap";
import {Field} from "../../components/Field";
import LanguageTab from "../../components/LanguageTab";
import LanguageInput from "../../components/LanguageInput";
import {FormattedMessage} from "react-intl";
import {BookSelect, MemberSelect} from '../../components/Selects';

export default function BorrowEntity({url, onReload, id}) {
    const entity = useEntity('/borrow', id, {enabled: true});
    const [data, setData] = entity;

    if (!data) {
        return null;
    }

    return <ModalEntityEditor size="xl" title="Borrow Management" url={url} onReload={onReload} entity={entity}>
      <ModalBody>
        <Field translate="BOOK" type="required">
          <BookSelect
              value={data.book}
              onChange={book => setData({book})}
          />
        </Field>
        <Field translate="MEMBER" type="required">
          <MemberSelect
              value={data.member}
              onChange={member => setData({member})}
          />
        </Field>
        <hr/>
        <Row>
          <Col>
            <Field translate="TIME_START">
                <Input
                    type="date"
                    value={data.start || ''}
                    onChange={a => setData({start: a.currentTarget.value})}
                />
            </Field>
          </Col>
          <Col>
            <Field translate="TIME_END">
                <Input
                    type="date"
                    value={data.end || ''}
                    onChange={a => setData({end: a.currentTarget.value})}
                />
            </Field>
          </Col>
        </Row>
      </ModalBody>
    </ModalEntityEditor>;
}
