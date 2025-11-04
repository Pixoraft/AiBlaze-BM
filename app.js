// AIBlaze Blogging System v2.0
// Main Application Logic

const SUPABASE_URL = window.ENV?.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = window.ENV?.SUPABASE_ANON_KEY || '';

// Supabase Client
class SupabaseClient {
    constructor(url, key) {
        this.url = url;
        this.key = key;
        this.headers = {
            'Content-Type': 'application/json',
            'apikey': key,
            'Authorization': `Bearer ${key}`
        };
    }

    async insert(table, data) {
        const response = await fetch(`${this.url}/rest/v1/${table}`, {
            method: 'POST',
            headers: this.headers,
            body: JSON.stringify(data)
        });
        return await response.json();
    }

    async select(table, query = '') {
        const response = await fetch(`${this.url}/rest/v1/${table}?${query}`, {
            method: 'GET',
            headers: this.headers
        });
        return await response.json();
    }

    async update(table, id, data) {
        const response = await fetch(`${this.url}/rest/v1/${table}?id=eq.${id}`, {
            method: 'PATCH',
            headers: this.headers,
            body: JSON.stringify(data)
        });
        return await response.json();
    }
}

const supabase = new SupabaseClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// App State
const AppState = {
    currentPage: 'dashboard',
    workflowData: {
        step: 0,
        keyword: '',
        topic: '',
        imagePrompts: [],
        blogContent: '',
        currentBlogId: null
    },
    settings: {
        chatgptUrl: 'https://chat.openai.com',
        perplexityUrl: 'https://www.perplexity.ai',
        geminiUrl: 'https://gemini.google.com'
    }
};

// Utility Functions
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Prompt Copied to Clipboard ✅');
    });
}

function openUrl(url) {
    window.open(url, '_blank');
}

function generateSlug(title) {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}

