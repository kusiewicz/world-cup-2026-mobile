import { z } from "zod";

export const SignupAuthSchema = z.object({
    email: z.string().email("Invalid email."),
    password: z.string().min(8, "Password must consist of at least 8 characters."),
});

export const SigninAuthSchema = z.object({
    email: z.string().email("Invalid email."),
    password: z.string().min(8, "Password must consist of at least 8 characters."),
});

export const AddTeamSchema = z.object({
    name: z.string().min(1, "Name is required."),
    countryCode: z.string().min(2, "Country code must be at least 2 characters.").max(3, "Country code must be at most 3 characters."),
});
