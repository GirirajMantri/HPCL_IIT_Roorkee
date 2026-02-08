import Groq from "groq-sdk";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

export async function discoverLeadsFromSignal(signalText: string) {
    const prompt = `
    You are the HPCL Lead Intelligence Engine. Analyze the following market signal and extract structured lead information.
    
    Signal: "${signalText}"
    
    Return a JSON object matching the following structure:
    {
      "lead": {
        "companyName": "Full Company Name",
        "industry": "Primary Industry",
        "location": "City, State",
        "signal": "Brief summary of the opportunity",
        "products": ["Product1", "Product2"],
        "score": 0-100,
        "freshness": "e.g., Just Now",
        "territory": "Assigned Officer Name",
        "confidence": 0-1,
        "competitorRisk": "Low" | "Medium" | "High"
      },
      "details": {
        "description": "Deep dive into the company and opportunity",
        "subIndustry": "Specific niche",
        "website": "URL",
        "cin": "Corporate Identity Number if known",
        "gst": "GST number if known",
        "sourceRegistry": {
          "domain": "source website",
          "type": "news" | "tender" | "corporate" | "directory",
          "trustScore": 0-100
        },
        "facilities": [
          { "name": "Facility Name", "location": "Location", "type": "Type", "capacity": "Capacity", "products": "Utilities" }
        ],
        "inference": {
          "reasoning": ["Point 1", "Point 2"],
          "topProducts": [
            { "name": "Product", "confidence": 0-100, "reason": "Why?" }
          ]
        },
        "estimations": {
          "annualConsumption": "EST volume",
          "marketPotential": "EST revenue",
          "buyingCycle": "Phase",
          "decisionMakers": "Stakeholders"
        }
      }
    }
    
    Only return valid JSON. Do not include any other text.
    `;

    const chatCompletion = await groq.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "llama-3.3-70b-versatile",
        response_format: { type: "json_object" },
    });

    return JSON.parse(chatCompletion.choices[0].message.content || "{}");
}
