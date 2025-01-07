import React, {useCallback} from 'react';
import {UploadProvider, useAuth} from "react-admin-base";
import {Relative} from 'react-admin-base-bootstrap';

const photo_ext = ["png", "jpg", "jpeg", "svg", "heic"];
const pdf_ext = ["pdf"];

function is_photo(name) {
    const sp = (name || '').split('.');
    return photo_ext.indexOf((sp[sp.length - 1] || '').toLowerCase()) !== -1;
}

function is_iframe(name) {
    const sp = (name || '').split('.');
    return pdf_ext.indexOf((sp[sp.length - 1] || '').toLowerCase()) !== -1;
}

export function Preview({value}) {
    const name = value.$name || value.name;
    const src = value.$src || value.$blob_url || value.access_url;

    if (is_photo(name)) {
        return <div className="mt-2">
            <Relative>
                <img src={src} style={{maxHeight: '150px', maxWidth: '100%'}} alt={name}/>
            </Relative>
        </div>;
    } else if (is_iframe(name)) {
        return <div className="mt-2">
            <Relative>
                <iframe title={name} style={{maxHeight: '150px', maxWidth: '100%'}} src={src}/>
            </Relative>
        </div>;
    }

    return null;
}


export function JustPreview({value}) {
    const name = value.$name || value.name;
    const src = value.access_url || value.$src || value.$blob_url;

    if (is_photo(name)) {
        return <div className="mt-2">
            <Relative>
                <img src={import.meta.env.VITE_ENDPOINT?.replace(/\/$/g, '') + src} style={{maxHeight: '150px', maxWidth: '100%'}} alt={name}/>
            </Relative>
        </div>;
    } else if (is_iframe(name)) {
        return <div className="mt-2">
            <Relative>
                <iframe title={name} style={{maxHeight: '150px', maxWidth: '100%'}} src={import.meta.env.VITE_ENDPOINT?.replace(/\/$/g, '') + src}/>
            </Relative>
        </div>;
    }

    return null;
}

export default function UploadConfig({children}) {
    const [api, isLoggedIn] = useAuth();
    const axios = (isLoggedIn ? api.tokenized : api.free);

    const uploader = useCallback(async function (name, blob, contentType, signal, progress) {
        try {
            var data = await axios.put('/file/' + encodeURIComponent(name), blob, {
                headers: {'Content-Type': contentType},
                onUploadProgress: function (progressEvent) {
                    progress(progressEvent.loaded / progressEvent.total);
                },
                signal
            });

            let file = data.data;

            file.access_url = (import.meta.env.VITE_ENDPOINT || '').replace(/\/$/, '') + data.data.access_url;

            return file;
        } catch (e) {
          console.error(e);
            //  if (!Axios.isCancel(e)) {
            //     console.error('Hata olustu, tekrar deneniyor..', e);
            //} else {
            console.log("Es wird abgesagt");
            // }

            throw e;
        }
    }, [axios]);

    return <UploadProvider uploader={uploader} preview={Preview}>
        {children}
    </UploadProvider>
}
