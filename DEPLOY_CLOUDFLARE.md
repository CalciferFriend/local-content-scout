# Deploy to Cloudflare Pages - Quick Guide

## Option 1: GitHub + Cloudflare Dashboard (Recommended)

### Step 1: Push to GitHub
```bash
cd /home/ubuntu/.openclaw/workspace/local-content-scout
git init
git add .
git commit -m "Initial commit: Local Content Scout MVP"
gh repo create local-content-scout --public --source=. --push
```

### Step 2: Deploy via Cloudflare Dashboard
1. Go to https://dash.cloudflare.com/
2. Click **Pages** in the left sidebar
3. Click **Create a project**
4. Click **Connect to Git**
5. Select your GitHub repo: `local-content-scout`
6. Configure build settings:
   - **Framework preset**: Next.js
   - **Build command**: `npm run build`
   - **Build output directory**: `.next`
   - **Root directory**: `/`
7. Add environment variable:
   - `VIRLO_API_KEY` = your_api_key (optional)
8. Click **Save and Deploy**

**Result**: You'll get a URL like:
```
https://local-content-scout.pages.dev
```

---

## Option 2: Direct Upload via Wrangler CLI

### Prerequisites
```bash
# Install Wrangler
npm install -g wrangler

# Login to Cloudflare
wrangler login
```

### Build the project
```bash
npm run build
```

### Deploy
```bash
wrangler pages deploy .next --project-name=local-content-scout
```

**Result**: You'll get a URL like:
```
https://local-content-scout-xxx.pages.dev
```

---

## Option 3: Cloudflare Workers (Advanced)

For better Next.js support with API routes:

### Install adapter
```bash
npm install --save-dev @cloudflare/next-on-pages
```

### Update package.json scripts
```json
{
  "scripts": {
    "pages:build": "npx @cloudflare/next-on-pages",
    "pages:deploy": "npm run pages:build && wrangler pages deploy",
    "pages:watch": "npx @cloudflare/next-on-pages --watch",
    "pages:dev": "npx wrangler pages dev .vercel/output/static --compatibility-flag=nodejs_compat"
  }
}
```

### Deploy
```bash
npm run pages:deploy
```

---

## Recommended: GitHub + Dashboard Method

**Why?**
- Easiest setup
- Automatic deployments on git push
- Preview deployments for branches
- Built-in CI/CD
- Free SSL certificate
- Global CDN

**Time**: 5 minutes

---

## Environment Variables

Add these in Cloudflare Pages dashboard:

```
VIRLO_API_KEY=your_virlo_api_key_here
NODE_ENV=production
```

---

## Custom Domain

1. In Cloudflare Pages project settings
2. Click **Custom domains**
3. Click **Set up a custom domain**
4. Enter your domain (e.g., `scout.yourdomain.com`)
5. Cloudflare will auto-configure DNS

---

## Troubleshooting

### Build fails
- Check build logs in Cloudflare dashboard
- Ensure `package.json` has correct scripts
- Verify Node.js version compatibility

### API routes not working
- Use `@cloudflare/next-on-pages` adapter
- Enable `nodejs_compat` compatibility flag
- Check Cloudflare Workers limits

### Styling issues
- Verify Tailwind CSS build in production
- Check `postcss.config.js` is correct
- Clear browser cache

---

## Performance Tips

1. **Enable Caching**
   - Cloudflare auto-caches static assets
   - Configure `Cache-Control` headers

2. **Image Optimization**
   - Use Cloudflare Images (if needed later)
   - Enable Polish for automatic optimization

3. **Analytics**
   - Enable Web Analytics in dashboard
   - Track visitor metrics for free

---

## Monitoring

- **Logs**: Available in Cloudflare dashboard
- **Analytics**: Real-time traffic stats
- **Alerts**: Set up email notifications for errors

---

## Cost

**Cloudflare Pages Free Tier:**
- Unlimited requests
- Unlimited bandwidth
- 500 builds per month
- 20,000+ files per deployment

**Perfect for this MVP!**

---

## Next Steps After Deploy

1. Test the live URL
2. Share with users
3. Monitor analytics
4. Iterate based on feedback
5. Add custom domain when ready

---

## Quick Deploy Script

Save this as `deploy-cloudflare.sh`:

```bash
#!/bin/bash
echo "🚀 Deploying Local Content Scout to Cloudflare Pages..."

# Build the project
echo "📦 Building Next.js app..."
npm run build

# Deploy with Wrangler
echo "☁️  Deploying to Cloudflare..."
wrangler pages deploy .next --project-name=local-content-scout --branch=main

echo "✅ Done! Your app is live."
```

Make executable:
```bash
chmod +x deploy-cloudflare.sh
./deploy-cloudflare.sh
```

---

## Support

- Cloudflare Pages Docs: https://developers.cloudflare.com/pages/
- Next.js on Pages: https://developers.cloudflare.com/pages/framework-guides/nextjs/
- Wrangler Docs: https://developers.cloudflare.com/workers/wrangler/
