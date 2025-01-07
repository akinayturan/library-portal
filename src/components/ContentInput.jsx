import {Card, Col, FormGroup, Nav, NavItem, NavLink, Row} from "reactstrap";
import LanguageInput from "./LanguageInput";
import {Field} from "./Field";
import {makeSlug} from "react-admin-base";
import {CheckBox, SingleFilePicker} from "react-admin-base-bootstrap";
import CodeEditor from "./CodeEditor";
import {CKEditor} from "react-admin-base-ckeditor";
import {useLanguageTab} from "./LanguageTab";
import {WordCounter} from "./WordCounter";
import React, {useReducer} from "react";
import {useIntl} from "react-intl";

export default function ContentInput({value, onChange, children}) {
    return <>
        <TitleAndSlugInput
            value={value}
            onChange={({title, slug}) => onChange({...(value || {}), title, slug})}
        />

        {children}

        <Field translate="ABSTRACT">
            <LanguageInput
                type="textarea"
                rows={4}
                value={value?.abstract}
                onChange={a => onChange({...(value || {}), abstract: a})}
            />
        </Field>

        <Field translate="FOCUS_WORD">
            <LanguageInput
                type="text"
                value={value?.focus_word}
                onChange={a => onChange({...(value || {}), focus_word: a})}
            />
        </Field>

        <MultiLangHtmlEditor
            value={value}
            onChange={({is_html, body}) => onChange({...(value || {}), is_html, body})}
        />

        <div className="mb-3">
            <MultiLangWordCounter
                focusWord={value?.focus_word}
                value={value?.body}
            />
        </div>

        <Field translate="CSS">
            <CodeEditor
                value={value?.css || ''}
                onChange={css => onChange({...(value || {}), css})}
                syntax="css"
                height="50px"
            />
        </Field>

        <Field translate="FEATURED_IMAGE">
            <SingleFilePicker
                accepts="image/*"
                value={value?.featured_image}
                onChange={a => onChange({...(value || {}), featured_image: a})}
            />
        </Field>
    </>;
}

function MultiLangWordCounter({focusWord, value}) {
    const lang = useLanguageTab();
    return <WordCounter
        focusWord={(focusWord && focusWord[lang]) || focusWord?.de}
        value={(value && value[lang]) || value?.de}
    />;
}

export function MultiLangHtmlEditor({value, onChange}) {
    const lang = useLanguageTab();

    return <Card>
        <Nav nav tabs>
            <NavItem>
                <NavLink active={!value?.is_html} onClick={() => onChange({is_html: false, body: value?.body})}>
                    Wysiwyg
                </NavLink>
            </NavItem>
            <NavItem>
                <NavLink active={!!value?.is_html} onClick={() => onChange({is_html: true, body: value?.body})}>
                    HTML code
                </NavLink>
            </NavItem>
        </Nav>
        {!!value?.is_html && <CodeEditor
            value={(value?.body && value.body[lang]) || ''}
            onChange={a => onChange({is_html: true, body: {...(value?.body || {}), [lang]: a}})}
            syntax="html" height={undefined}/>}
        {!value?.is_html && <CKEditor
            value={(value?.body && value.body[lang]) || ''}
            onChange={a => onChange({is_html: false, body: {...(value?.body || {}), [lang]: a}})}
        />}
    </Card>;
}

export function MultiLangCodeEditor({ value, onChange }) {
    const lang = useLanguageTab();

    return <CodeEditor
        value={value?.[lang] || ''}
        onChange={a => onChange({ ...(value || {}), [lang]: a })}
        syntax="html" height={undefined}/>;
}

export function MultiLangCKEditor({value, onChange}) {
    const lang = useLanguageTab();
    return <CKEditor
        value={(value && value[lang]) || ''}
        onChange={a => onChange({...(value || {}), [lang]: a})}
    />;
}

export function TitleAndSlugInput({value, onChange}) {
    const [ showSlug, toggleShowSlug ] = useReducer(a => !a, false);
    const intl = useIntl();

    return <Row>
        <Col>
            <Field title="Title">
                <LanguageInput
                    value={value?.title}
                    onChange={(title, lang) => onChange({
                        title,
                        slug: (value?.slug && value.slug[lang] || '') === makeSlug(value?.title && value.title[lang] || '')
                            ? {...(value?.slug || {}), [lang]: makeSlug(title[lang])} : value.slug
                    })}
                />
            </Field>
        </Col>
        {!showSlug && <Col className="col-auto align-content-end align-self-end">
            <FormGroup className="mb-4">
                <CheckBox label={intl.formatMessage({id: "SHOW_SLUG"})} checked={!!showSlug} onChange={toggleShowSlug} />
            </FormGroup>
        </Col> }
        {!!showSlug && <Col>
            <Field title="Slug">
                <LanguageInput
                    value={value?.slug}
                    onChange={slug => onChange({
                        slug,
                        title: value?.title
                    })}
                />
            </Field>
        </Col>}
    </Row>;
}
