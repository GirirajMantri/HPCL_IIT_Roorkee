import { NextResponse } from "next/server";
import { discoverLeadsFromSignal } from "@/lib/groq";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
    try {
        const { signal } = await request.json();

        if (!signal) {
            return NextResponse.json({ error: "Signal text is required" }, { status: 400 });
        }

        // 1. Process with Groq
        const structuredRes = await discoverLeadsFromSignal(signal);

        if (!structuredRes.lead || !structuredRes.details) {
            return NextResponse.json({ error: "Failed to extract structured data from signal" }, { status: 500 });
        }

        // 2. Save to Supabase (Lead)
        const { data: leadData, error: leadError } = await supabase
            .from('leads')
            .insert([{
                company_name: structuredRes.lead.companyName,
                industry: structuredRes.lead.industry,
                location: structuredRes.lead.location,
                signal: structuredRes.lead.signal,
                products: structuredRes.lead.products,
                score: structuredRes.lead.score,
                freshness: structuredRes.lead.freshness,
                territory: structuredRes.lead.territory,
                confidence: structuredRes.lead.confidence,
                competitor_risk: structuredRes.lead.competitorRisk,
                status: 'new'
            }])
            .select()
            .single();

        if (leadError) throw leadError;

        // 3. Save to Supabase (Details)
        const { error: detailError } = await supabase
            .from('lead_details')
            .insert([{
                id: leadData.id,
                description: structuredRes.details.description,
                sub_industry: structuredRes.details.subIndustry,
                website: structuredRes.details.website,
                cin: structuredRes.details.cin,
                gst: structuredRes.details.gst,
                source_trust_score: structuredRes.details.sourceRegistry.trustScore,
                source_registry: structuredRes.details.sourceRegistry,
                facilities: structuredRes.details.facilities,
                signals: [{ id: 's_auto', content: signal, type: 'Automated Insight', date: new Date().toISOString(), title: 'Initial Intelligence Discovery', source: 'LeadIQ Discovery Engine', relevance: 'High' }],
                inference: structuredRes.details.inference,
                estimations: structuredRes.details.estimations,
                leads_metadata: {
                    intent: 'High (Automated)',
                    size: 'Medium-Large (EST)',
                    proximity: 'Analysing...',
                    nextBestAction: 'Contact procurement for verification',
                    competitorRisk: structuredRes.lead.competitorRisk,
                    activeCompetitors: []
                }
            }]);

        if (detailError) throw detailError;

        return NextResponse.json({ success: true, lead: leadData });

    } catch (error: any) {
        console.error("Discovery Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
