import {ActionsColumn, Column, CRUD, CRUDActions, ExcelExportButton, IdColumn, RowRenderer} from 'react-admin-base-bootstrap';
import {Breadcrumb} from 'react-admin-base-falcon';
import BookEntity from "./BookEntity.jsx";
import React from "react";
import {LanguageSpan} from "../../components/LanguageInput";
import {FormattedMessage} from "react-intl";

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
                <Column sort="name.en"><FormattedMessage id="NAME"/></Column>
                <Column sort="issn"><FormattedMessage id="ISSN"/></Column>
                <Column sort="isbn"><FormattedMessage id="ISBN"/></Column>
                <ActionsColumn/>
            </tr>
            </thead>
            <RowRenderer
                render={row => <tr key={row.id}>
                    <td className="min text-center">{row.id}</td>
                    <td><LanguageSpan text={row.name}/></td>
                    <td>{row.issn}</td>
                    <td>{row.isbn}</td>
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
                        row.name.en,
                        new Date(row.created_at)
                    ]}
                    size={undefined} extra={undefined}
                />
            </>
        </CRUD>
    </Breadcrumb>;
}
