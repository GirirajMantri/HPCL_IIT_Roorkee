import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { mapDbLeadDetailToLeadDetail } from "@/lib/mappers";

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    const { id } = params;

    try {
        const { data, error } = await supabase
            .from('leads')
            .select(`
                *,
                lead_details (*)
            `)
            .eq('id', id)
            .single();

        if (error) throw error;
        if (!data) return NextResponse.json({ error: "Lead not found" }, { status: 404 });

        // Flatten the data
        const flattenedData = {
            ...data,
            ...data.lead_details
        };
        delete flattenedData.lead_details;

        const leadDetail = mapDbLeadDetailToLeadDetail(flattenedData);
        return NextResponse.json(leadDetail);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
