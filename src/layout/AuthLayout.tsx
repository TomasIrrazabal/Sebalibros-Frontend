import { Navigate, Outlet } from "react-router-dom"
import { Toaster } from "sonner"
import { useQuery } from "@tanstack/react-query"
import { getUser } from "../api/SebaLibrosAPI"

function AuthLayout() {

    // Validamos la cookie 'auth' (httpOnly) preguntando al backend por el usuario.
    // Hacemos siempre una consulta fresca para no confiar en caché stale (ej. tras logout).
    const { data, isLoading } = useQuery({
        queryKey: ['auth-check'],
        queryFn: getUser,
        retry: 0,
        refetchOnWindowFocus: false,
        staleTime: 0,
        gcTime: 0,
    })

    // Cookie válida -> ya hay sesión iniciada, lo mandamos al panel.
    if (data) return <Navigate to="/admin" replace />

    return (
        <>
            <div className="bg-(--color-violeta-background) min-h-screen">
                <div className="max-w-screen-lg mx-auto pt-10 px-5">

                    <div className="py-10 text-center">
                        {isLoading ? (
                            <p className="text-white/80 text-lg animate-pulse">Verificando sesión...</p>
                        ) : (
                            <Outlet />
                        )}
                    </div>
                </div>
            </div>
            <Toaster position="top-right" />
        </>
    )
}

export default AuthLayout
