# 🔐 GitHub Authentication Required

To deploy your website, I need to authenticate with GitHub. Here's what you need to do:

## Step 1: Sign in to GitHub

You need to be signed in to GitHub. I noticed you may need to complete a Google sign-in first.

## Step 2: Create a Personal Access Token

1. **Go to**: [github.com/settings/tokens/new](https://github.com/settings/tokens/new)
2. **Fill in**:
   - **Note**: `Gender Reveal Deployment`
   - **Expiration**: `30 days`
   - **Select scopes**: Check the box for **`repo`** (full control of private repositories)
3. **Scroll down** and click **"Generate token"**
4. **IMPORTANT**: Copy the token immediately! You won't be able to see it again.

## Step 3: Provide the Token

Once you have the token, paste it in the chat and I'll use it to:
1. Create a GitHub repository called `gender-reveal`
2. Push your code to GitHub
3. Guide you through deploying to Render.com

---

## Alternative: Manual Deployment

If you prefer to do this manually without the GitHub CLI, follow these steps:

### 1. Create GitHub Repository Manually

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `gender-reveal`
3. Make it **Public**
4. Click "Create repository"

### 2. Push Your Code

```bash
cd /Users/mehtab/.gemini/antigravity/scratch/gender_reveal

# Add the remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/gender-reveal.git

# Push the code
git push -u origin main
```

When prompted for password, use your **Personal Access Token** (not your GitHub password).

### 3. Deploy to Render

1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect your `gender-reveal` repository
5. Configure:
   - **Start Command**: `node server.js`
   - **Plan**: Free
6. Click "Create Web Service"

---

**Let me know once you have the token, or if you'd prefer to do the manual deployment!**