function estimateReadTime(content) {
    const words = content.split(/\s+/).length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} min`;
}

function getCurrentDate() {
    return new Date().toISOString().split('T')[0];
}

// Navigation
function navigateTo(page) {
    AppState.currentPage = page;
    
    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === page) {
            link.classList.add('active');
        }
    });
    
    // Render page
    renderPage(page);
}

// Page Renderers
function renderPage(page) {
    const content = document.getElementById('content');
    
    switch(page) {
        case 'dashboard':
            renderDashboard(content);
            break;
        case 'workflow':
            renderWorkflow(content);
            break;
        case 'records':
            renderRecords(content);
            break;
        case 'settings':
            renderSettings(content);
            break;
    }
}

async function renderDashboard(container) {
    const today = getCurrentDate();
    
    let todayCount = 0;
    let totalCount = 0;
    
    try {
        // Get today's blogs
        const blogs = await supabase.select('blogs', `created_at=eq.${today}`);
        todayCount = Array.isArray(blogs) ? blogs.length : 0;
        
        // Get all blogs count - get all blogs and count them
        const allBlogs = await supabase.select('blogs', '');
        totalCount = Array.isArray(allBlogs) ? allBlogs.length : 0;
    } catch (error) {
        console.error('Failed to load dashboard stats:', error);
        showToast('Unable to load stats. Please check your database connection.', 'error');
    }
    
    const dailyGoal = 2;
    const progress = (todayCount / dailyGoal) * 100;
    
    container.innerHTML = `
        <div class="dashboard-header">
            <h2>Welcome back, Vivek 👋</h2>
            <p style="font-size: 1.2rem; color: var(--text-secondary);">Let's build your AI Empire today.</p>
            <p class="motivation">Consistency beats everything. Let's make magic today 💜</p>
        </div>
        
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-value">${todayCount}/${dailyGoal}</div>
                <div class="stat-label">Today's Progress</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${totalCount}</div>
                <div class="stat-label">Total Blogs</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${Math.round(progress)}%</div>
                <div class="stat-label">Daily Goal</div>
            </div>
        </div>
        
        <div class="card">
            <div class="progress-container">
                <div class="progress-label">
                    <span>Daily Progress</span>
                    <span>${todayCount} / ${dailyGoal} blogs</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
            </div>
        </div>
        
        <div class="card">
            <h3 style="margin-bottom: 1rem;">Quick Actions</h3>
            <div class="action-buttons">
                <button class="btn btn-primary" onclick="navigateTo('workflow')">
                    🚀 Start New Blog
                </button>
                <button class="btn btn-secondary" onclick="navigateTo('records')">
                    📚 View All Blogs
                </button>
            </div>
        </div>
    `;
}

function renderWorkflow(container) {
    const step = AppState.workflowData.step;
    
    container.innerHTML = `
        <div class="workflow-container">
            <h2 style="text-align: center; margin-bottom: 2rem;">Create New Blog</h2>
            
            <div class="step-indicator">
                <div class="step ${step >= 0 ? 'active' : ''} ${step > 0 ? 'completed' : ''}">
                    <div class="step-number">1</div>
                    <div class="step-label">ChatGPT Topic</div>
                </div>
                <div class="step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}">
                    <div class="step-number">2</div>
                    <div class="step-label">Perplexity Blog</div>
                </div>
                <div class="step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}">
                    <div class="step-number">3</div>
                    <div class="step-label">Gemini Images</div>
                </div>
                <div class="step ${step >= 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}">
                    <div class="step-number">4</div>
                    <div class="step-label">Final Blog</div>
                </div>
            </div>
            
            <div id="workflow-step"></div>
        </div>
    `;
    
    renderWorkflowStep(step);
}

function renderWorkflowStep(step) {
    const stepContainer = document.getElementById('workflow-step');
    
    switch(step) {
        case 0:
            renderStep1(stepContainer);
            break;
        case 1:
            renderStep2(stepContainer);
            break;
        case 2:
            renderStep3(stepContainer);
            break;
        case 3:
            renderStep4(stepContainer);
            break;
    }
}

function renderStep1(container) {
    container.innerHTML = `
        <div class="card active">
            <h3>Step 1: Generate ChatGPT Topic Prompt</h3>
            <p style="color: var(--text-secondary); margin: 1rem 0;">
                Enter your keyword/niche to generate trending blog topic ideas.
            </p>
            
            <div class="form-group">
                <label class="form-label">Keyword/Niche</label>
                <input type="text" class="form-input" id="keyword-input" 
                       value="${AppState.workflowData.keyword || 'AI + Money'}" 
                       placeholder="e.g., AI + Money, Freelancing, Productivity">
            </div>
            
            <div id="prompt-display"></div>
            
            <div class="action-buttons">
                <button class="btn btn-primary" onclick="generateChatGPTPrompt()">
                    ✨ Generate Prompt
                </button>
            </div>
        </div>
    `;
}

async function generateChatGPTPrompt() {
    const keyword = document.getElementById('keyword-input').value;
    AppState.workflowData.keyword = keyword;
    
    const prompt = `Give me 5 trending and valuable blog topics in the '${keyword}' niche for Indian creators and freelancers that have high SEO potential and engagement. Make them specific, actionable, and worth reading.`;
    
    const promptDisplay = document.getElementById('prompt-display');
    promptDisplay.innerHTML = `
        <div class="prompt-box">${prompt}</div>
        <div class="action-buttons">
            <button class="btn btn-success" onclick="copyAndOpen('${AppState.settings.chatgptUrl}', \`${prompt.replace(/`/g, '\\`')}\`)">
                📋 Copy & Open ChatGPT
            </button>
            <button class="btn btn-secondary" onclick="nextStep()">
                Next Step →
            </button>
        </div>
    `;
    
    // Save to Supabase
    await supabase.insert('steps', {
        step_name: 'chatgpt_topic_prompt',
        keyword: keyword,
        status: 'completed',
        created_at: new Date().toISOString()
    });
    
    showToast('ChatGPT prompt generated! 🎯');
}

function renderStep2(container) {
    container.innerHTML = `
        <div class="card active">
            <h3>Step 2: Generate Perplexity Blog Prompt</h3>
            <p style="color: var(--text-secondary); margin: 1rem 0;">
                Paste your chosen topic from ChatGPT to generate a detailed blog writing prompt.
            </p>
            
            <div class="form-group">
                <label class="form-label">Blog Topic (from ChatGPT)</label>
                <input type="text" class="form-input" id="topic-input" 
                       value="${AppState.workflowData.topic}"
                       placeholder="e.g., How Students Can Use AI to Make ₹10,000/Month">
            </div>
            
            <div id="prompt-display"></div>
            
            <div class="action-buttons">
                <button class="btn btn-primary" onclick="generatePerplexityPrompt()">
                    ✨ Generate Prompt
                </button>
                <button class="btn btn-secondary" onclick="prevStep()">
                    ← Previous
                </button>
            </div>
        </div>
    `;
}

async function generatePerplexityPrompt() {
    const topic = document.getElementById('topic-input').value;
    AppState.workflowData.topic = topic;
    
    const prompt = `Write a detailed, fact-checked, SEO-optimized blog article (1500+ words) on the topic "${topic}".

