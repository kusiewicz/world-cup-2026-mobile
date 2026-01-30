import { supabase } from "@/lib/supabase";
import { SupabaseQuery } from "@/types";

interface TeamsData {
    id: string;
    name: string;
    country_code: number;
}

export const getTeamsQuery = async () => await supabase.from('teams').select() as SupabaseQuery<TeamsData>
