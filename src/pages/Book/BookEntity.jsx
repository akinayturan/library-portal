import React from 'react';
import {Col, FormGroup, Input, ModalBody, Row} from "reactstrap";
import {useEntity} from "react-admin-base";
import {CheckBox, ModalEntityEditor} from "react-admin-base-bootstrap";
import {Field} from "../../components/Field";
import LanguageTab from "../../components/LanguageTab";
import LanguageInput from "../../components/LanguageInput";
import {BarcodeSelect, BookLanguageSelect, CategorySelect, PublisherSelect} from "../../components/Selects.jsx";
import { FormattedMessage } from 'react-intl';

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
                  <Field translate="BOOK_LOCATION">
                      <Input
                          type="text"
                          value={data.location || ''}
                          onChange={a => setData({location: a.currentTarget.value || null})}
                      />
                  </Field>
              </Col>
              <Col>
                  <Field translate="BOOK_FIXTURE">
                      <Input
                          type="text"
                          value={data.fixture || ''}
                          onChange={a => setData({fixture: a.currentTarget.value})}
                      />
                  </Field>
              </Col>
              <Col>
                  <Field translate="BOOK_PAGE_COUNT">
                      <Input
                          type="text"
                          value={data.page_count || ''}
                          onChange={a => setData({page_count: a.currentTarget.value})}
                      />
                  </Field>
              </Col>
              <Col>
                  <Field translate="QTY" type="numeric">
                      <Input
                          type="number"
                          value={data.qty || ''}
                          onChange={a => setData({qty: a.currentTarget.value})}
                      />
                  </Field>
              </Col>
          </Row>

          <Row>
              <Col>
                  <Field translate="BARCODE">
                      <BarcodeSelect
                          value={data.barcode}
                          onChange={barcode => setData({barcode})}
                      />
                  </Field>
              </Col>
              <Col>
                  <Field translate="CATEGORY">
                      <CategorySelect
                          value={data.category}
                          onChange={category => setData({category})}
                      />
                  </Field>
              </Col>
          </Row>

          <Row>
              <Col>
                  <Field translate="PUBLISHER">
                      <PublisherSelect
                          value={data.publisher}
                          onChange={publisher => setData({publisher})}
                      />
                  </Field>
              </Col>
              <Col>
                  <Field translate="BOOK_LANGUAGE" type="required">
                      <BookLanguageSelect
                          value={data.book_language}
                          onChange={book_language => setData({book_language})}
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
              <Col>
                  <Field translate="EAN">
                      <Input
                          type="text"
                          value={data.ean || ''}
                          onChange={a => setData({ean: a.currentTarget.value})}
                      />
                  </Field>
              </Col>
          </Row>

          <Row>
              <Col>
                  <FormGroup>
                      <CheckBox
                          id="photocopy"
                          checked={!!data.photocopy}
                          onChange={a => setData({photocopy: !data.photocopy})}
                      >
                          <FormattedMessage id="PHOTOCOPY" />
                      </CheckBox>
                  </FormGroup>
              </Col>
              <Col>
                  <FormGroup>
                      <CheckBox
                          id="loan"
                          checked={!!data.loan}
                          onChange={a => setData({loan: !data.loan})}
                      >
                          <FormattedMessage id="LOAN" />
                      </CheckBox>
                  </FormGroup>
              </Col>
              <Col>
                  <FormGroup>
                      <CheckBox
                          id="vip"
                          checked={!!data.vip}
                          onChange={a => setData({vip: !data.vip})}
                      >
                          <FormattedMessage id="VIP" />
                      </CheckBox>
                  </FormGroup>
              </Col>
          </Row>

      </ModalBody>
    </ModalEntityEditor>;
}
