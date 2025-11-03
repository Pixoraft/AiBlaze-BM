-- AIBlaze Blogging System v2.0
-- Supabase Database Setup Script
-- Run this in your Supabase SQL Editor

-- Table 1: steps
-- Stores workflow step records
CREATE TABLE IF NOT EXISTS steps (
    id BIGSERIAL PRIMARY KEY,
    step_name TEXT NOT NULL,
    topic TEXT,
    keyword TEXT,
    status TEXT DEFAULT 'in_progress',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table 2: blogs
-- Stores complete blog records
CREATE TABLE IF NOT EXISTS blogs (
    id BIGSERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    meta_description TEXT,
    content_json JSONB,
    image_prompt TEXT,
    blog_url TEXT,
    created_at DATE DEFAULT CURRENT_DATE,
    status TEXT DEFAULT 'ready',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_steps_created_at ON steps(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_blogs_created_at ON blogs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_blogs_status ON blogs(status);
CREATE INDEX IF NOT EXISTS idx_blogs_slug ON blogs(slug);

-- Enable Row Level Security (RLS) - Optional but recommended
ALTER TABLE steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

-- Create policies to allow all operations (adjust based on your needs)
CREATE POLICY "Enable all operations for steps" ON steps
    FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Enable all operations for blogs" ON blogs
    FOR ALL USING (true) WITH CHECK (true);

-- Verify tables created
SELECT 'Tables created successfully!' as message;
