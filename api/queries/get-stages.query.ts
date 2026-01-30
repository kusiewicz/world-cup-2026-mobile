import { supabase } from "@/lib/supabase";
import { SupabaseQuery } from "@/types";

interface StagesData {
    id: string;
    name: string;
    multiplier: number;
}

export const getStagesQuery = async () => await supabase.from('stages').select() as SupabaseQuery<StagesData>