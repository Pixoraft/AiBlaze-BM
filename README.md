# AIBlaze Blogging System v2.0 ⚡

> Your personal AI-powered assistant for creating SEO-optimized blogs

![Version](https://img.shields.io/badge/version-2.0-purple)
![Status](https://img.shields.io/badge/status-active-green)
![License](https://img.shields.io/badge/license-MIT-blue)

## 🎯 What is AIBlaze?

AIBlaze is a modern web application that helps you create **2 high-quality blogs daily** by guiding you through a systematic 4-step workflow using ChatGPT, Perplexity, and Gemini. It generates ready-to-copy prompts and converts AI responses into clean, SEO-optimized JSON files ready for GitHub upload.

### Built For
- **User**: Vivek - AI content creator
- **Goal**: Create 2 SEO-optimized blogs daily
- **Niche**: AI + Money, targeting Indian creators and freelancers

## ✨ Features

### 📊 Smart Dashboard
- Track daily progress (0/2 goals)
- View total blog count
- Monitor completion percentage
- Motivational messages to keep you going

### 🔄 4-Step Workflow

1. **ChatGPT Topic Generator** - Get 5 trending blog topic ideas
2. **Perplexity Blog Writer** - Generate 1500+ word SEO-optimized articles
3. **Gemini Image Creator** - Create hero images, infographics, and thumbnails
4. **JSON Builder** - Convert blogs to structured, downloadable JSON files

### 📚 Blog Management
- View all created blogs
- Download JSON files
- Track upload status
- Filter by date

### ⚙️ Customizable Settings
- Configure AI tool URLs
- View database connection
- Persistent preferences

### 🎨 Beautiful Design
- Dark theme with purple/blue gradients
- Glassmorphic UI elements
- Smooth animations and transitions
- Responsive layout

## 🚀 Quick Start

### Prerequisites
- Supabase account (free tier works)
- Modern web browser
- Internet connection

### Setup (5 minutes)

1. **Database Setup**
   ```
   Follow instructions in SUPABASE_SETUP.md
   ```

2. **Run the App**
   ```
   The app is already running on port 5000
   Open in your webview to start creating blogs
   ```

3. **Create Your First Blog**
   ```
   Click "Start New Blog" and follow the 4-step workflow
   ```

## 📁 Project Structure

```
.
├── index.html              # Main HTML structure
├── styles.css              # Dark theme & glassmorphic design
├── app.js                  # Application logic & Supabase client
├── config.js               # Environment variable template
├── server.py               # Python web server with env injection
├── setup_supabase.sql      # Database schema
├── replit.md               # Project documentation
├── SUPABASE_SETUP.md       # Database setup guide
├── USER_GUIDE.md           # Complete user manual
└── README.md               # This file
```

## 🗄️ Database Schema

### Table: `steps`
Tracks workflow completion:
- step_name, topic, keyword, status, created_at

### Table: `blogs`
Stores blog records:
- title, slug, meta_description, content_json, image_prompt, blog_url, created_at, status

## 🎨 Tech Stack

- **Frontend**: Vanilla JavaScript (SPA)
- **Styling**: Custom CSS with CSS variables
- **Database**: Supabase (PostgreSQL)
- **Server**: Python 3 HTTP server
- **Environment**: Replit-compatible

## 📖 Documentation

- **[USER_GUIDE.md](USER_GUIDE.md)** - Complete user manual with tips and best practices
- **[SUPABASE_SETUP.md](SUPABASE_SETUP.md)** - Step-by-step database setup
- **[replit.md](replit.md)** - Technical architecture and project details

## 🔐 Environment Variables

Required secrets (already configured in Replit):
- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_ANON_KEY` - Your Supabase anon/public key

## 💡 How It Works

1. **Enter keyword** → AIBlaze generates ChatGPT prompt
2. **Copy & paste** in ChatGPT → Get 5 topic ideas
3. **Choose topic** → AIBlaze generates Perplexity prompt
4. **Copy & paste** in Perplexity → Get full blog article
5. **Auto-generate** image prompts → Use in Gemini
6. **Paste article** → AIBlaze converts to JSON
7. **Download JSON** → Ready for GitHub upload
8. **Track progress** → Dashboard updates automatically

## 🎯 Blog JSON Output

Each blog generates a clean JSON file:

```json
{
  "title": "Blog Title",
  "slug": "url-friendly-slug",
  "meta_description": "SEO description",
  "created_at": "2025-11-03",
  "read_time": "7 min",
  "tags": ["AI", "blogging"],
  "hero_image_url": "url",
  "content": [...],
  "sources": [...],
  "seo_keywords": [...],
  "status": "ready"
}
```

## 🌟 Key Benefits

✅ **No API costs** - Manual copy-paste workflow, no automated API calls  
✅ **Full control** - Review and edit every step  
✅ **SEO-optimized** - Structured for search engines  
✅ **Progress tracking** - Never lose track of your daily goals  
✅ **Data ownership** - All blogs stored in your Supabase database  
✅ **GitHub-ready** - JSON files formatted for easy upload  

## 🔧 Troubleshooting

### Common Issues

**"Unable to load stats" error**
- Database not set up → Follow SUPABASE_SETUP.md

**404 errors in browser**
- Normal before database setup → Complete Supabase setup

**Stats showing 0 blogs**
- Database empty (new project) or connection issue

See USER_GUIDE.md for more troubleshooting tips.

## 📈 Best Practices

1. **Consistency** - Create 2 blogs daily
2. **Quality** - Edit AI content before finalizing
3. **SEO** - Use keywords naturally, include sources
4. **Images** - Generate all 3 types for better engagement
5. **Tracking** - Check Dashboard daily

## 🎨 Design Philosophy

- **Dark mode first** - Reduces eye strain
- **Glassmorphic cards** - Modern, professional look
- **Purple/blue gradients** - AI/tech aesthetic
- **Smooth animations** - Delightful user experience
- **Minimal distractions** - Focus on content creation

## 🚀 Future Enhancements

Potential features:
- Direct API integration with AI tools
- Automated image upload to CDN
- Blog scheduling and publishing
- Analytics and performance tracking
- Team collaboration features
- WordPress integration

## 📝 License

MIT License - Feel free to use and modify

## 🙏 Credits

Built for **Vivek** by Replit Agent  
Powered by **Supabase**, **ChatGPT**, **Perplexity**, and **Gemini**

---

## 🎯 Your Mission

**"Consistency beats everything. Let's make magic today 💜"**

Start creating your AI blogging empire now! Click **"Start New Blog"** in the app.

Daily goal: **2 blogs**  
Your progress: **Check the Dashboard**  
Next step: **Create your first blog** 🚀
