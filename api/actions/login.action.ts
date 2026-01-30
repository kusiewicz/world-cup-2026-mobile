import { SigninAuthSchema } from "@/lib/auth-schemas";
import { supabase } from "@/lib/supabase";
import { z } from "zod";

export type LoginFormValues = z.infer<typeof SigninAuthSchema>;

export const loginAction = async ({ email, password }: LoginFormValues) => {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) throw error;
    return data;
};