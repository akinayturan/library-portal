import {Navigate, Route, Routes} from 'react-router-dom';

import ProfileEdit from "./pages/Profile/ProfileEdit";

import {ADMIN, useCheckRole} from "./providers/UserProvider";
import Users from "./pages/User/Users";
import Languages from "./pages/Language/Languages";

import MailTemplates from "./pages/MailTemplate/MailTemplates";

import Books from "./pages/Book/Books";
import Borrows from "./pages/Borrow/Borrows";
import Members from './pages/Member/Members';
import Categories from "./pages/Category/Categories";
import Barcodes from "./pages/Barcode/Barcodes";
import BookLanguages from "./pages/BookLanguage/BookLanguages";
import Publishers from "./pages/Publisher/Publishers";

export default function Router() {
    const hasRole = useCheckRole();

    return <Routes>
        {hasRole(ADMIN) && <Route path="/language/*" element={<Languages/>}/>}
        {hasRole(ADMIN) && <Route path="/user/*" element={<Users/>}/>}
        <Route path="/profile" element={<ProfileEdit/>}/>
        {hasRole(ADMIN) && <Route path="/book/*" element={<Books/>}/>}
        {hasRole(ADMIN) && <Route path="/member/*" element={<Members/>}/>}
        {hasRole(ADMIN) && <Route path="/borrow/*" element={<Borrows/>}/>}

        { hasRole(ADMIN) && <Route path="/category/*" element={<Categories/>}/> }
        { hasRole(ADMIN) && <Route path="/barcode/*" element={<Barcodes/>}/> }
        { hasRole(ADMIN) && <Route path="/publisher/*" element={<Publishers/>}/> }
        { hasRole(ADMIN) && <Route path="/book_language/*" element={<BookLanguages/>}/> }

        {hasRole(ADMIN) && <Route path="/mail-template/*" element={<MailTemplates/>}/>}
        <Route path="*" element={<Navigate to="/user" replace/>}/>
    </Routes>;
}
