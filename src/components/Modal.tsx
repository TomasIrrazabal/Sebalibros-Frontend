import { useEffect, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

type ModalProps = {
    title: string
    /** Ruta a la que se vuelve al cerrar el modal */
    returnTo: string
    children: ReactNode
}

// Shell de modal reutilizable: overlay fijo sobre la página padre (que sigue
// montada detrás vía <Outlet/>). Se cierra con la X, click en el backdrop o Escape.
export default function Modal({ title, returnTo, children }: ModalProps) {
    const navigate = useNavigate()

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') navigate(returnTo)
        }
        document.addEventListener('keydown', onKey)
        return () => document.removeEventListener('keydown', onKey)
    }, [navigate, returnTo])

    return (
        <div
            className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center p-4 overflow-y-auto"
            onClick={() => navigate(returnTo)}
            role="dialog"
            aria-modal="true"
        >
            <div
                className="bg-white rounded-xl shadow-2xl transition-all my-8 w-full max-w-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="text-xl font-extrabold text-indigo-700">{title}</h3>
                    <button
                        type="button"
                        onClick={() => navigate(returnTo)}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                        aria-label="Cerrar modal"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                {children}
            </div>
        </div>
    )
}
