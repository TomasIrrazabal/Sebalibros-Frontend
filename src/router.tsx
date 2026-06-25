import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import AppLayout from './layout/AppLayout'
import IndexView from './view/IndexView'
import CatalogView from './view/CatalogView'
import DetailedBookView from './view/DetailedBookView'
import ContactView from './view/ContactView'
import BooksTable from './components/BookTable'
import AdminLayout from './layout/AdminLayout'
import ModalEditBook from './components/ModalEditBook'
import ModalCreateBook from './components/ModalCreateBook'
import AuthLayout from './layout/AuthLayout'
import LoginView from './view/LoginView'
import CreateUserCard from './components/user/ModalCreateUser'
import ApiDocs from './view/ApiDocs'
import UpdateAcount from './components/user/UpdateAcount'
import UsersTable from './components/user/UsersTable'
import ModalUpdateAcount from './components/user/ModalUpdateAcount'
import UpdatePassword from './components/user/UpdatePassword'


export default function Router() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <Routes>
                <Route path={'/'} element={<AppLayout />}>
                    <Route index={true} element={<IndexView />} />
                    <Route path='/catalog' element={<CatalogView />} />
                    <Route path='/catalog/:id' element={<DetailedBookView />} />
                    <Route path='/contact' element={<ContactView />} />

                </Route>

                <Route element={<AuthLayout />}>
                    <Route path='/login' element={<LoginView />} />
                </Route>

                <Route element={<AdminLayout />}>
                    {/* Los modales son rutas hijas: la tabla queda montada detrás (Outlet) */}
                    <Route path='/admin' element={<BooksTable />}>
                        <Route path='createbook' element={<ModalCreateBook />} />
                        <Route path='editbook/:id' element={<ModalEditBook />} />
                    </Route>

                    <Route path='/admin/users' element={<UsersTable />}>
                        <Route path='create' element={<CreateUserCard />} />
                        <Route path='edit/:id' element={<ModalUpdateAcount />} />
                    </Route>

                    <Route path='/updateacount' element={<UpdateAcount />} />
                    <Route path='/updatepassword' element={<UpdatePassword />} />

                    <Route path='/docs' element={<ApiDocs />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
