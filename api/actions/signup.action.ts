import { SignupAuthSchema } from "@/lib/auth-schemas";
import { supabase } from "@/lib/supabase";
import { z } from "zod";

export type SignupActionPayload = z.infer<typeof SignupAuthSchema>;

export const signupAction = async ({ email, password }: SignupActionPayload) => {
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
