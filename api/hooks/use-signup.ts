import { useMutation } from "@tanstack/react-query";
import { signupAction } from "../actions/signup.action";

export const useSignup = () => {
    const mutation = useMutation({
        mutationFn: signupAction,
    });

    return {signup: mutation.mutate, isLoading: mutation.isPending, error: mutation.error}
}
