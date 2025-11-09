# HealthGuard Frontend

A standalone Progressive Web App (PWA) for real-time health monitoring that consumes a remote API. Built with React, Vite, TypeScript, and Chart.js.

## Features

- **Dashboard**: Real-time KPI cards showing average, minimum, and maximum heart rate, plus daily steps
- **Heart Rate Chart**: Interactive line chart displaying heart rate trends over the last 120 data points
- **Auto-refresh**: Automatic data updates every 10 seconds with manual refresh option
- **History View**: Comprehensive table of recent health readings sorted by newest first
- **Demo Mode**: Try the app instantly with realistic mock data - no backend required
- **Dynamic API Configuration**: Setup screen on first launch with settings modal for changing API base URL
- **Automatic Fallback**: If API fails, shows sample data with clear alerts and retry option
- **PWA Support**: Full offline capabilities with service worker caching and installable app
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices with hamburger menu

## Tech Stack

- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe development
- **Chart.js + react-chartjs-2** - Data visualization
- **Tailwind CSS** - Utility-first styling
- **Wouter** - Lightweight routing
- **TanStack Query** - Server state management

## Getting Started

### Prerequisites

- Node.js 20+ installed
- (Optional) A running HealthGuard backend API - or use Demo Mode to try the app immediately

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd healthguard-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure API URL (choose one method):

   **Option A: Demo Mode (Quickest)**
   - Just run `npm run dev`
   - Click "Try Demo Mode" on the setup screen
   - No backend required - uses realistic mock data

   **Option B: Environment Variable**
   ```bash
   cp .env.example .env
   # Edit .env and set VITE_API_BASE_URL=https://your-backend-url
   ```

   **Option C: Runtime Configuration**
   - Leave .env empty
   - The app will show a setup screen on first launch
   - Enter your API base URL in the browser
   - Can be changed anytime via Settings button

### Development

Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5000`

### Build for Production

```bash
npm run build
```

The production files will be in the `dist` folder.

### Static Deployment

For static hosting (Vercel, Netlify, GitHub Pages), you only need the built files:

```bash
npm run build
# Production files will be in dist/public/
```

## API Configuration

The app reads the API base URL from two sources (in order of priority):

1. **Environment Variable**: `VITE_API_BASE_URL` in `.env`
2. **LocalStorage**: `API_BASE_URL` key (set via setup screen or settings modal)

You can change the API URL anytime by clicking the Settings icon in the header.

## API Endpoints

The frontend expects these endpoints from your backend:

- **GET** `{BASE_URL}/api/stats` → Returns KPI statistics
  ```json
  {
    "avgHeartRate": 72,
    "minHeartRate": 58,
    "maxHeartRate": 95,
    "stepsToday": 8450
  }
  ```

- **GET** `{BASE_URL}/api/data?limit=120` → Returns health data array
  ```json
  [
    {
      "time": "2025-01-01T10:30:00Z",
      "heartRate": 75,
      "steps": 1200,
      "sleepHours": 7.5,
      "user": "John Doe"
    }
  ]
  ```

- **POST** `{BASE_URL}/api/admin/toggle` (Optional) → Admin toggle endpoint
  - If this endpoint returns a CORS error, the UI gracefully hides the toggle

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. For production:
```bash
vercel --prod
```

### Deploy to GitHub Pages

1. Update `vite.config.ts` base path:
```ts
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```

2. Build and deploy:
```bash
npm run build
# Push dist folder to gh-pages branch
```

### Deploy to Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Deploy:
```bash
netlify deploy --prod
```

## PWA Features

- **Offline Support**: Service worker caches static assets
- **Install Prompt**: Shows "Install App" button when available
- **App Manifest**: Configured for standalone app experience
- **Mobile Optimized**: Works seamlessly on iOS and Android

## Project Structure

```
healthguard-frontend/
├── client/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── ui/          # Shadcn UI components
│   │   │   ├── KpiCard.tsx  # KPI metric card
│   │   │   ├── HrChart.tsx  # Heart rate chart
│   │   │   ├── HistoryTable.tsx    # Data table
│   │   │   ├── SetupScreen.tsx     # Initial setup
│   │   │   └── SettingsModal.tsx   # API config modal
│   │   ├── pages/            # Page components
│   │   │   ├── Dashboard.tsx # Main dashboard
│   │   │   └── History.tsx   # History view
│   │   ├── lib/              # Utilities and helpers
│   │   │   ├── api.ts       # API client with base URL logic
│   │   │   ├── mockApi.ts   # Demo mode mock data
│   │   │   ├── pwa.ts       # PWA install logic
│   │   │   └── queryClient.ts  # TanStack Query setup
│   │   ├── App.tsx           # Main app component
│   │   └── main.tsx          # Entry point
│   └── index.html
├── public/
│   ├── manifest.json         # PWA manifest
│   ├── sw.js                 # Service worker
│   └── favicon.png           # App icon
├── server/                   # Express dev server (dev only)
├── .env.example              # Environment variables template
├── vite.config.ts            # Vite configuration
└── package.json
```

## Environment Variables

- `VITE_API_BASE_URL` - Backend API base URL (optional, can be configured at runtime)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## License

MIT
