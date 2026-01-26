import { useAppForm } from "@/hooks/use-app-form";
import { SignupAuthSchema } from "@/lib/auth-schemas";
import { supabase } from "@/lib/supabase";
import { zodValidator } from "@/lib/zod-validator";
import { useMutation } from "@tanstack/react-query";

export interface SignupFormValues {
    email: string;
    password: string;
}

const signupAction = async ({ email, password }: SignupFormValues) => {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            emailRedirectTo: "/"
        }
    });

    if (error) throw error;
    return data;
};

export const useSignupForm = () => {
    const mutation = useMutation({
        mutationFn: signupAction,
    });

    const form = useAppForm({
        defaultValues: {
            email: "",
            password: "",
        },
        validators: {
            onChange: zodValidator(SignupAuthSchema),
        },
        onSubmit: async ({ value }) => {
            await mutation.mutate(value);
            // await new Promise((resolve, _) => setTimeout(resolve, 2000))
        },
    });

    return {
        form,
        error: mutation.error,
        isPending: mutation.isPending,
    };
};

