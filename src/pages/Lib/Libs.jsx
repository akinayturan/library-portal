import {ActionsColumn, Column, CRUD, CRUDActions, ExcelExportButton, IdColumn, RowRenderer} from 'react-admin-base-bootstrap';
import {Breadcrumb} from 'react-admin-base-falcon';
import LibEntity from "./LibEntity.jsx";
import React from "react";
import {LanguageSpan} from "../../components/LanguageInput";
import {FormattedMessage} from "react-intl";

export default function Libs() {

    return <Breadcrumb
        title={<FormattedMessage id="LIBS"/>}
        data={
            [
                {
                    href: '/lib',
                    name: <FormattedMessage id="LIBS"/>
                }
            ]
        }
    >
        <CRUD url="/lib" Component={LibEntity}>
            <thead>
            <tr>
                <IdColumn/>
                <Column sort="name.de"><FormattedMessage id="NAME"/></Column>
                <ActionsColumn/>
            </tr>
            </thead>
            <RowRenderer
                render={row => <tr key={row.id}>
                    <td className="min text-center">{row.id}</td>
                    <CRUDActions
                        id={row.id}
                        edit
                        del={"/lib/" + row.id}
                    />
                </tr>}
            />
            <>
                <ExcelExportButton
                    name="Libs"
                    params={{
                        sort: 'id',
                        desc: false
                    }}
                    header={[
                        "ID",
                        "Creation Date"
                    ]}
                    map={row => [
                        row.id,
                        new Date(row.created_at)
                    ]}
                    size={undefined} extra={undefined}
                />
            </>
        </CRUD>
    </Breadcrumb>;
}
