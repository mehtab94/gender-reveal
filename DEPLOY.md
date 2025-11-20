# 🚀 Deploy Your Gender Reveal Website for FREE

Your website is ready to deploy! Here's the **easiest way** to get it online for free using **Render.com**.

## ✅ What's Already Done

- ✅ Git repository initialized
- ✅ Code committed
- ✅ GitHub CLI installed
- ✅ Server tested and working locally

## 🌐 Option 1: Render.com (Recommended - Easiest!)

### Step 1: Push to GitHub

```bash
# Login to GitHub (one-time setup)
gh auth login

# Create a new GitHub repository and push
gh repo create gender-reveal --public --source=. --remote=origin --push
```

### Step 2: Deploy to Render

1. Go to [render.com](https://render.com) and sign up (free account)
2. Click **"New +"** → **"Web Service"**
3. Click **"Connect account"** to link your GitHub
4. Select the **`gender-reveal`** repository
5. Configure:
   - **Name:** `gender-reveal` (or your choice)
   - **Environment:** `Node`
   - **Build Command:** (leave empty)
   - **Start Command:** `node server.js`
   - **Plan:** Select **"Free"**
6. Click **"Create Web Service"**

**That's it!** Render will deploy your site and give you a URL like:
`https://gender-reveal-xxxx.onrender.com`

> [!NOTE]
> Free tier spins down after 15 minutes of inactivity. First load may take 30-60 seconds.

---

## 🌐 Option 2: Railway.app (Also Free & Easy!)

### Step 1: Push to GitHub (same as above)

```bash
gh auth login
gh repo create gender-reveal --public --source=. --remote=origin --push
```

### Step 2: Deploy to Railway

1. Go to [railway.app](https://railway.app) and sign up
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select **`gender-reveal`**
4. Railway auto-detects Node.js and deploys!

**Done!** You'll get a URL like: `https://gender-reveal-production.up.railway.app`

> [!TIP]
> Railway gives you $5 free credit per month (enough for a small site).

---

## 🌐 Option 3: Manual GitHub + Render (If CLI doesn't work)

### Step 1: Create GitHub Repo Manually

1. Go to [github.com/new](https://github.com/new)
2. Name it **`gender-reveal`**
3. Make it **Public**
4. Click **"Create repository"**

### Step 2: Push Your Code

```bash
git remote add origin https://github.com/YOUR_USERNAME/gender-reveal.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Render (same as Option 1, Step 2)

---

## 🎯 Quick Start (Copy & Paste)

If you want to deploy **right now**, just run these commands:

```bash
# Navigate to your project
cd /Users/mehtab/.gemini/antigravity/scratch/gender_reveal

# Login to GitHub (follow the prompts)
gh auth login

# Create repo and push
gh repo create gender-reveal --public --source=. --remote=origin --push
```

Then go to [render.com](https://render.com) and follow **Option 1, Step 2** above.

---

## 📊 After Deployment

Once deployed, you can:
- Share the URL with friends and family
- Votes will be saved to the server's file system
- View live results at any time

> [!WARNING]
> On free tiers, the database file (`votes.json`) may reset if the server restarts. For permanent storage, consider upgrading or using a database service.

---

## 🆘 Need Help?

If you run into issues:
1. Make sure you're logged into GitHub: `gh auth login`
2. Check that your repo was created: `gh repo view`
3. Verify your code is pushed: `git remote -v`

---

**Ready to deploy?** Just run the commands in the "Quick Start" section above! 🚀
