import {ActionsColumn, Column, CRUD, CRUDActions, ExcelExportButton, IdColumn, RowRenderer} from 'react-admin-base-bootstrap';
import {Breadcrumb} from 'react-admin-base-tabler';
import BarcodeEntity from "./BarcodeEntity.jsx";
import React from "react";
import {LanguageSpan} from "../../components/LanguageInput";
import {FormattedMessage} from "react-intl";

export default function Barcodes() {
    return <Breadcrumb
        title={<FormattedMessage id="BARCODES"/>}
        data={
            [
                {
                    href: '/barcode',
                    name: <FormattedMessage id="BARCODES"/>
                }
            ]
        }
    >
        <CRUD url="/barcode" Component={BarcodeEntity}>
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
                        del={"/barcode/" + row.id}
                    />
                </tr>
                }
            />
            <>
                <ExcelExportButton
                    name="Barcodes"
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
