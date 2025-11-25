import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom"
import api from "../../../api/axios";
import { isAxiosError } from "axios";
import { toast } from "sonner";

export const useLoginMutation = () => {
    const navigate = useNavigate();


    const loginMutation = useMutation({
        mutationFn: (body: { email: string, password: string }) =>

            api.post('/login', body),
        onError: (error) => {
            if (isAxiosError(error) && error.response) {
                toast.error(error.response.data.error)
            }
        },
        onSuccess: () => navigate('/admin')
    })

    return loginMutation;
}