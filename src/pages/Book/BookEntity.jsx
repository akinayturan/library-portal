import React from 'react';
import {FormGroup, Input, ModalBody} from "reactstrap";
import {useEntity} from "react-admin-base";
import {CheckBox, ModalEntityEditor} from "react-admin-base-bootstrap";
import {Field} from "../../components/Field";
import LanguageTab from "../../components/LanguageTab";
import LanguageInput from "../../components/LanguageInput";
import {FormattedMessage} from "react-intl";

export default function BookEntity({url, onReload, id}) {
    const entity = useEntity('/book', id, { enabled: true });
    const [data, setData] = entity;

    if (!data) {
        return null;
    }

    return <ModalEntityEditor size="xl" title="Book Management" url={url} onReload={onReload} entity={entity}>
        <LanguageTab>
            <ModalBody>
                <FormGroup>
                    <CheckBox
                        id="enabled"
                        checked={!!data.enabled}
                        onChange={a => setData({enabled: !data.enabled})}
                    >
                        <FormattedMessage id="ENABLED" />
                    </CheckBox>
                </FormGroup>

                <Field translate="BOOK_NAME" type="required">
                    <LanguageInput
                        type="text"
                        value={data.name}
                        onChange={a => setData({name: a})}
                    />
                </Field>

                <Field translate="BARCODE">
                    <Input
                        type="text"
                        value={data.barcode || ''}
                        onChange={a => setData({ barcode: a.currentTarget.value })}
                    />
                </Field>

                <Field translate="EAN">
                    <Input
                        type="text"
                        value={data.ean || ''}
                        onChange={a => setData({ ean: a.currentTarget.value })}
                    />
                </Field>

                <Field translate="ISBN">
                    <Input
                        type="text"
                        value={data.isbn || ''}
                        onChange={a => setData({ isbn: a.currentTarget.value })}
                    />
                </Field>
            </ModalBody>
        </LanguageTab>
    </ModalEntityEditor>;
}
