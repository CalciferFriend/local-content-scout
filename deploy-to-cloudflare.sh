#!/bin/bash
# One-Click Deploy to Cloudflare Pages

set -e

echo "🚀 Local Content Scout - Cloudflare Pages Deployment"
echo "=================================================="
echo ""

# Check if wrangler is available
if ! command -v wrangler &> /dev/null; then
    echo "📦 Installing Wrangler CLI..."
    npm install -g wrangler
fi

# Login check
if ! wrangler whoami &> /dev/null; then
    echo "🔐 Please login to Cloudflare..."
    wrangler login
fi

# Build the project
echo "🏗️  Building Next.js application..."
npm run build

# Deploy to Cloudflare Pages
echo "☁️  Deploying to Cloudflare Pages..."
wrangler pages deploy .next \
    --project-name=local-content-scout \
    --branch=main \
    --commit-dirty=true

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📝 Next steps:"
echo "   1. Add environment variables in Cloudflare dashboard"
echo "   2. Set VIRLO_API_KEY if using real API"
echo "   3. Configure custom domain (optional)"
echo ""
echo "📊 View your project:"
echo "   https://dash.cloudflare.com/pages"
echo ""
