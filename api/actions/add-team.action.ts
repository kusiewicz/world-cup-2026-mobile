import { AddTeamSchema } from "@/lib/auth-schemas";
import { supabase } from "@/lib/supabase";
import { z } from "zod";

export type AddTeamActionPayload = z.infer<typeof AddTeamSchema>;


export const addTeamAction = async ({ name, countryCode }: AddTeamActionPayload) => await supabase.from('teams').insert({ name, country_code: countryCode })
