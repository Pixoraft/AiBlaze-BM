# AIBlaze Blogging System v2.0

## Overview
AIBlaze is a modern, AI-powered assistant for manually creating and managing SEO-optimized blogs. It helps generate structured prompts for ChatGPT, Perplexity, and Gemini, and converts AI responses into clean JSON blog files ready for upload.

**Purpose**: Help create 2 blogs daily by providing ready-to-copy prompts and automating blog file generation.

**Target User**: Vivek - AI content creator and blogger

## Recent Changes (2025-11-04)
- Updated Perplexity prompt to request user's exact JSON format
- Modified Step 4 to accept JSON from Perplexity + image URL separately
- Changed output format to match user's blog upload structure
- Fixed blog count issue in Dashboard
- Added error handling for Supabase queries
- Updated file naming to use blog ID instead of date-slug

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
├── index.html              # Main HTML structure
├── styles.css              # Dark theme with glassmorphic design
├── app.js                  # Application logic and Supabase integration
├── config.js               # Environment variable template
├── server.py               # Python web server with env injection
├── setup_supabase.sql      # Database schema setup
├── replit.md               # This file (project documentation)
├── README.md               # Project overview
├── SUPABASE_SETUP.md       # Database setup guide
├── USER_GUIDE.md           # Complete user manual
└── QUICK_START.md          # Quick reference for workflow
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
- Generates comprehensive blog writing prompt
- **NEW**: Prompt includes user's exact JSON format specification
- Requests HTML content with proper formatting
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
- **NEW**: Separate inputs for JSON data and image URL
- User pastes JSON from Perplexity
- User provides image path
- Parses JSON and adds image path
- Auto-generates unique blog ID
- JSON preview with syntax highlighting
- Download JSON button (filename: `blog-XXXXXX.json`)
- Save to Supabase button
- Success message: "Nice work Vivek! Another step toward your AI blogging empire 🚀"

### 3. Records Page
- Table view of all blogs
- Columns: Date, Title, Status
- Actions: View JSON, Download
- Empty state for no blogs

### 4. Settings Page
- Configure AI tool URLs (ChatGPT, Perplexity, Gemini)
- View Supabase connection details
- Save settings to localStorage

## Blog JSON Format (User's Format)

```json
{
  "id": "blog-XXXXXX",
  "slug": "url-friendly-slug",
  "title": "Blog Title",
  "excerpt": "2-3 sentence summary",
  "content": "<h2>Heading</h2><p>HTML formatted content...</p>",
  "author": "AIBlaze Team",
  "category": "AI Tools",
  "imagePath": "/generated_images/image.png",
  "readTime": 7,
  "featured": 1,
  "publishedAt": "2025-11-04"
}
```

### Format Details
- **id**: Auto-generated unique ID (blog-XXXXXX)
- **slug**: URL-friendly version of title (from Perplexity)
- **title**: SEO-optimized blog title (from Perplexity)
- **excerpt**: Engaging 2-3 sentence summary (from Perplexity)
- **content**: Full blog as HTML with tags (from Perplexity)
- **author**: Author name (default: "AIBlaze Team")
- **category**: Blog category (default: "AI Tools")
- **imagePath**: User-provided image path
- **readTime**: Estimated reading time in minutes (from Perplexity)
- **featured**: 1 for featured, 0 for regular (from Perplexity)
- **publishedAt**: Publication date (from Perplexity or today)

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
- meta_description (TEXT) - stores excerpt
- content_json (JSONB) - Complete blog structure
- image_prompt (TEXT) - stores imagePath
- blog_url (TEXT)
- created_at (DATE) - stores publishedAt
- status (TEXT) - ready, uploaded
- updated_at (TIMESTAMP)
```

## Design System

### Color Palette
- Background Dark: #0a0a0f
- Card Background: rgba(20, 20, 30, 0.7)
- Purple: #a855f7
- Blue: #3b82f6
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

## Workflow Process

1. User clicks "Start New Blog"
2. Enters keyword → generates ChatGPT prompt → gets 5 topics
3. Copies prompt, opens ChatGPT, chooses topic
4. Pastes topic → generates Perplexity prompt (with exact JSON format)
5. Copies prompt, opens Perplexity, gets article + JSON
6. Generates Gemini image prompts
7. Copies prompts, generates images in Gemini, notes filename
8. Pastes JSON from Perplexity + image path
9. Generates final JSON with unique ID
10. Downloads JSON file (`blog-XXXXXX.json`)
11. Saves to Supabase (optional)
12. Dashboard updates progress

## User Preferences
- User: Vivek
- Daily Goal: 2 blogs
- Default Niche: "AI + Money"
- Target Audience: Indian creators and freelancers
- Theme: Dark with purple/blue gradients
- Blog Format: Custom JSON format for code upload

## Bug Fixes
- Fixed dashboard blog count to show actual number of blogs
- Added error handling for Supabase query failures
- Changed from PostgREST count query to full select + count
- Added try-catch blocks with toast notifications

## Notes
- No automated API calls to AI services
- Manual copy-paste workflow for all AI interactions
- All data persists in Supabase
- JSON files downloadable with unique IDs
- Settings saved to localStorage
- Fully functional single-page application
- Format exactly matches user's upload structure
