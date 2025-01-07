import React from 'react';
import {Input, ModalBody} from "reactstrap";
import {useEntity} from "react-admin-base";
import {CheckBox, ModalEntityEditor, MultiFilePicker} from 'react-admin-base-bootstrap';
import LanguageInput from "../../components/LanguageInput";
import {Field} from "../../components/Field";
import {MultiLangCodeEditor} from "../../components/ContentInput";
import LanguageTab from "../../components/LanguageTab";
import {useUser} from "../../providers/UserProvider";
import {MapSelect,  UserSelect} from "../../components/Selects";

export const MailTemplateType = {
    '1': 'Account OTP',
    '2': 'Order',
    '4': 'Company Enabled',
    '8': 'Payment Reminder'
};

export default function MailTemplateEntity({url, onReload, id}) {
    const user = useUser();
    const entity = useEntity('/mail-template', id, { enabled: true });
    const [data, setData] = entity;

    if (!data) {
        return null;
    }

    return <ModalEntityEditor title="Mail Template Management" size="xl" url={url} onReload={onReload} entity={entity}>
        <LanguageTab>
            <ModalBody>
                <Field translate="ENABLED">
                    <CheckBox
                        id="enabled"
                        checked={!!data.enabled}
                        onChange={a => setData({ enabled: !data.enabled })}
                        label="Enabled"
                    />
                </Field>

                <Field translate="NAME" type="required">
                    <Input
                        type="text"
                        value={data.name || ''}
                        onChange={a => setData({
                            name: a.currentTarget.value
                        })}
                    />
                </Field>

                <Field translate="TEMPLATE_TYPE" type="required">
                    <MapSelect
                        value={data.type}
                        onChange={type => setData({ type })}
                        staticOptions={MailTemplateType}
                    />
                </Field>


                { +data.type === 8 && <>
                    <Field translate="DAYS" type="required">
                        <Input
                            type="text"
                            value={data.payment_days?.join(',') || ''}
                            onChange={e => setData({
                                payment_days: !e.currentTarget.value ? null : e.currentTarget.value.split(',')
                            })}
                        />
                    </Field>
                </> }

                <Field translate="SEND_COPY_TO">
                    <UserSelect
                        value={data.send_copy_users}
                        onChange={send_copy_users => setData({ send_copy_users })}
                        isMulti
                    />
                </Field>

                <Field translate="SUBJECT" type="required">
                    <LanguageInput
                        type="text"
                        value={data.subject}
                        onChange={a => setData({
                            subject: a
                        })}
                    />
                </Field>

                <Field translate="BODY_HTML" type="required">
                    <MultiLangCodeEditor
                        value={data.body_html}
                        onChange={body_html => setData({ body_html })}
                    />
                </Field>

                <Field translate="Attachments">
                    <MultiFilePicker
                        value={data.attachments}
                        onChange={attachments => setData({ attachments })}
                    />
                </Field>
            </ModalBody>
        </LanguageTab>
    </ModalEntityEditor>;
}