Write in a conversational, engaging tone for Indian creators and freelancers. Make it practical and actionable.

Include:
- 4-6 Main Sections with H2 and H3 headings
- 2 Real-world case studies or examples
- Lists, bold text, and italic text for better readability
- Conclusion with actionable takeaways

IMPORTANT: At the end, provide the complete blog data in this EXACT JSON format:

{
  "slug": "url-friendly-slug-here",
  "title": "Your SEO-Friendly Blog Title",
  "excerpt": "A compelling 2-3 sentence summary that makes people want to read more",
  "content": "<h2>First Heading</h2><p>Your content here with HTML formatting. Use <strong>bold</strong> and <em>italic</em> tags.</p><h2>Second Heading</h2><p>More content...</p><ul><li>List item 1</li><li>List item 2</li></ul>",
  "author": "AIBlaze Team",
  "category": "AI Tools",
  "readTime": 7,
  "featured": 1,
  "publishedAt": "2025-11-04"
}

Make sure:
- "content" field contains ALL blog text as HTML (with <h2>, <h3>, <p>, <ul>, <li>, <strong>, <em> tags)
- "excerpt" is engaging and SEO-friendly
- "readTime" is estimated in minutes
- "featured" is 1 for featured posts, 0 for regular
- "publishedAt" is today's date

