import {ActionsColumn, Column, CRUD, CRUDActions, ExcelExportButton, IdColumn, RowRenderer} from 'react-admin-base-bootstrap';
import {Breadcrumb} from 'react-admin-base-falcon';
import MemberEntity from "./MemberEntity.jsx";
import React from "react";
import {LanguageSpan} from "../../components/LanguageInput.jsx";
import {FormattedMessage} from "react-intl";
import { Link } from 'react-router-dom';

export default function Members() {
  return <Breadcrumb
      title={<FormattedMessage id="MEMBERS"/>}
      data={
          [
              {
                  href: '/member',
                  name: <FormattedMessage id="MEMBERS"/>
              }
          ]
      }
  >
      <CRUD url="/member" Component={MemberEntity}>
          <thead>
          <tr>
              <IdColumn/>
              <Column sort="name"><FormattedMessage id="NAME"/></Column>
              <Column sort="email"><FormattedMessage id="EMAIL"/></Column>
              <Column sort="phone"><FormattedMessage id="PHONE"/></Column>
              <Column sort="active_borrow_count"><FormattedMessage id="ACTIVE_BORROW_COUNT"/></Column>
              <ActionsColumn/>
          </tr>
          </thead>
          <RowRenderer
              render={row => <tr key={row.id}>
                  <td className="min text-center">{row.id}</td>
                  <td>{row.name}</td>
                  <td>{row.email}</td>
                  <td>{row.phone}</td>
                  <td><Link to={`/borrow?memberId=${row.id}`}>{row.active_borrow_count}</Link></td>
                  <CRUDActions
                      id={row.id}
                      edit
                      del={"/member/" + row.id}
                  />
              </tr>}
          />
          <>
              <ExcelExportButton
                  name="Members"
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
