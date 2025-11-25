import { BrowserRouter, Routes, Route } from 'react-router-dom'

// App
import AppPage from './pages/AppPage'
import IndexView from './features/book/views/IndexView'
import CatalogView from './features/book/views/CatalogView'
import DetailedBookView from './features/book/views/DetailedBookView'



// Login
import AuthPage from './pages/AuthPage'

// Admin
import AdminLayout from './layout/AdminLayout'

// Admin-books
import BooksTable from './features/admin/books/components/BookTable'
import ModalEditBook from './features/admin/books/components/ModalEditBook'
import ModalCreateBook from './features/admin/books/components/ModalCreateBook'

// admin-users
import UpdateAcount from './features/admin/users/components/UpdateAcount'
import CreateUserCard from './features/admin/users/components/ModalCreateUser'
import UpdatePassword from './features/admin/users/components/UpdatePassword'
import UsersTable from './features/admin/users/components/UsersTable'
import ModalUpdateAcount from './features/admin/users/components/ModalUpdateAcount'

import ApiDocs from './view/ApiDocs'



export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path={'/'} element={<AppPage />}>
                    <Route index={true} element={<IndexView />} />
                    <Route path='/catalog' element={<CatalogView />} />
                    <Route path='/catalog/:id' element={<DetailedBookView />} />

                </Route>

                <Route path='/login' element={<AuthPage />} />

                <Route element={<AdminLayout />}>
                    <Route path='/admin' element={<BooksTable />} />
                    <Route path='/admin/editbook/:id' element={<ModalEditBook />} />
                    <Route path='/admin/createbook' element={<ModalCreateBook />} />
                    <Route path='/admin/createuser' element={<CreateUserCard />} />

                    <Route path='/updateacount' element={<UpdateAcount />} />
                    <Route path='/updatepassword' element={<UpdatePassword />} />

                    <Route path='/admin/users' element={<UsersTable />} />
                    <Route path='/admin/edituser/:id' element={<ModalUpdateAcount />} />

                    <Route path='/docs' element={<ApiDocs />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
