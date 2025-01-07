import './App.scss';

import {App, Authorized, AuthProvider, ForgotPasswordRoute, LoginRoute, NotAuthorized} from 'react-admin-base';
import {Login, MainLayout, Reset} from 'react-admin-base-falcon';

import MenuSidebar from "./MenuSidebar";
import Router from "./Router";
import MenuHeader from "./MenuHeader";
import Footer from "./Footer";
import {UserProvider} from "./providers/UserProvider";
import {BrowserRouter} from "react-router-dom";
import LanguageProvider from "./providers/LanguageProvider";
import UploadConfig from './providers/UploadConfig';
import ValidatorOptions from "./providers/ValidatorOptions";

function BaseApp() {
    return (
        <BrowserRouter basename={import.meta.env.VITE_PATHBASE || undefined}>
            <App
                id="library"
                name="Library"
                endpoint={import.meta.env.VITE_ENDPOINT}
            >
                <AuthProvider
                    tokenEndpoint="/token"
                    client_id="3da4385d-5166-4c1f-9c4b-49afe82be47e"
                    client_secret="123456"
                >
                    <LanguageProvider>
                        <ValidatorOptions>
                            <NotAuthorized>
                                <LoginRoute>
                                    <Login/>
                                </LoginRoute>
                                <ForgotPasswordRoute>
                                    <Reset/>
                                </ForgotPasswordRoute>
                            </NotAuthorized>
                            <Authorized>
                                <UserProvider>
                                    <UploadConfig>
                                        <MainLayout>
                                            <MenuHeader/>
                                            <MenuSidebar/>
                                            <Router/>
                                            <Footer/>
                                        </MainLayout>
                                    </UploadConfig>
                                </UserProvider>
                            </Authorized>
                        </ValidatorOptions>
                    </LanguageProvider>
                </AuthProvider>
            </App>
        </BrowserRouter>
    );
}

export default BaseApp;
