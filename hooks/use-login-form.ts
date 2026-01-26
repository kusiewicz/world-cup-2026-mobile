import { useAppForm } from "@/hooks/use-app-form";
import { SigninAuthSchema } from "@/lib/auth-schemas";
import { supabase } from "@/lib/supabase";
import { zodValidator } from "@/lib/zod-validator";
import { useMutation } from "@tanstack/react-query";

export interface LoginFormValues {
    email: string;
    password: string;
}

const loginAction = async ({ email, password }: LoginFormValues) => {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) throw error;
    return data;
};

export const useLoginForm = () => {
    const mutation = useMutation({
        mutationFn: loginAction,
    });

    const form = useAppForm({
        defaultValues: {
            email: "",
            password: "",
        },
        validators: {
            onChange: zodValidator(SigninAuthSchema),
        },
        onSubmit: async ({ value }) => {
            await mutation.mutateAsync(value as LoginFormValues);
        },
    });

    return {
        form,
        error: mutation.error,
        isPending: mutation.isPending,
    };
};

