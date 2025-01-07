import React from "react";
import {Validator} from "react-admin-base-bootstrap";
import {FormGroup, FormText, Label} from "reactstrap";
import {FormattedMessage} from "react-intl";

type FieldProps = {
    title?: string;
    validatorTitle?: string;
    translate?: string;
    type?: string;
    desc?: string;
    children: any;
};

export function Field({title, translate, className, validatorTitle, type, children, desc}: any) {
    const isRequired = (type && type.indexOf("required") !== -1) || false;

    return <FormGroup className={className}>
      {(translate || title) && <Label><b>{translate ? <FormattedMessage id={translate} /> : title}</b>{isRequired &&
        <sup><i className="fas fa-asterisk ms-1 text-danger field-required" /></sup>}</Label>}
        <Validator name={validatorTitle || title || translate} type={type}>
            {children[0] || children}
        </Validator>
        {children[1]}
        {desc && <FormText color="muted">
            {desc}
        </FormText>}
    </FormGroup>
}
