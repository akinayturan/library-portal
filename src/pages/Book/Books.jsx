import {ActionsColumn, Column, CRUD, CRUDActions, ExcelExportButton, IdColumn, RowRenderer} from 'react-admin-base-bootstrap';
import {Breadcrumb} from 'react-admin-base-falcon';
import BookEntity from "./BookEntity.jsx";
import React from "react";
import {LanguageSpan} from "../../components/LanguageInput";
import {FormattedMessage} from "react-intl";
import { Link } from 'react-router-dom';

export default function Books() {
  return <Breadcrumb
      title={<FormattedMessage id="BOOKS"/>}
      data={
          [
              {
                  href: '/book',
                  name: <FormattedMessage id="BOOKS"/>
              }
          ]
      }
  >
      <CRUD url="/book" Component={BookEntity}>
          <thead>
          <tr>
              <IdColumn/>
              <Column sort="name"><FormattedMessage id="NAME"/></Column>
              <Column sort="author"><FormattedMessage id="AUTHOR"/></Column>
              <Column sort="issn"><FormattedMessage id="ISSN"/></Column>
              <Column sort="isbn"><FormattedMessage id="ISBN"/></Column>
              <Column sort="qty"><FormattedMessage id="QTY"/></Column>
              <Column sort="active_borrow_count"><FormattedMessage id="ACTIVE_BORROW_COUNT"/></Column>
              <ActionsColumn/>
          </tr>
          </thead>
          <RowRenderer
              render={row => <tr key={row.id}>
                  <td className="min text-center">{row.id}</td>
                  <td>{row.name}</td>
                  <td>{row.author}</td>
                  <td>{row.issn}</td>
                  <td>{row.isbn}</td>
                  <td>{row.qty}</td>
                  <td><Link to={`/borrow?bookId=${row.id}`}>{row.active_borrow_count}</Link></td>
                  <CRUDActions
                      id={row.id}
                      edit
                      del={"/book/" + row.id}
                  />
              </tr>}
          />
          <>
              <ExcelExportButton
                  name="Books"
                  params={{
                      sort: 'id',
                      desc: false
                  }}
                  header={[
                      "ID",
                      "Name",
                      "Creation Date"
                  ]}
                  map={row => [
                      row.id,
                      row.name,
                      new Date(row.created_at)
                  ]}
                  size={undefined} extra={undefined}
              />
          </>
      </CRUD>
  </Breadcrumb>;
}
