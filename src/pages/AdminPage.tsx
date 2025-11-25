import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import { NavBarAdmin } from '../features/admin/components/NavBar'
import { Footer } from '../components/footer/footer'

export default function AdminPage() {
    return (
        <>
            <div className='flex flex-col min-h-screen'>
                <NavBarAdmin />

                <div className='flex-grow'>
                    <Outlet />
                </div>

                <Footer />
            </div>

            <Toaster position="top-right" />

        </>
    )

}

