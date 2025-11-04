# AIBlaze Quick Start Guide - Your Blog Format

## Your Blog JSON Format

This is the exact format AIBlaze will generate for your blog uploads:

```json
{
  "id": "blog-012345",
  "slug": "your-blog-url-slug-here",
  "title": "Your Blog Title Here",
  "excerpt": "A brief summary of your blog post (2-3 sentences). This appears on the blog listing page.",
  "content": "<h2>First Heading</h2><p>Your first paragraph goes here. You can use HTML tags for formatting.</p><h2>Second Heading</h2><p>More content here. You can add lists, links, and other HTML elements.</p><ul><li>List item 1</li><li>List item 2</li></ul><h3>Subheading</h3><p>Additional content with <strong>bold text</strong> and <em>italic text</em>.</p>",
  "author": "AIBlaze Team",
  "category": "AI Tools",
  "imagePath": "/generated_images/your_image_name.png",
  "readTime": 7,
  "featured": 1,
  "publishedAt": "2025-11-04"
}
```

## Step-by-Step Workflow

### Step 1: ChatGPT - Get Topic Ideas
1. Enter your keyword (e.g., "AI + Money")
2. Click "Generate Prompt"
3. Click "Copy & Open ChatGPT"
4. Paste in ChatGPT and get 5 topic ideas
5. Pick your favorite topic
6. Click "Next Step"

### Step 2: Perplexity - Write the Blog
1. Paste your chosen topic
2. Click "Generate Prompt"
3. The prompt now includes **your exact JSON format**
4. Click "Copy & Open Perplexity"
5. Paste in Perplexity
6. Wait for the complete blog article + JSON
7. **Copy the entire response** (article + JSON)
8. Click "Next Step"

The Perplexity prompt now asks for:
- Full blog article with HTML formatting
- JSON at the end in YOUR exact format
- All fields: slug, title, excerpt, content, author, category, readTime, featured, publishedAt

### Step 3: Gemini - Create Images
1. Click "Generate Image Prompts"
2. You get 3 prompts:
   - Hero image
   - Infographic
   - Thumbnail
3. Click "Copy All & Open Gemini"
4. Generate images in Gemini
5. Download your favorite image
6. Upload it to your `/generated_images/` folder
7. Note the filename (e.g., `ai-money-tips.png`)
8. Click "Next Step"

### Step 4: Build Final JSON
1. **Paste JSON from Perplexity** - Just the JSON part at the end
2. **Enter Image Path** - Example: `/generated_images/ai-money-tips.png`
3. Click "Generate Blog JSON"
4. Review the preview
5. Click "Download Blog JSON"
6. File downloads as `blog-XXXXXX.json` (unique ID)
7. Click "Save to Supabase" (optional)
8. You're done! 🎉

## What Happens Automatically

AIBlaze will:
- ✅ Parse the JSON from Perplexity
- ✅ Add your image path
- ✅ Generate unique blog ID (`blog-XXXXXX`)
- ✅ Keep all your data (title, excerpt, content, etc.)
- ✅ Create downloadable JSON file
- ✅ Save to database (if you want)

## Example Output Filename
- `blog-190805.json` (ready to upload to your code)

## Tips

1. **Perplexity JSON**: Just copy the JSON part from the end of Perplexity's response
2. **Image Path**: Must start with `/generated_images/`
3. **Unique IDs**: Auto-generated, no duplicates
4. **HTML Content**: Content field has full HTML formatting from Perplexity

## Common Mistakes to Avoid

❌ Don't paste the entire article in Step 4 - just the JSON  
❌ Don't forget the `/` before `generated_images/`  
❌ Don't manually edit the JSON format - Perplexity gives it correctly  
✅ Do copy the exact JSON from Perplexity's response  
✅ Do provide the full image path  
✅ Do check the preview before downloading  

## Your Format is Maintained!

Every field from your original format is preserved:
- `id` - Auto-generated unique ID
- `slug` - From Perplexity
- `title` - From Perplexity
- `excerpt` - From Perplexity
- `content` - Full HTML from Perplexity
- `author` - "AIBlaze Team" (or custom)
- `category` - "AI Tools" (or custom)
- `imagePath` - You provide this
- `readTime` - From Perplexity
- `featured` - From Perplexity (1 or 0)
- `publishedAt` - Today's date (or custom)

Ready to create your first blog? Click "Start New Blog"! 🚀
