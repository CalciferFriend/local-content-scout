# Local Content Scout

A Virlo-powered marketing intelligence dashboard that helps local businesses discover high-performing short-form content strategies.

## Features

- **Business Profile Input**: Specify your business type and location
- **AI-Powered Analysis**: Leverages Virlo API to analyze thousands of successful videos
- **Content Style Discovery**: Identifies proven content formats (Behind-the-Scenes, Before & After, Tips & Hacks, etc.)
- **Performance Metrics**: Shows average views, engagement rates, and example counts
- **Platform-Specific Insights**: Filter by TikTok, Instagram Reels, YouTube Shorts
- **Hook Examples**: Get real opening lines that capture attention

## How It Works

1. Enter your business type (Restaurant, Salon, Gym, etc.) and location
2. The app queries the Virlo API to discover successful content from similar businesses
3. AI analyzes patterns across thousands of videos to identify what works
4. Dashboard displays top-performing content styles with actionable insights
5. Use the examples to create your own high-performing content

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Virlo API** for content discovery

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Virlo API key (get one at https://virlo.ai)

### Installation

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Add your Virlo API key to .env.local
# VIRLO_API_KEY=your_api_key_here

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## API Integration

The app integrates with Virlo's `/v1/search` endpoint to discover content. Key features:

- Searches for videos matching the business niche
- Filters by platform (TikTok, Instagram, YouTube Shorts)
- Minimum view threshold (10K+ views)
- Analyzes up to 50 top-performing videos per query

### Fallback Mode

If the Virlo API is unavailable or returns an error, the app automatically falls back to demo data with realistic mock insights.

## Project Structure

```
local-content-scout/
├── app/
│   ├── api/
│   │   └── discover-content/
│   │       └── route.ts          # Virlo API integration
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   ├── BusinessInput.tsx         # Business profile form
│   └── ContentDashboard.tsx      # Insights dashboard
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Customization

### Adding Business Types

Edit `BUSINESS_TYPES` array in `components/BusinessInput.tsx`:

```typescript
const BUSINESS_TYPES = [
  "Your Custom Type",
  // ... existing types
];
```

### Adjusting Content Patterns

Modify the pattern detection logic in `app/api/discover-content/route.ts`:

```typescript
function analyzeContentPatterns(videos: VirloVideo[], businessType: string) {
  // Add your custom pattern detection logic
}
```

## Environment Variables

Create a `.env.local` file:

```env
# Virlo API Configuration
VIRLO_API_KEY=your_api_key_here

# Optional: Customize API endpoint
VIRLO_API_URL=https://api.virlo.ai/v1
```

## Deployment

Deploy easily to Vercel:

```bash
npm install -g vercel
vercel
```

Or deploy to any Node.js hosting platform.

## Future Enhancements

- [ ] Save favorite content styles
- [ ] Export insights as PDF report
- [ ] Compare multiple business types
- [ ] Trending content alerts
- [ ] Content calendar generator
- [ ] Script writing assistant
- [ ] Performance tracking for your own content

## License

MIT

## Support

For questions about the Virlo API, visit [virlo.ai](https://virlo.ai)
