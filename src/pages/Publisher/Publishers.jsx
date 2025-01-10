import {ActionsColumn, Column, CRUD, CRUDActions, ExcelExportButton, IdColumn, RowRenderer} from 'react-admin-base-bootstrap';
import {Breadcrumb} from 'react-admin-base-falcon';
import PublisherEntity from "./PublisherEntity.jsx";
import React from "react";
import {LanguageSpan} from "../../components/LanguageInput";
import {FormattedMessage} from "react-intl";

export default function Publishers() {
    return <Breadcrumb
        title={<FormattedMessage id="PUBLISHER"/>}
        data={
            [
                {
                    href: '/publisher',
                    name: <FormattedMessage id="PUBLISHER"/>
                }
            ]
        }
    >
        <CRUD url="/publisher" Component={PublisherEntity}>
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
                    <td>{row.name}</td>
                    <CRUDActions
                        id={row.id}
                        edit
                        del={"/publisher/" + row.id}
                    />
                </tr>
                }
            />
            <>
                <ExcelExportButton
                    name="Publishers"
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
