-- Create Leads Table
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_name TEXT NOT NULL,
  industry TEXT NOT NULL,
  location TEXT NOT NULL,
  signal TEXT NOT NULL,
  products TEXT[] NOT NULL,
  score INTEGER NOT NULL,
  freshness TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  territory TEXT NOT NULL,
  confidence FLOAT NOT NULL,
  competitor_risk TEXT CHECK (competitor_risk IN ('Low', 'Medium', 'High')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Lead Details Table
CREATE TABLE lead_details (
  id UUID PRIMARY KEY REFERENCES leads(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  sub_industry TEXT NOT NULL,
  website TEXT NOT NULL,
  cin TEXT,
  gst TEXT,
  source_trust_score INTEGER DEFAULT 85,
  source_registry JSONB, -- Stores domain, type, trustScore, etc.
  facilities JSONB,      -- Array of facility objects
  signals JSONB,         -- Array of web signal objects
  inference JSONB,       -- Object with score, reasoning, topProducts, etc.
  estimations JSONB,     -- Object with annualConsumption, marketPotential, etc.
  leads_metadata JSONB,  -- Object with intent, size, proximity, nextBestAction, etc.
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_details ENABLE ROW LEVEL SECURITY;

-- Create Policies (Allow authenticated users to read everything for now)
CREATE POLICY "Allow authenticated read access" ON leads FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read access" ON lead_details FOR SELECT TO authenticated USING (true);
