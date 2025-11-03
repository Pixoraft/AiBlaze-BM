# AIBlaze Blogging System - User Guide

Welcome to AIBlaze v2.0! This guide will help you start creating amazing SEO-optimized blogs using AI tools.

## 🎯 Your Daily Goal: 2 Blogs

AIBlaze helps you create 2 high-quality blogs every day by guiding you through a simple 4-step process.

## 🚀 Getting Started

### First-Time Setup

1. **Complete Database Setup** (One-time only)
   - Open `SUPABASE_SETUP.md` and follow the instructions
   - This takes about 5 minutes
   - You'll create database tables to store your blogs

2. **Open the App**
   - The app is already running in your webview
   - You'll see the Dashboard with your progress

## 📊 Dashboard Overview

The Dashboard shows:
- **Today's Progress**: How many blogs you've created today (0/2)
- **Total Blogs**: All blogs you've ever created
- **Daily Goal**: Your completion percentage
- **Quick Actions**: Buttons to start a new blog or view records

## ✍️ Creating Your First Blog

Click **"Start New Blog"** to begin the 4-step workflow:

### Step 1: Get Blog Topic Ideas (ChatGPT)

1. **Enter your niche** (default is "AI + Money")
   - Examples: "Freelancing Tips", "Student Finance", "AI Tools"
2. Click **"Generate Prompt"**
3. Click **"Copy & Open ChatGPT"**
   - The prompt is copied to your clipboard
   - ChatGPT opens in a new tab
4. **Paste the prompt** in ChatGPT (Ctrl+V)
5. **Review the 5 topic suggestions** ChatGPT gives you
6. **Pick your favorite topic**
7. Click **"Next Step"** in AIBlaze

### Step 2: Write Your Blog (Perplexity)

1. **Paste your chosen topic** from ChatGPT
   - Example: "How Students Can Use AI to Make ₹10,000/Month"
2. Click **"Generate Prompt"**
3. Click **"Copy & Open Perplexity"**
   - The detailed writing prompt is copied
   - Perplexity opens in a new tab
4. **Paste the prompt** in Perplexity
5. **Wait for Perplexity** to generate your complete blog article
   - It will include title, sections, case studies, sources
6. **Copy the entire article** from Perplexity
7. Click **"Next Step"** in AIBlaze

### Step 3: Create Blog Images (Gemini)

1. Click **"Generate Image Prompts"**
2. AIBlaze creates 3 image prompts for you:
   - **Hero Image** - Main banner
   - **Infographic** - Process/steps visual
   - **Thumbnail** - Social media preview
3. Click **"Copy All & Open Gemini"**
   - All prompts are copied
   - Gemini opens in a new tab
4. **Paste and generate** each image in Gemini
5. **Download the images** you like
6. Click **"Next Step"** in AIBlaze

### Step 4: Generate Blog JSON

1. **Paste your blog article** from Perplexity into the text box
2. Click **"Generate Blog JSON"**
3. AIBlaze automatically creates:
   - Clean JSON structure
   - SEO-friendly slug
   - Estimated read time
   - Metadata and keywords
4. **Review the JSON preview**
5. Click **"Download Blog JSON"**
   - A `.json` file downloads to your computer
6. Click **"Save to Supabase"**
   - Your blog is saved to the database

🎉 **Success!** You'll see: "Nice work Vivek! Another step toward your AI blogging empire 🚀"

## 📚 Managing Your Blogs

### View All Blogs (Records Page)

Click **"Records"** in the navigation to see all your blogs:

- **Date**: When you created each blog
- **Title**: Blog title
- **Status**: "ready" or "uploaded"
- **Actions**:
  - **View JSON**: Preview the blog data
  - **Download**: Get the JSON file again
  - **Mark Uploaded**: (Future feature)

## ⚙️ Settings

Click **"Settings"** to configure:

- **ChatGPT URL**: Where ChatGPT opens (default: chat.openai.com)
- **Perplexity URL**: Where Perplexity opens (default: perplexity.ai)
- **Gemini URL**: Where Gemini opens (default: gemini.google.com)
- **Database Info**: View your Supabase connection (read-only)

Settings are saved automatically to your browser.

## 💡 Pro Tips

### Making the Most of AIBlaze

1. **Stick to Your Niche**
   - Use consistent keywords for better results
   - "AI + Money" is proven to work well for Indian audience

2. **Edit AI Prompts**
   - You can customize the generated prompts before copying
   - Add specific requirements or adjust the tone

3. **Track Your Progress**
   - Check the Dashboard daily to see your streak
   - Aim for 2 blogs every day consistently

