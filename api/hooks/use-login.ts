import { useMutation } from "@tanstack/react-query";
import { loginAction } from "../actions/login.action";

export const useLogin = () => {
    const mutation = useMutation({
        mutationFn: loginAction,
    });

    return {login: mutation.mutate, isLoading: mutation.isPending, error: mutation.error}
}