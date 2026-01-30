import { supabase } from "@/lib/supabase";

export const deleteTeamAction = async (id: string) =>
    supabase.from("teams").delete().eq("id", id);