4. **Use the JSON Files**
   - Upload them to your GitHub blog repository
   - They're already formatted and ready to use
   - Include all metadata for SEO

5. **Save Variations**
   - If ChatGPT gives you multiple good topics, create multiple blogs
   - Perplexity can write different angles on the same topic

## 🎨 Understanding the Design

### Color Meanings

- **Purple glow** = Active/selected items
- **Blue gradient** = Primary actions
- **Green** = Success/completed
- **Dark background** = Focused, distraction-free workspace

### Visual Feedback

- **Glowing borders** = Hover your mouse to see interactions
- **Toast notifications** = Pop-up messages in top-right
  - "Prompt Copied ✅" = Success
  - "Saved to Supabase 💾" = Data saved
- **Step indicators** = Shows your progress (1 → 2 → 3 → 4)

## 🔧 Troubleshooting

### "Unable to load stats" Error

- **Cause**: Database not set up yet
- **Fix**: Follow `SUPABASE_SETUP.md` instructions

### "Failed to load resource: 404"

- **Cause**: Normal before database setup
- **Fix**: Complete Supabase setup, then refresh

### Prompts Not Copying

- **Fix**: Click the copy button again
- **Check**: Browser permissions for clipboard access

### AI Tools Not Opening

- **Check**: Pop-up blocker might be blocking new tabs
- **Fix**: Allow pop-ups from this site in browser settings

### JSON Not Downloading

- **Check**: Browser download permissions
- **Fix**: Allow downloads from this site

## 📝 Blog JSON Structure Explained

Each blog file contains:

```json
{
  "title": "Your Blog Title",
  "slug": "url-friendly-slug",
  "meta_description": "SEO description",
  "created_at": "2025-11-03",
  "read_time": "7 min",
  "tags": ["tag1", "tag2"],
  "hero_image_url": "image-url",
  "content": [
    { "heading": "Section", "body": "Content..." }
  ],
  "sources": [
    { "title": "Source", "url": "link" }
  ],
  "seo_keywords": ["keyword1", "keyword2"],
  "status": "ready"
}
```

### What Each Field Means

- **title**: Main blog heading
- **slug**: URL path (e.g., example.com/blog/your-slug)
- **meta_description**: Shows in Google search results
- **created_at**: Publication date
- **read_time**: How long to read (auto-calculated)
- **tags**: Categories for filtering
- **content**: All blog sections and paragraphs
- **sources**: Reference links (for credibility)
- **seo_keywords**: For search optimization

## 🎯 Best Practices

### For Better SEO

1. **Choose trending topics** from ChatGPT
2. **Include keywords** naturally in your content
3. **Add sources** for credibility (Perplexity does this)
4. **Use proper headings** (H2s, H3s)
5. **Write 1500+ words** for better ranking

### For Consistency

1. **Create blogs daily** - build a habit
2. **Same time each day** - morning works best
3. **Track your streak** on the Dashboard
4. **Review old blogs** in Records page

### For Quality

1. **Edit AI content** before finalizing
2. **Add personal examples** to make it unique
3. **Verify facts** from the sources
4. **Check for grammar** before saving

## 🚀 Advanced Workflow

Once you're comfortable, try this:

1. **Batch topic generation**: Get 10 topics at once from ChatGPT
2. **Write multiple blogs**: Use Perplexity for 2-3 topics in one session
3. **Create all images**: Generate all images together in Gemini
4. **Bulk download**: Create multiple JSON files at once

## 📱 Keyboard Shortcuts

- **Ctrl+C**: Copy (after clicking copy button)
- **Ctrl+V**: Paste content
- **Alt+1**: Go to Dashboard (future feature)
- **Alt+2**: Go to New Blog (future feature)

## 🌟 Success Metrics

Track these to measure your growth:

- **Daily blogs**: Aim for 2/day
- **Weekly blogs**: Target 14/week
- **Monthly blogs**: Goal of 60/month
- **Total blogs**: Build your content empire
- **Consistency streak**: How many days in a row

## 💬 Need Help?

If you encounter issues:

1. Check this guide first
2. Review `SUPABASE_SETUP.md` for database issues
3. Check browser console (F12) for errors
4. Verify Supabase credentials in Settings

## 🎉 Celebrate Your Wins

Every time you complete a blog:
- ✅ You get closer to your daily goal
- 📈 Your total blog count increases
- 🏆 You build your AI content empire
- 💜 You're making magic happen!

Remember: **Consistency beats everything.**

Start creating your first blog now! 🚀
