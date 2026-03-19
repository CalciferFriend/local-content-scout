# 🚀 Get Your Cloudflare URL in 2 Minutes

## Method 1: Cloudflare Dashboard (Easiest)

### Step 1: Connect GitHub
1. Visit: **https://dash.cloudflare.com/pages**
2. Click **"Create a project"**
3. Click **"Connect to Git"**
4. Authorize GitHub access
5. Select: **`CalciferFriend/local-content-scout`**

### Step 2: Configure Build
Use these exact settings:

```
Framework preset:        Next.js
Build command:          npm run build
Build output directory: .next
Root directory:         /
Node version:           18 or higher
```

### Step 3: Deploy
1. Click **"Save and Deploy"**
2. Wait 2-3 minutes for build
3. Get your URL: `https://local-content-scout.pages.dev`

**Done!** 🎉

---

## Method 2: One-Command Deploy (If you have Wrangler)

```bash
cd /home/ubuntu/.openclaw/workspace/local-content-scout
./deploy-to-cloudflare.sh
```

That's it! You'll get a live URL instantly.

---

## Your Project is Already on GitHub

✅ **Repo**: https://github.com/CalciferFriend/local-content-scout

Just connect it to Cloudflare Pages and you're live!

---

## What You'll Get

- **Free hosting**: Unlimited bandwidth
- **Custom URL**: `local-content-scout.pages.dev`
- **Auto SSL**: HTTPS enabled
- **Global CDN**: Fast worldwide
- **Auto deploys**: Push to update

---

## Optional: Add Virlo API Key

After deployment:
1. Go to your Pages project
2. Click **Settings** → **Environment variables**
3. Add:
   ```
   VIRLO_API_KEY = your_actual_api_key
   ```
4. Click **Save**
5. Redeploy

---

## Need Help?

- GitHub Repo: https://github.com/CalciferFriend/local-content-scout
- See `DEPLOY_CLOUDFLARE.md` for detailed instructions
- Or just use the dashboard method above (2 minutes!)
