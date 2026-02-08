module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/lib/supabase.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supabase",
    ()=>supabase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-route] (ecmascript) <locals>");
;
const supabaseUrl = ("TURBOPACK compile-time value", "your_supabase_url") || '';
const supabaseAnonKey = ("TURBOPACK compile-time value", "your_supabase_anon_key") || '';
// Avoid crashing if URL is invalid (placeholder or empty)
const isValidUrl = supabaseUrl.startsWith('http');
const createMockClient = ()=>{
    const mockQuery = {
        select: ()=>mockQuery,
        order: ()=>mockQuery,
        eq: ()=>mockQuery,
        single: async ()=>({
                data: null,
                error: null
            }),
        insert: ()=>mockQuery,
        update: ()=>mockQuery,
        delete: ()=>mockQuery,
        then: (onfulfilled)=>Promise.resolve({
                data: [],
                error: null
            }).then(onfulfilled)
    };
    return {
        auth: {
            getSession: async ()=>({
                    data: {
                        session: null
                    },
                    error: null
                }),
            onAuthStateChange: ()=>({
                    data: {
                        subscription: {
                            unsubscribe: ()=>{}
                        }
                    }
                }),
            signOut: async ()=>({
                    error: null
                }),
            signInWithOtp: async ()=>({
                    error: null
                }),
            getUser: async ()=>({
                    data: {
                        user: null
                    },
                    error: null
                })
        },
        from: ()=>mockQuery
    };
};
const supabase = isValidUrl ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(supabaseUrl, supabaseAnonKey) : createMockClient();
}),
"[project]/src/lib/mappers.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mapDbLeadDetailToLeadDetail",
    ()=>mapDbLeadDetailToLeadDetail,
    "mapDbLeadToLead",
    ()=>mapDbLeadToLead
]);
function mapDbLeadToLead(dbLead) {
    return {
        id: dbLead.id,
        companyName: dbLead.company_name || "Unknown Company",
        industry: dbLead.industry || "General Industry",
        location: dbLead.location || "Location Pending",
        signal: dbLead.signal || "No signal data",
        products: dbLead.products || [],
        score: dbLead.score || 0,
        freshness: String(dbLead.freshness || "Unknown"),
        status: dbLead.status || "new",
        territory: dbLead.territory || "Unassigned",
        confidence: dbLead.confidence || 0,
        competitorRisk: dbLead.competitor_risk || "Low"
    };
}
function mapDbLeadDetailToLeadDetail(dbData) {
    const lead = mapDbLeadToLead(dbData);
    return {
        ...lead,
        description: dbData.description || "",
        subIndustry: dbData.sub_industry || "",
        website: dbData.website || "",
        cin: dbData.cin,
        gst: dbData.gst,
        sourceTrustScore: dbData.source_trust_score || 85,
        sourceRegistry: dbData.source_registry || {
            domain: "",
            type: "news",
            trustScore: 85,
            crawlFrequency: "Daily",
            lastSync: new Date().toISOString()
        },
        facilities: dbData.facilities || [],
        signals: dbData.signals || [],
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
        leads: dbData.leads_metadata || {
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
}),
"[project]/src/lib/db.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LEAD_DETAILS",
    ()=>LEAD_DETAILS,
    "getLeadById",
    ()=>getLeadById,
    "getLeads",
    ()=>getLeads,
    "leads",
    ()=>leads,
    "updateLeadStatus",
    ()=>updateLeadStatus
]);
let leads = [
    {
        id: "1",
        companyName: "Deepak Fertilizers & Petrochemicals",
        industry: "Chemicals & Fertilizers",
        location: "Talcher, Odisha",
        signal: "Boiler expansion + FO & LSHS procurement tender",
        products: [
            "FO",
            "HSD",
            "LSHS"
        ],
        score: 94,
        freshness: "2 days",
        status: "new",
        territory: "Rajesh Kumar",
        confidence: 0.94,
        competitorRisk: "Medium"
    },
    {
        id: "2",
        companyName: "JSW Steel Limited",
        industry: "Steel & Manufacturing",
        location: "Bellary, Karnataka",
        signal: "New furnace installation - Furnace Oil demand increase",
        products: [
            "FO",
            "MS",
            "LSS"
        ],
        score: 87,
        freshness: "3 days",
        status: "new",
        territory: "Priya Sharma",
        confidence: 0.87,
        competitorRisk: "High"
    },
    {
        id: "3",
        companyName: "Shipping Corporation of India",
        industry: "Shipping & Marine",
        location: "Mumbai, Maharashtra",
        signal: "Fleet expansion - Bunker fuel procurement",
        products: [
            "Marine Fuels",
            "HSD",
            "Bunker Fuels"
        ],
        score: 82,
        freshness: "5 days",
        status: "new",
        territory: "Vikram Patel",
        confidence: 0.82,
        competitorRisk: "Low"
    },
    {
        id: "4",
        companyName: "NHAI Highway Project",
        industry: "Infrastructure",
        location: "Noida-Agra Expressway",
        signal: "Road development project - Bitumen and HSD demand",
        products: [
            "Bitumen",
            "HSD",
            "LDO"
        ],
        score: 91,
        freshness: "1 day",
        status: "new",
        territory: "Rajesh Kumar",
        confidence: 0.91,
        competitorRisk: "Low"
    },
    {
        id: "5",
        companyName: "Birla Century Textiles",
        industry: "Chemicals & Textiles",
        location: "Bharuch, Gujarat",
        signal: "Expansion of processing unit - MTO and Hexane requirement",
        products: [
            "MTO",
            "Hexane",
            "LDO"
        ],
        score: 78,
        freshness: "1 week",
        status: "accepted",
        territory: "Rakesh Singh",
        confidence: 0.78,
        competitorRisk: "Medium"
    },
    {
        id: "6",
        companyName: "Adani Solar Expansion",
        industry: "Renewable Energy",
        location: "Mundra, Gujarat",
        signal: "New cell manufacturing unit - Industrial lubricants and fuels",
        products: [
            "HSD",
            "LDO",
            "Lubricants"
        ],
        score: 89,
        freshness: "10 days",
        status: "accepted",
        territory: "Rakesh Singh",
        confidence: 0.89,
        competitorRisk: "High"
    }
];
const LEAD_DETAILS = {
    "1": {
        description: "Deepak Fertilizers and Petrochemicals Corporation Ltd (DFPCL) is one of India's leading producers of fertilizers and industrial chemicals.",
        subIndustry: "Industrial Chemicals",
        website: "https://www.dfpcl.com",
        cin: "L24121MH1979PLC021360",
        gst: "27AAACD7890F1Z1",
        sourceTrustScore: 95,
        sourceRegistry: {
            domain: "tenderbulletin.com",
            type: "tender",
            trustScore: 98,
            crawlFrequency: "Daily",
            lastSync: new Date().toISOString()
        },
        facilities: [
            {
                name: "Taloja Plant",
                location: "Maharashtra",
                type: "Fertilizer Complex",
                capacity: "1.2 Million MT",
                products: "AN, Nitric Acid"
            },
            {
                name: "Srikakulam Unit",
                location: "Andhra Pradesh",
                type: "Chemical Plant",
                capacity: "0.5 Million MT",
                products: "Nitric Acid"
            }
        ],
        signals: [
            {
                id: "s1",
                type: "Tender",
                title: "Procurement of Furnace Oil & LSHS",
                source: "National Tender Portal",
                date: "2024-05-15",
                content: "Public tender issued for the annual supply of 50,000 MT of Furnace Oil and Low Sulphur Heavy Stock for boiler operations at Taloja.",
                relevance: "Critical",
                provenance: "https://tenders.gov.in/view/s1"
            }
        ],
        inference: {
            score: 94,
            confidence: 0.96,
            reasoning: [
                "Boiler expansion detected in Q1 report",
                "High-volume tender issued for fuel procurement",
                "Historical preference for HPCL FO/LSHS"
            ],
            topProducts: [
                {
                    name: "FO (Furnace Oil)",
                    confidence: 98,
                    reason: "Direct match with tender specifications"
                },
                {
                    name: "LSHS",
                    confidence: 92,
                    reason: "Alternative fuel requirement noted in logistics memo"
                },
                {
                    name: "HSD",
                    confidence: 75,
                    reason: "Back-up power (Genset) demand correlation"
                }
            ],
            uncertaintyFlag: false
        },
        estimations: {
            annualConsumption: "45,000 MT",
            marketPotential: "₹180 Cr",
            buyingCycle: "Annual Tender",
            decisionMakers: "Head of Procurement, VP Operations"
        },
        leads: {
            score: 94,
            intent: "High (Tender)",
            freshness: "2 days",
            size: "Large Enterprise",
            proximity: "45km (Taloja Depot)",
            status: "new",
            territory: "Rajesh Kumar",
            nextBestAction: "Review tender documents and prepare price bid for FY24-25 supply.",
            competitorRisk: "Medium",
            activeCompetitors: [
                "IOCL",
                "BPCL Direct"
            ]
        }
    },
    "2": {
        description: "JSW Steel is a leading integrated steel manufacturer with a strong presence in Karnataka and Maharashtra.",
        subIndustry: "Steel & Metallurgy",
        website: "https://www.jsw.in",
        cin: "L27102MH1994PLC152925",
        gst: "29AAACJ3245B1Z9",
        sourceTrustScore: 92,
        sourceRegistry: {
            domain: "metalnews.com",
            type: "news",
            trustScore: 90,
            crawlFrequency: "Daily",
            lastSync: new Date().toISOString()
        },
        facilities: [
            {
                name: "Vijayanagar Steel Works",
                location: "Bellary, Karnataka",
                type: "Integrated Steel Plant",
                capacity: "12 MTPA",
                products: "HR Coils, Pellets"
            }
        ],
        signals: [
            {
                id: "s2",
                type: "Expansion",
                title: "Furnace Unit #4 Operational",
                source: "Metal News Network",
                date: "2024-05-18",
                content: "JSW Bellary operations expand with a new furnace unit requiring consistent Fuel Oil supply for thermal processing.",
                relevance: "High",
                provenance: "https://metalnews.com/jsw-furnace-4"
            }
        ],
        inference: {
            score: 87,
            confidence: 0.89,
            reasoning: [
                "New furnace unit operational",
                "High demand for Furnace Oil for metal processing",
                "Large logistics fleet requiring HSD"
            ],
            topProducts: [
                {
                    name: "FO",
                    confidence: 95,
                    reason: "Primary fuel for furnace thermal operations"
                },
                {
                    name: "MS",
                    confidence: 80,
                    reason: "Logistics and corporate fleet usage"
                },
                {
                    name: "HSD",
                    confidence: 88,
                    reason: "Heavy plant machinery and backup power"
                }
            ],
            uncertaintyFlag: false
        },
        estimations: {
            annualConsumption: "85,000 MT",
            marketPotential: "₹340 Cr",
            buyingCycle: "Quarterly Review",
            decisionMakers: "Plant Director, Supply Chain Head"
        },
        leads: {
            score: 87,
            intent: "Medium-High",
            freshness: "3 days",
            size: "Navratna Style Conglomerate",
            proximity: "60km (Bellary Depot)",
            status: "new",
            territory: "Priya Sharma",
            nextBestAction: "Present a volume-based discount proposal for FO supply to the new furnace unit.",
            competitorRisk: "High",
            activeCompetitors: [
                "IOCL",
                "JSW Internal Sourcing"
            ]
        }
    },
    "4": {
        description: "National Highways Authority of India (NHAI) road expansion project under Bharatmala Pariyojana.",
        subIndustry: "Infrastructure",
        website: "https://nhai.gov.in",
        cin: "STATE-GOV-U001",
        gst: "09AAAGN1234A1Z5",
        sourceTrustScore: 100,
        sourceRegistry: {
            domain: "nhai.gov.in",
            type: "corporate",
            trustScore: 100,
            crawlFrequency: "Weekly",
            lastSync: new Date().toISOString()
        },
        facilities: [
            {
                name: "Agra Highway Section",
                location: "UP",
                type: "Project Site",
                capacity: "200 KM",
                products: "Bitumen, Diesel"
            }
        ],
        signals: [
            {
                id: "s4",
                type: "Project Launch",
                title: "Noida-Agra Expressway Phase II",
                source: "Infrastructure News Network",
                date: "2024-05-20",
                content: "Breaking: NHAI approves Phase II of Noida-Agra expressway. Procurement of bitumen and paving materials to begin immediately.",
                relevance: "Critical",
                provenance: "https://infranews.com/nhai-ag-p2"
            }
        ],
        inference: {
            score: 91,
            confidence: 0.94,
            reasoning: [
                "New highway project approved in current territory",
                "Bitumen demand is direct and immediate for paving",
                "Large HSD requirement for heavy machinery"
            ],
            topProducts: [
                {
                    name: "Bitumen (VG-30/VG-40)",
                    confidence: 99,
                    reason: "Primary material for road construction"
                },
                {
                    name: "HSD",
                    confidence: 90,
                    reason: "Heavy machinery and logistics fuel"
                },
                {
                    name: "LDO",
                    confidence: 65,
                    reason: "Supporting auxiliary power units"
                }
            ],
            uncertaintyFlag: false
        },
        estimations: {
            annualConsumption: "12,000 MT",
            marketPotential: "₹65 Cr",
            buyingCycle: "Project Phase",
            decisionMakers: "Project Director NHAI, Chief Engineer"
        },
        leads: {
            score: 91,
            intent: "Explicit (Project)",
            freshness: "1 day",
            size: "Government Body",
            proximity: "15km (Agra Depot)",
            status: "new",
            territory: "Rajesh Kumar",
            nextBestAction: "Contact the Project Director to empanel HPCL as the primary bitumen supplier.",
            competitorRisk: "Low",
            activeCompetitors: [
                "Local Aggregators"
            ]
        }
    }
};
function getLeads() {
    return leads;
}
function getLeadById(id) {
    const lead = leads.find((l)=>l.id === id);
    if (!lead) return null;
    const defaultDetail = {
        description: "Company details are being analyzed by AI intelligence engine...",
        subIndustry: lead.industry,
        website: "www.hpcl.co.in",
        cin: "ANALYSIS-PENDING",
        gst: "ANALYSIS-PENDING",
        sourceTrustScore: 85,
        sourceRegistry: {
            domain: "hpcl-intelligence.internal",
            type: "corporate",
            trustScore: 100,
            crawlFrequency: "Real-time",
            lastSync: new Date().toISOString()
        },
        facilities: [],
        signals: [],
        inference: {
            score: lead.score,
            confidence: lead.confidence,
            reasoning: [
                "Initial signal detection active",
                "Awaiting deep-scrape entity resolution"
            ],
            topProducts: lead.products.map((p)=>({
                    name: p,
                    confidence: 70,
                    reason: `Detected in initial web signal for ${lead.companyName}`
                })),
            uncertaintyFlag: true
        },
        estimations: {
            annualConsumption: "TBD",
            marketPotential: "Analyzing...",
            buyingCycle: "Unknown",
            decisionMakers: "Researching..."
        },
        leads: {
            ...lead,
            intent: "Detected",
            size: "Medium-Large (Est)",
            proximity: "Unknown",
            nextBestAction: "Awaiting AI prioritization...",
            competitorRisk: lead.competitorRisk || "Low",
            activeCompetitors: []
        }
    };
    const detail = LEAD_DETAILS[id] || {};
    return {
        ...lead,
        ...defaultDetail,
        ...detail
    };
}
function updateLeadStatus(id, status) {
    const leadIndex = leads.findIndex((l)=>l.id === id);
    if (leadIndex === -1) return null;
    leads[leadIndex] = {
        ...leads[leadIndex],
        status
    };
    return leads[leadIndex];
}
}),
"[project]/src/app/api/leads/[id]/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabase.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mappers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/mappers.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
;
;
;
;
async function GET(request, { params }) {
    const { id } = params;
    try {
        // Fallback to mock data if Supabase is not configured
        if (!("TURBOPACK compile-time value", "your_supabase_url") || !("TURBOPACK compile-time value", "your_supabase_url").startsWith('http')) {
            const lead = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getLeadById"])(id);
            if (!lead) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Lead not found"
            }, {
                status: 404
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(lead);
        }
        const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabase"].from('leads').select(`
                *,
                lead_details (*)
            `).eq('id', id).single();
        if (error) throw error;
        if (!data) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Lead not found"
        }, {
            status: 404
        });
        // Flatten the data
        const flattenedData = {
            ...data,
            ...data.lead_details
        };
        delete flattenedData.lead_details;
        const leadDetail = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$mappers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mapDbLeadDetailToLeadDetail"])(flattenedData);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(leadDetail);
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__f510ec10._.js.map