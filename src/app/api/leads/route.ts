import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { mapDbLeadToLead } from "@/lib/mappers";

export async function GET() {
    try {
        const { data, error } = await supabase
            .from('leads')
            .select('*')
            .order('score', { ascending: false });

        if (error) throw error;

        const leads = (data || []).map(mapDbLeadToLead);
        return NextResponse.json(leads);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
