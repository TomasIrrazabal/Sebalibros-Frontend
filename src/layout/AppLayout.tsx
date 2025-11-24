import { Link, Outlet } from 'react-router-dom'
import { NavBar } from '../components/header/NavBar'
import { Toaster } from 'sonner'
import { Footer } from '../components/footer/footer'

export default function AppLayout() {
    return (
        <>
            <div className='flex flex-col min-h-screen'>

                <header className='sticky top-0' >
                    <NavBar />
                </header>

                <div className='flex-grow'>
                    <Outlet />

                </div>

                <Footer />


            </div>
            <Toaster position="top-right" />

        </>
    )
}
