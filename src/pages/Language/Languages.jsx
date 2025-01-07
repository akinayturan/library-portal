import {Actions, ActionsColumn, BootstrapDataTable, Column, ExcelExportButton, IdColumn, Relative, RowRenderer} from "react-admin-base-bootstrap";
import {Breadcrumb} from 'react-admin-base-falcon';
import React from 'react';
import LanguageEntity from "./LanguageEntity";
import {useUser} from "../../providers/UserProvider";
import {Route, Routes} from "react-router-dom";
import {FormattedMessage} from "react-intl";

export default function Languages() {
    const user = useUser();

    return <Routes>
        <Route path=":id/edit" element={<LanguageEntity/>}/>
        <Route path="create" element={<LanguageEntity/>}/>
        <Route path="*" element={<Breadcrumb
            title={<FormattedMessage id={"LANGUAGES"}/>}
            data={
                [
                    {
                        href: '/language',
                        name: <FormattedMessage id={"LANGUAGE"}/>
                    }
                ]
            }
        >
            <BootstrapDataTable url="/language">
                <thead>
                <tr>
                    <IdColumn/>
                    <Column className="min text-center"> <FormattedMessage id={"ICON"}/></Column>
                    <Column sort="name"> <FormattedMessage id={"NAME"}/></Column>
                    <Column sort="language_name"> <FormattedMessage id={"LANGUAGE"}/></Column>
                    <Column sort="language_code" className="text-center"> <FormattedMessage id={"LANGUAGE_CODE"}/></Column>
                    <ActionsColumn/>
                </tr>
                </thead>
                <RowRenderer
                    render={row => <tr key={row.id}>
                        <td className="min text-center">{row.id}</td>
                        <td className="min text-center">
                            {row.icon && <Relative>
                                <img src={row.icon.access_url} style={{width: '24px', height: '24px'}} alt={row.name}/>
                            </Relative>}
                        </td>
                        <td>{row.name}</td>
                        <td>{row.language_name}</td>
                        <td className="text-center">{row.language_code}</td>
                        <Actions
                            edit={(user.type === 512 || (row.company && row.company.id === user.company.id)) && ("/language/" + row.id + "/edit")}
                        />
                    </tr>
                    }
                />
                <>
                    <ExcelExportButton
                        name="Languages"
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
                            row.title,
                            new Date(row.created_at)
                        ]}
                        size={undefined} extra={undefined}
                    />
                </>
            </BootstrapDataTable>
        </Breadcrumb>}/>
    </Routes>;
}