Provide ONLY the JSON at the very end, after writing the full article.`;
    
    const promptDisplay = document.getElementById('prompt-display');
    promptDisplay.innerHTML = `
        <div class="prompt-box">${prompt}</div>
        <div class="action-buttons">
            <button class="btn btn-success" onclick="copyAndOpen('${AppState.settings.perplexityUrl}', \`${prompt.replace(/`/g, '\\`')}\`)">
                📋 Copy & Open Perplexity
            </button>
            <button class="btn btn-secondary" onclick="nextStep()">
                Next Step →
            </button>
        </div>
    `;
    
    // Save to Supabase
    await supabase.insert('steps', {
        step_name: 'perplexity_blog_prompt',
        topic: topic,
        status: 'completed',
        created_at: new Date().toISOString()
    });
    
    showToast('Perplexity prompt generated! 📝');
}

function renderStep3(container) {
    container.innerHTML = `
        <div class="card active">
            <h3>Step 3: Generate Gemini Image Prompts</h3>
            <p style="color: var(--text-secondary); margin: 1rem 0;">
                Use these prompts to generate images for your blog in Gemini.
            </p>
            
            <div id="prompt-display"></div>
            
            <div class="action-buttons">
                <button class="btn btn-primary" onclick="generateGeminiPrompts()">
                    ✨ Generate Image Prompts
                </button>
                <button class="btn btn-secondary" onclick="prevStep()">
                    ← Previous
                </button>
            </div>
        </div>
    `;
    
    if (AppState.workflowData.imagePrompts.length > 0) {
        generateGeminiPrompts();
    }
}

async function generateGeminiPrompts() {
    const topic = AppState.workflowData.topic;
    
    const prompts = [
        `Create a professional hero banner image for a blog about "${topic}". Modern, clean design with vibrant colors. Include white bottom background to hide watermark. 16:9 aspect ratio.`,
        `Create an infographic-style image showing the key process or steps related to "${topic}". Clean, minimal design with icons and text. Include white bottom background to hide watermark.`,
        `Create an eye-catching thumbnail image for "${topic}". Bold text overlay, engaging visuals. Include white bottom background to hide watermark. 1200x630 pixels.`
    ];
    
    AppState.workflowData.imagePrompts = prompts;
    
    const promptDisplay = document.getElementById('prompt-display');
    promptDisplay.innerHTML = `
        <div style="margin-bottom: 1rem;">
            <h4 style="color: var(--purple); margin-bottom: 0.5rem;">1. Hero Image</h4>
            <div class="prompt-box">${prompts[0]}</div>
        </div>
        <div style="margin-bottom: 1rem;">
            <h4 style="color: var(--purple); margin-bottom: 0.5rem;">2. Infographic</h4>
            <div class="prompt-box">${prompts[1]}</div>
        </div>
        <div style="margin-bottom: 1rem;">
            <h4 style="color: var(--purple); margin-bottom: 0.5rem;">3. Thumbnail</h4>
            <div class="prompt-box">${prompts[2]}</div>
        </div>
        <div class="action-buttons">
            <button class="btn btn-success" onclick="copyAllImagePrompts()">
                📋 Copy All & Open Gemini
            </button>
            <button class="btn btn-secondary" onclick="nextStep()">
                Next Step →
            </button>
        </div>
    `;
    
    // Save to Supabase
    await supabase.insert('steps', {
        step_name: 'gemini_image_prompt',
        topic: topic,
        status: 'completed',
        created_at: new Date().toISOString()
    });
    
    showToast('Image prompts generated! 🎨');
}

function copyAllImagePrompts() {
    const allPrompts = AppState.workflowData.imagePrompts.join('\n\n---\n\n');
    copyToClipboard(allPrompts);
    openUrl(AppState.settings.geminiUrl);
}

function renderStep4(container) {
    container.innerHTML = `
        <div class="card active">
            <h3>Step 4: Build Final Blog JSON</h3>
            <p style="color: var(--text-secondary); margin: 1rem 0;">
                Paste the JSON data from Perplexity and provide your image URL to generate the final blog file.
            </p>
            
            <div class="form-group">
                <label class="form-label">Paste JSON Data from Perplexity</label>
                <textarea class="form-textarea" id="blog-json" 
                          placeholder='Paste the JSON object from Perplexity here... { "slug": "...", "title": "...", ... }'
                          style="min-height: 200px;">${AppState.workflowData.blogContent}</textarea>
            </div>
            
            <div class="form-group">
                <label class="form-label">Image URL (from Gemini)</label>
                <input type="text" class="form-input" id="image-url" 
                       value="${AppState.workflowData.imageUrl || ''}"
                       placeholder="/generated_images/your_image_name.png">
                <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;">
                    Example: /generated_images/ai-money-blog.png
                </p>
            </div>
            
            <div id="json-preview"></div>
            
            <div class="action-buttons">
                <button class="btn btn-primary" onclick="generateBlogJSON()">
                    🔨 Generate Blog JSON
                </button>
                <button class="btn btn-secondary" onclick="prevStep()">
                    ← Previous
                </button>
            </div>
        </div>
    `;
}

async function generateBlogJSON() {
    const jsonInput = document.getElementById('blog-json').value;
    const imageUrl = document.getElementById('image-url').value;
    
    if (!jsonInput.trim()) {
        showToast('Please paste the JSON data from Perplexity first!', 'error');
        return;
    }
    
    if (!imageUrl.trim()) {
        showToast('Please provide the image URL!', 'error');
        return;
    }
    
    let perplexityData;
    try {
        // Try to parse the JSON from Perplexity
        perplexityData = JSON.parse(jsonInput);
    } catch (error) {
        showToast('Invalid JSON format! Please paste valid JSON from Perplexity.', 'error');
        console.error('JSON parse error:', error);
        return;
    }
    
    // Save to state
    AppState.workflowData.blogContent = jsonInput;
    AppState.workflowData.imageUrl = imageUrl;
    
    // Generate unique blog ID
    const blogId = 'blog-' + String(Date.now()).slice(-6);
    
    // Create the final blog data in your required format
    const blogData = {
        id: blogId,
        slug: perplexityData.slug || generateSlug(perplexityData.title || 'untitled'),
        title: perplexityData.title || 'Untitled Blog',
        excerpt: perplexityData.excerpt || 'No excerpt provided',
        content: perplexityData.content || '<p>No content provided</p>',
        author: perplexityData.author || 'AIBlaze Team',
        category: perplexityData.category || 'AI Tools',
        imagePath: imageUrl,
        readTime: perplexityData.readTime || 7,
        featured: perplexityData.featured !== undefined ? perplexityData.featured : 1,
        publishedAt: perplexityData.publishedAt || getCurrentDate()
    };
    
    const jsonPreview = document.getElementById('json-preview');
    jsonPreview.innerHTML = `
        <h4 style="color: var(--purple); margin: 1rem 0;">Generated JSON Preview:</h4>
        <div class="json-preview">${JSON.stringify(blogData, null, 2)}</div>
        <div class="action-buttons">
            <button class="btn btn-success" onclick="downloadBlogJSON(${JSON.stringify(blogData).replace(/"/g, '&quot;')})">
                💾 Download Blog JSON
            </button>
            <button class="btn btn-primary" onclick="saveBlogToSupabase(${JSON.stringify(blogData).replace(/"/g, '&quot;')})">
                ☁️ Save to Supabase
            </button>
        </div>
    `;
    
    showToast('Blog JSON Generated ✅');
}

async function downloadBlogJSON(blogData) {
    if (typeof blogData === 'string') {
        blogData = JSON.parse(blogData);
    }
    
    const titleSlug = (blogData.title || 'blog')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    const uniqueNumber = Date.now();
    const filename = `${titleSlug}-${uniqueNumber}.json`;
    
    const blob = new Blob([JSON.stringify(blogData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    
    showToast('Blog JSON downloaded! 📥');
}

async function saveBlogToSupabase(blogData) {
    if (typeof blogData === 'string') {
        blogData = JSON.parse(blogData);
    }
    
    await supabase.insert('blogs', {
        title: blogData.title,
        slug: blogData.slug,
        meta_description: blogData.excerpt,
        content_json: blogData,
        image_prompt: blogData.imagePath,
        created_at: blogData.publishedAt,
        status: 'ready'
    });
    
    showToast('Saved to Supabase 💾');
    showToast('Nice work Vivek! Another step toward your AI blogging empire 🚀');
    
    // Reset workflow
    setTimeout(() => {
        AppState.workflowData = {
            step: 0,
            keyword: '',
            topic: '',
            imagePrompts: [],
            blogContent: '',
            imageUrl: '',
            currentBlogId: null
        };
        navigateTo('dashboard');
    }, 2000);
}

async function renderRecords(container) {
    const blogs = await supabase.select('blogs', 'order=created_at.desc');
    
    let tableRows = '';
    if (Array.isArray(blogs) && blogs.length > 0) {
        tableRows = blogs.map(blog => `
            <tr>
                <td>${blog.created_at || 'N/A'}</td>
                <td>${blog.title || 'Untitled'}</td>
                <td>
                    <span class="status-badge ${blog.status === 'uploaded' ? 'uploaded' : 'in-progress'}">
                        ${blog.status || 'in progress'}
                    </span>
                </td>
                <td>
                    <button class="btn btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.9rem;" 
                            onclick="viewBlogJSON(${blog.id})">
                        View JSON
                    </button>
                    <button class="btn btn-success" style="padding: 0.5rem 1rem; font-size: 0.9rem;" 
                            onclick="downloadBlogJSON(${JSON.stringify(blog.content_json || {}).replace(/"/g, '&quot;')})">
                        Download
                    </button>
                </td>
            </tr>
        `).join('');
    } else {
        tableRows = `
            <tr>
                <td colspan="4" style="text-align: center; color: var(--text-secondary); padding: 2rem;">
                    No blogs yet. Start creating your first blog! 🚀
                </td>
            </tr>
        `;
    }
    
    container.innerHTML = `
        <div class="card">
            <h2 style="margin-bottom: 2rem;">All Blog Records</h2>
            <table class="records-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Title</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${tableRows}
                </tbody>
            </table>
        </div>
    `;
}

async function viewBlogJSON(blogId) {
    const blogs = await supabase.select('blogs', `id=eq.${blogId}`);
    if (blogs && blogs.length > 0) {
        const blog = blogs[0];
        alert(JSON.stringify(blog.content_json || blog, null, 2));
    }
}

function renderSettings(container) {
    container.innerHTML = `
        <div class="card">
            <h2 style="margin-bottom: 2rem;">Settings</h2>
            
            <div class="settings-section">
                <h3>AI Tool URLs</h3>
                <div class="form-group">
                    <label class="form-label">ChatGPT URL</label>
                    <input type="text" class="form-input" id="chatgpt-url" 
                           value="${AppState.settings.chatgptUrl}">
                </div>
                <div class="form-group">
                    <label class="form-label">Perplexity URL</label>
                    <input type="text" class="form-input" id="perplexity-url" 
                           value="${AppState.settings.perplexityUrl}">
                </div>
                <div class="form-group">
                    <label class="form-label">Gemini URL</label>
                    <input type="text" class="form-input" id="gemini-url" 
                           value="${AppState.settings.geminiUrl}">
                </div>
            </div>
            
            <div class="settings-section">
                <h3>Database Connection</h3>
                <div class="form-group">
                    <label class="form-label">Supabase URL</label>
                    <input type="text" class="form-input" value="${SUPABASE_URL}" disabled>
                </div>
                <div class="form-group">
                    <label class="form-label">Supabase API Key</label>
                    <input type="password" class="form-input" value="••••••••••••••••" disabled>
                </div>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">
                    Database credentials are managed in environment variables
                </p>
            </div>
            
            <button class="btn btn-primary" onclick="saveSettings()">
                💾 Save Settings
            </button>
        </div>
    `;
}

function saveSettings() {
    AppState.settings.chatgptUrl = document.getElementById('chatgpt-url').value;
    AppState.settings.perplexityUrl = document.getElementById('perplexity-url').value;
    AppState.settings.geminiUrl = document.getElementById('gemini-url').value;
    
    localStorage.setItem('aiblaze-settings', JSON.stringify(AppState.settings));
    showToast('Settings saved! ⚙️');
}

// Workflow Navigation
function nextStep() {
    AppState.workflowData.step++;
    renderWorkflow(document.getElementById('content'));
}

function prevStep() {
    if (AppState.workflowData.step > 0) {
        AppState.workflowData.step--;
        renderWorkflow(document.getElementById('content'));
    }
}

function copyAndOpen(url, text) {
    copyToClipboard(text);
    openUrl(url);
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    // Load settings from localStorage
    const savedSettings = localStorage.getItem('aiblaze-settings');
    if (savedSettings) {
        AppState.settings = { ...AppState.settings, ...JSON.parse(savedSettings) };
    }
    
    // Setup navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(link.dataset.page);
        });
    });
    
    // Initial render
    renderPage('dashboard');
    
    console.log('AIBlaze v2.0 loaded successfully! 🚀');
});
