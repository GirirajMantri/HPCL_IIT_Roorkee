import { Lead, LeadDetail, SourceMetadata, Facility, WebSignal, ProductRecomendation } from "@shared/api";

export function mapDbLeadToLead(dbLead: any): Lead {
    return {
        id: dbLead.id,
        companyName: dbLead.company_name,
        industry: dbLead.industry,
        location: dbLead.location,
        signal: dbLead.signal,
        products: dbLead.products || [],
        score: dbLead.score,
        freshness: dbLead.freshness,
        status: dbLead.status,
        territory: dbLead.territory,
        confidence: dbLead.confidence,
        competitorRisk: dbLead.competitor_risk,
    };
}

export function mapDbLeadDetailToLeadDetail(dbData: any): LeadDetail {
    const lead = mapDbLeadToLead(dbData);

    return {
        ...lead,
        description: dbData.description || "",
        subIndustry: dbData.sub_industry || "",
        website: dbData.website || "",
        cin: dbData.cin,
        gst: dbData.gst,
        sourceTrustScore: dbData.source_trust_score || 85,
        sourceRegistry: (dbData.source_registry as SourceMetadata) || {
            domain: "",
            type: "news",
            trustScore: 85,
            crawlFrequency: "Daily",
            lastSync: new Date().toISOString()
        },
        facilities: (dbData.facilities as Facility[]) || [],
        signals: (dbData.signals as WebSignal[]) || [],
        inference: dbData.inference || {
            score: lead.score,
            confidence: lead.confidence,
            reasoning: [],
            topProducts: [],
            uncertaintyFlag: false
        },
        estimations: dbData.estimations || {
            annualConsumption: "Analysing...",
            marketPotential: "Analysing...",
            buyingCycle: "Unknown",
            decisionMakers: "TBD"
        },
        leads: (dbData.leads_metadata) || {
            score: lead.score,
            intent: "Analysing...",
            freshness: lead.freshness,
            size: "Analysing...",
            proximity: "Analysing...",
            status: lead.status,
            territory: lead.territory,
            nextBestAction: "Review Dossier",
            competitorRisk: lead.competitorRisk || "Low",
            activeCompetitors: []
        }
    };
}
