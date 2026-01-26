import { z } from "zod";

export const SignupAuthSchema = z.object({
    email: z.string().email("Invalid email."),
    password: z.string().min(8, "Password must consist of at least 8 characters."),
});

export const SigninAuthSchema = z.object({
    email: z.string().email("Invalid email."),
    password: z.string().min(8, "Password must consist of at least 8 characters."),
});

