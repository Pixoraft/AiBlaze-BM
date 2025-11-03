# Supabase Database Setup Guide

## Step 1: Create Supabase Account & Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click **"New Project"**
4. Fill in the details:
   - **Project Name**: AIBlaze or any name you prefer
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your location
   - **Pricing Plan**: Free tier is sufficient
5. Click **"Create new project"**
6. Wait 1-2 minutes for the project to initialize

## Step 2: Run Database Setup Script

1. In your Supabase project dashboard, find the left sidebar
2. Click on **"SQL Editor"** (it has a `</>` icon)
3. Click **"New query"**
4. Copy the entire contents of `setup_supabase.sql` file
5. Paste it into the SQL editor
6. Click **"Run"** (or press Ctrl+Enter)
7. You should see: "Tables created successfully!" message

## Step 3: Get Your API Credentials

1. In the Supabase dashboard left sidebar, click **"Settings"** (gear icon at bottom)
2. Click **"API"** in the settings menu
3. You'll see two important values:

### Project URL
- Find the section labeled **"Project URL"**
- Copy the URL (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
- This is your **SUPABASE_URL**

### API Keys
- Scroll down to **"Project API keys"**
- Find the **"anon" / "public"** key
- Click the copy icon next to it
- This is your **SUPABASE_ANON_KEY**

## Step 4: Add Secrets to Replit

The secrets should already be added, but if you need to update them:

1. In Replit, open the **Secrets** tab (left sidebar, lock icon)
2. Add or update these two secrets:
   - **Key**: `SUPABASE_URL`
     **Value**: Your Project URL from Step 3
   - **Key**: `SUPABASE_ANON_KEY`
     **Value**: Your anon/public key from Step 3
3. Click **"Add new secret"** or **"Save"**

## Step 5: Verify Connection

1. Restart your Replit app (click Stop then Run)
2. Open the app in the webview
3. Click on **"Settings"** in the navigation
4. You should see your Supabase URL displayed (not ••••)
5. Go back to **"Dashboard"**
6. Try creating a new blog to test the database connection

## Database Schema Overview

Your database now has two tables:

### `steps` Table
Stores each workflow step completion:
- `id` - Auto-incrementing ID
- `step_name` - Which step (chatgpt_topic_prompt, perplexity_blog_prompt, gemini_image_prompt)
- `topic` - The blog topic
- `keyword` - The niche/keyword used
- `status` - Step status (completed, in_progress)
- `created_at` - Timestamp

### `blogs` Table
Stores complete blog records:
- `id` - Auto-incrementing ID
- `title` - Blog title
- `slug` - URL-friendly slug (unique)
- `meta_description` - SEO description
- `content_json` - Complete blog data as JSON
- `image_prompt` - Gemini image prompt
- `blog_url` - Optional published URL
- `created_at` - Date created
- `status` - Blog status (ready, uploaded)
- `updated_at` - Last modified timestamp

## Viewing Your Data

To view your data in Supabase:

1. In Supabase dashboard, click **"Table Editor"** (table icon in sidebar)
2. Select `steps` or `blogs` from the left panel
3. You'll see all your records in a spreadsheet-like view
4. You can:
   - Filter and search
   - Export to CSV
   - Edit records directly
   - Delete records

## Troubleshooting

### Error: "Failed to load resource: 404"
- This is normal before database setup
- Complete Steps 1-4 above to fix

### Error: "Invalid API key"
- Double-check your SUPABASE_ANON_KEY in Replit Secrets
- Make sure you copied the "anon" key, not the "service_role" key
- Restart the Replit app after updating secrets

### Error: "relation does not exist"
- Run the `setup_supabase.sql` script again in SQL Editor
- Make sure the script completed without errors

### Data not saving
- Check browser console for errors (F12 → Console tab)
- Verify your Supabase URL and API key are correct
- Check that RLS policies are enabled (they are in the setup script)

## Security Notes

- The **anon/public** key is safe to use in frontend code
- Never share your **service_role** key (it has full database access)
- Row Level Security (RLS) is enabled for both tables
- All operations are allowed in the current policy (adjust if needed for production)

## Next Steps

Once setup is complete:
1. Start creating your first blog in the app
2. Check the Records page to see saved blogs
3. Download JSON files for your blogs
4. Upload to GitHub as needed

Need help? Check the Supabase documentation: https://supabase.com/docs
