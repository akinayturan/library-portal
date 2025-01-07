import {Navigate, Route, Routes} from 'react-router-dom';

import ProfileEdit from "./pages/Profile/ProfileEdit";

import {ADMIN, useCheckRole} from "./providers/UserProvider";
import Users from "./pages/User/Users";
import Languages from "./pages/Language/Languages";
import Books from "./pages/Book/Books";


import MailTemplates from "./pages/MailTemplate/MailTemplates";

export default function Router() {
    const hasRole = useCheckRole();

    return <Routes>
        { hasRole(ADMIN) && <Route path="/language/*" element={<Languages/>}/> }
        { hasRole(ADMIN) && <Route path="/user/*" element={<Users/>}/> }
        <Route path="/profile" element={<ProfileEdit/>}/>
        { hasRole(ADMIN) && <Route path="/book/*" element={<Books/>}/> }

        { hasRole(ADMIN) && <Route path="/mail-template/*" element={<MailTemplates/>}/> }
        <Route path="*" element={<Navigate to="/user" replace/>}/>
    </Routes>;
}
