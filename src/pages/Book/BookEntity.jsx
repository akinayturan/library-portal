import React from 'react';
import {Col, Input, ModalBody, Row} from "reactstrap";
import {useEntity} from "react-admin-base";
import {ModalEntityEditor} from "react-admin-base-bootstrap";
import {Field} from "../../components/Field";
import LanguageTab from "../../components/LanguageTab";
import LanguageInput from "../../components/LanguageInput";

export default function BookEntity({url, onReload, id}) {
    const entity = useEntity('/book', id, {enabled: true});
    const [data, setData] = entity;

    if (!data) {
        return null;
    }

    return <ModalEntityEditor size="xl" title="Book Management" url={url} onReload={onReload} entity={entity}>
      <ModalBody>
          <Field translate="BOOK_NAME" type="required">
              <Input
                  type="text"
                  value={data.name || ''}
                  onChange={a => setData({name: a.currentTarget.value})}
              />
          </Field>
          <Field translate="WEBSITE">
              <Input
                  type="text"
                  value={data.website || ''}
                  onChange={a => setData({website: a.currentTarget.value})}
              />
          </Field>
          <Row>
              <Col>
                  <Field translate="BOOK_YEAR" type="numeric">
                      <Input
                          type="text"
                          value={data.year || ''}
                          onChange={a => setData({year: a.currentTarget.value || null})}
                      />
                  </Field>
              </Col>
              <Col>
                  <Field translate="AUTHOR">
                      <Input
                          type="text"
                          value={data.author || ''}
                          onChange={a => setData({author: a.currentTarget.value})}
                      />
                  </Field>
              </Col>
          </Row>
          <Row>
              <Col>
                  <Field translate="ISBN">
                      <Input
                          type="text"
                          value={data.isbn || ''}
                          onChange={a => setData({isbn: a.currentTarget.value})}
                      />
                  </Field>
              </Col>
              <Col>
                  <Field translate="ISSN">
                      <Input
                          type="text"
                          value={data.issn || ''}
                          onChange={a => setData({issn: a.currentTarget.value})}
                      />
                  </Field>
              </Col>
          </Row>
          <Row>
              <Col>
                  <Field translate="EAN">
                      <Input
                          type="text"
                          value={data.ean || ''}
                          onChange={a => setData({ean: a.currentTarget.value})}
                      />
                  </Field>
              </Col>
              <Col>
                  <Field translate="BARCODE">
                      <Input
                          type="text"
                          value={data.barcode || ''}
                          onChange={a => setData({barcode: a.currentTarget.value})}
                      />
                  </Field>
              </Col>
          </Row>
      </ModalBody>
    </ModalEntityEditor>;
}
