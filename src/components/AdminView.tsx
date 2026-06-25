import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import { NavBarAdmin } from './header/NavBar'
import { Footer } from './footer/footer'


function AdminView() {
    return (
        <>
            <div className='flex flex-col min-h-screen'>
                <NavBarAdmin />

                <div className='flex-grow bg-gray-50'>
                    <Outlet />
                </div>

                <Footer />
            </div>

            <Toaster position="top-right" />

        </>
    )

}

export default AdminView