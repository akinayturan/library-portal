import {Actions, ActionsColumn, Column, CRUD, ExcelExportButton, IdColumn, RowRenderer} from 'react-admin-base-bootstrap';
import {Breadcrumb} from 'react-admin-base-falcon';
import React from 'react';
import UserEntity from "./UserEntity";
import {useUser} from "../../providers/UserProvider";
import {FormattedMessage} from "react-intl";
import {UserRoles} from "../../components/Selects";

export default function Users() {
    const user = useUser();

    return <Breadcrumb
        title={<FormattedMessage id={"USER"}/>}
        data={
            [
                {
                    href: '/user',
                    name: <FormattedMessage id={"USER"}/>
                }
            ]
        }
    >
        <CRUD url="/user" Component={UserEntity}>
            <thead>
            <tr>
                <IdColumn/>
                <Column sort="first_name"><FormattedMessage id={"FIRST_NAME"}/></Column>
                <Column sort="last_name"><FormattedMessage id={"LAST_NAME"}/></Column>
                <Column sort="email"><FormattedMessage id={"EMAIL"}/></Column>
                <Column sort="type"><FormattedMessage id={"STATUS"}/></Column>
                <ActionsColumn/>
            </tr>
            </thead>
            <RowRenderer
                render={row => <tr key={row.id}>
                    <td className="min text-center">{row.id}</td>
                    <td>{row.first_name}</td>
                    <td>{row.last_name}</td>
                    <td>{row.email}</td>
                    <td>{UserRoles[row.type]}</td>
                    <Actions
                        edit={"/user/" + row.id + '/edit'}
                        del={"/user/" + row.id}
                    />
                </tr>
                }
            />
            <>
                <ExcelExportButton
                    name="Users"
                    params={{
                        sort: 'id',
                        desc: false
                    }}
                    header={[
                        "ID",
                        "Name ",
                        "Surname",
                        "E-Mail-Address",
                        "Role",
                        "Creation Date"
                    ]}
                    map={row => [
                        row.id,
                        row.first_name,
                        row.last_name,
                        row.email,
                        UserRoles[row.type],
                        new Date(row.created_at)
                    ]} size={undefined} extra={undefined}/>
            </>
        </CRUD>
    </Breadcrumb>;
}
