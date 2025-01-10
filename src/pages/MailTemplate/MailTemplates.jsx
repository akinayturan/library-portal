import {Actions, ActionsColumn, Column, CRUD, IdColumn, RowRenderer} from 'react-admin-base-bootstrap';
import {Breadcrumb} from 'react-admin-base-falcon';
import {useUser} from '../../providers/UserProvider';
import MailTemplateEntity from "./MailTemplateEntity";
import {FormattedMessage} from "react-intl";
import React from "react";

export default function MailTemplates() {
    const user = useUser();

    return <Breadcrumb
        title={<FormattedMessage id="MAIL_TEMPLATE"/>}
        data={
            [
                {
                    href: '/mail-template',
                    name: <FormattedMessage id="MAIL_TEMPLATE"/>
                }
            ]
        }
        >
        <CRUD url="/mail-template" Component={MailTemplateEntity}>
            <thead>
                <tr>
                    <IdColumn/>
                    <Column className="min" sort="enabled"><FormattedMessage id="ENABLED"/></Column>
                    <Column sort="name"><FormattedMessage id="NAME"/></Column>
                    <ActionsColumn/>
                </tr>
            </thead>
            <RowRenderer
                render={row => <tr key={row.id}>
                    <td className="min text-center">{row.id}</td>
                    <td className="text-center">{row.enabled ? <FormattedMessage id="ENABLED"/> : <FormattedMessage id="DISABLED"/>}</td>
                    <td>{row.name}</td>
                    <Actions
                        edit={user.type === 512 && ("/mail-template/" + row.id + '/edit')}
                        del={user.type === 512 && ("/mail-template/" + row.id)}
                    />
            </tr>}
            />
        </CRUD>
    </Breadcrumb>;
}
