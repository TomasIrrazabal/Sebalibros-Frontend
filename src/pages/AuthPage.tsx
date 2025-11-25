
import { Toaster } from "sonner"
import LoginView from "../features/auth/views/LoginView"

function AuthPage() {
    return (
        <>
            <div className="bg-(--color-violeta-background) min-h-screen">
                <div className="max-w-screen-lg mx-auto pt-10 px-5">

                    <div className="py-10 text-center">
                        <LoginView />
                    </div>
                </div>
            </div>
            <Toaster position="top-right" />
        </>
    )
}

export default AuthPage