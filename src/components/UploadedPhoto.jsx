import React from 'react';
import {Relative} from "react-admin-base-bootstrap";

export default function UploadedPhoto(props) {
    return <Relative>
        <img alt={(props.value && props.value.access_url) || ''} {...props} value={null} src={props.value && props.value.access_url}/>
    </Relative>;
}
