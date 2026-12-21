import {ActionsColumn, Column, CRUD, CRUDActions, ExcelExportButton, IdColumn, RowRenderer} from 'react-admin-base-bootstrap';
import {Breadcrumb} from 'react-admin-base-tabler';
import BookLanguageEntity from "./BookLanguageEntity.jsx";
import React from "react";
import {LanguageSpan} from "../../components/LanguageInput";
import {FormattedMessage} from "react-intl";

export default function BookLanguages() {
    return <Breadcrumb
        title={<FormattedMessage id="BOOK_LANGUAGES"/>}
        data={
            [
                {
                    href: '/book_language',
                    name: <FormattedMessage id="BOOK_LANGUAGES"/>
                }
            ]
        }
    >
        <CRUD url="/book_language" Component={BookLanguageEntity}>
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
                    <td><LanguageSpan text={row.name}/></td>
                    <CRUDActions
                        id={row.id}
                        edit
                        del={"/book_language/" + row.id}
                    />
                </tr>
                }
            />
            <>
                <ExcelExportButton
                    name="Book Language"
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
