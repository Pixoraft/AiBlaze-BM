# AIBlaze Blogging System v2.0

## Overview
AIBlaze is a modern, AI-powered assistant for manually creating and managing SEO-optimized blogs. It helps generate structured prompts for ChatGPT, Perplexity, and Gemini, and converts AI responses into clean JSON blog files ready for GitHub upload.

**Purpose**: Help create 2 blogs daily by providing ready-to-copy prompts and automating blog file generation.

**Target User**: Vivek - AI content creator and blogger

## Project Architecture

### Technology Stack
- **Frontend**: Vanilla JavaScript (SPA)
- **Styling**: Custom CSS with dark + neon gradient theme
- **Database**: Supabase (PostgreSQL)
- **Server**: Python HTTP server (port 5000)
- **Storage**: All blog data and workflow steps stored in Supabase

### File Structure
```
.
├── index.html          # Main HTML structure
├── styles.css          # Dark theme with glassmorphic design
├── app.js              # Application logic and Supabase integration
├── config.js           # Environment variable template
├── server.py           # Python web server with env injection
├── setup_supabase.sql  # Database schema setup
└── replit.md           # This file
```

## Features Implemented

### 1. Dashboard
- Welcome header with personalized greeting
- Daily goal tracking (0/2 blogs)
- Progress statistics and visualization
- Quick action buttons for new blog and records
- Motivation messages

### 2. 4-Step Blog Workflow

#### Step 1: ChatGPT Topic Prompt
- User enters keyword/niche (default: "AI + Money")
- Generates detailed ChatGPT prompt for topic ideas
- Copy & Open ChatGPT button
- Saves to Supabase steps table

#### Step 2: Perplexity Blog Prompt
- User pastes chosen topic
- Generates comprehensive blog writing prompt (1500+ words)
- Includes SEO structure, case studies, sources
- Copy & Open Perplexity button
- Saves to Supabase

#### Step 3: Gemini Image Prompts
- Auto-generates 3 image prompts:
  - Hero image
  - Infographic
  - Thumbnail
- All include "white bottom background to hide watermark"
- Copy & Open Gemini button
- Saves to Supabase

#### Step 4: Final Blog Builder
- User pastes Perplexity article
- Parses and structures into JSON format
- Auto-generates slug, read_time, created_at
- JSON preview with syntax highlighting
- Download JSON button
- Save to Supabase button
- Success message: "Nice work Vivek! Another step toward your AI blogging empire 🚀"

### 3. Records Page
- Table view of all blogs
- Columns: Date, Title, Status
- Actions: View JSON, Download, Mark Uploaded
- Empty state for no blogs

### 4. Settings Page
- Configure AI tool URLs (ChatGPT, Perplexity, Gemini)
- View Supabase connection details
- Save settings to localStorage

## Supabase Database Schema

### Table: steps
```sql
- id (BIGSERIAL PRIMARY KEY)
- step_name (TEXT) - chatgpt_topic_prompt, perplexity_blog_prompt, gemini_image_prompt
- topic (TEXT)
- keyword (TEXT)
- status (TEXT) - completed, in_progress
- created_at (TIMESTAMP)
```

### Table: blogs
```sql
- id (BIGSERIAL PRIMARY KEY)
- title (TEXT)
- slug (TEXT UNIQUE)
- meta_description (TEXT)
- content_json (JSONB) - Complete blog structure
- image_prompt (TEXT)
- blog_url (TEXT)
- created_at (DATE)
- status (TEXT) - ready, uploaded
- updated_at (TIMESTAMP)
```

## Blog JSON Format
```json
{
  "title": "Blog Title",
  "slug": "blog-title",
  "meta_description": "SEO description",
  "created_at": "2025-11-03",
  "read_time": "7 min",
  "tags": ["AI", "blogging"],
  "hero_image_url": "url",
  "image_prompt": "Gemini prompt",
  "content": [
    {"heading": "Introduction", "body": "..."},
    {"heading": "Main Section", "body": "..."}
  ],
  "sources": [
    {"title": "Source", "url": "https://..."}
  ],
  "seo_keywords": ["keyword1", "keyword2"],
  "status": "ready"
}
```

## Design System

### Color Palette
- Background Dark: #0a0a0f
- Card Background: rgba(20, 20, 30, 0.7)
- Purple: #a855f7
- Blue: #3b82f6
- Pink: #ec4899
- Success: #10b981

### UI Features
- Glassmorphic cards with backdrop blur
- Glowing borders and hover effects
- Smooth transitions and animations
- Step progress indicator with active states
- Toast notifications for user feedback
- Responsive design for mobile/tablet

## Environment Variables
Required secrets (set in Replit Secrets):
- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_ANON_KEY` - Your Supabase anon/public key
- `SESSION_SECRET` - Session secret (auto-generated)

## Setup Instructions

1. **Supabase Setup**
   - Go to https://supabase.com
   - Create a new project
   - Run `setup_supabase.sql` in SQL Editor
   - Copy URL and anon key to Replit Secrets

2. **Run the App**
   - Secrets are automatically injected
   - Server runs on port 5000
   - Access via Replit webview

## Workflow Process

1. User clicks "Start New Blog"
2. Enters keyword → generates ChatGPT prompt
3. Copies prompt, opens ChatGPT, chooses topic
4. Pastes topic → generates Perplexity prompt
5. Copies prompt, opens Perplexity, gets article
6. Generates Gemini image prompts
7. Copies prompts, generates images in Gemini
8. Pastes article → generates JSON
9. Downloads JSON file
10. Saves to Supabase
11. Dashboard updates progress

## User Preferences
- User: Vivek
- Daily Goal: 2 blogs
- Default Niche: "AI + Money"
- Target Audience: Indian creators and freelancers
- Theme: Dark with purple/blue gradients

## Recent Changes
- 2025-11-03: Initial creation of AIBlaze Blogging System v2.0
- Implemented complete 4-step workflow
- Integrated Supabase database
- Created dark theme with glassmorphic design
- Added toast notifications and progress tracking

## Notes
- No automated API calls to AI services
- Manual copy-paste workflow for all AI interactions
- All data persists in Supabase
- JSON files downloadable for GitHub upload
- Settings saved to localStorage
- Fully functional single-page application
