# HealthGuard - Health Monitoring PWA

## Overview

HealthGuard is a standalone Progressive Web App (PWA) for real-time health monitoring. Built as a pure frontend application, it consumes health data from a configurable remote API, displaying heart rate trends, daily steps, and sleep metrics through interactive visualizations.

**Current Status**: Production-ready PWA with complete features including:
- Dashboard with real-time KPI cards and heart rate chart
- Historical data table view
- Demo mode with realistic mock data for testing
- Full PWA support (offline caching, installable)
- Responsive mobile/tablet/desktop layouts
- Auto-refresh every 10 seconds
- Temporary fallback to mock data if API is unavailable

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing

**State Management:**
- TanStack Query (React Query) for server state management and caching
- Local state with React hooks for UI-specific state

**UI Design System:**
- Material Design principles for health monitoring interface clarity
- Shadcn/ui component library with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Inter font family via Google Fonts CDN
- Responsive layouts using Tailwind breakpoints (mobile-first approach)
- Mobile hamburger menu for navigation on small screens

**Data Visualization:**
- Chart.js with react-chartjs-2 for rendering heart rate line charts
- Custom KPI card components for displaying health metrics
- Real-time chart updates with smooth animations

**PWA Implementation:**
- Service worker (`public/sw.js`) for offline caching and asset management
- Web App Manifest (`public/manifest.json`) for installable application support
- beforeinstallprompt event handling for custom install prompts
- Cache-first strategy for static assets

**API Configuration & Fallback Strategy:**
- **Demo Mode**: Users can start with "Try Demo Mode" button for instant access with realistic mock data
- **Live API Mode**: Configure custom backend URL via setup screen or settings modal
- **Temporary Fallback**: If API connection fails, app shows sample data with clear alert and "Retry Connection" button
- **Auto-Recovery**: Every 10-second refresh automatically retries live API connection
- **No Permanent Lock**: Transient API failures don't permanently switch to mock mode
- Environment variable support (VITE_API_BASE_URL) for default API URL

**Mock Data System** (marked with `//todo: remove mock functionality`):
- Realistic health data generation in `client/src/lib/mockApi.ts`
- Heart rate: 50-120 bpm with natural variation
- Steps: 200-700 per 5-minute interval
- Sleep: 5-9 hours with 0.1-hour precision
- Multiple test users for data variety
- Easy to identify and remove when connecting to production backend

### Backend Architecture (Minimal - PWA is Frontend-Only)

**Note**: This project is a standalone PWA frontend. The backend exists only to serve the Vite development server and is not required for the PWA to function.

**Development Server:**
- Express.js serves Vite development middleware
- TypeScript for type safety
- Hot module reloading during development

**Production Deployment:**
- Build outputs static files to `dist/public`
- Can be deployed to any static hosting (Vercel, Netlify, GitHub Pages, etc.)
- No backend server needed in production

### Data Models

**Health Data Schema:**
```typescript
{
  time: ISO timestamp string
  heartRate: number (bpm)
  steps: number
  sleepHours: number
  user: string (username)
}
```

**Statistics Schema:**
```typescript
{
  avgHeartRate: number
  minHeartRate: number
  maxHeartRate: number
  stepsToday: number
}
```

**User Schema (Database):**
- PostgreSQL table with Drizzle ORM
- UUID primary key generation
- Username (unique) and password fields
- Prepared for authentication implementation

### External Dependencies

**Frontend Libraries:**
- @tanstack/react-query (v5.60.5) - Server state management
- chart.js (v4.5.1) - Data visualization
- react-chartjs-2 - React wrapper for Chart.js
- wouter - Lightweight routing library
- lucide-react - Icon library
- date-fns (v3.6.0) - Date formatting utilities

**UI Component Libraries:**
- @radix-ui/* components - Accessible UI primitives (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, hover-card, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, slider, switch, tabs, toast, tooltip)
- class-variance-authority (v0.7.1) - Component variant management
- clsx (v2.1.1) + tailwind-merge - Utility class management
- cmdk (v1.1.1) - Command menu component

**Backend Dependencies:**
- express - Web server framework
- @neondatabase/serverless (v0.10.4) - PostgreSQL driver for serverless environments
- drizzle-orm (v0.39.1) - TypeScript ORM
- drizzle-zod (v0.7.0) - Zod schema integration
- connect-pg-simple (v10.0.0) - PostgreSQL session store

**Build Tools:**
- vite - Frontend build tool
- esbuild - Backend bundling
- @vitejs/plugin-react - React integration
- tailwindcss + autoprefixer - CSS processing
- typescript - Type checking
- drizzle-kit - Database migrations

**Development Tools:**
- @replit/vite-plugin-runtime-error-modal - Error overlay
- @replit/vite-plugin-cartographer - Code mapping
- @replit/vite-plugin-dev-banner - Development banner
- tsx - TypeScript execution

**Database:**
- PostgreSQL (via Neon serverless driver)
- Drizzle ORM for schema management and queries
- Migration system via drizzle-kit

**External Services:**
- Google Fonts CDN (Inter font family)
- Service Worker API (browser native)
- Web App Manifest (browser native)
- LocalStorage API for configuration persistence

**API Endpoints (Expected from Remote Backend):**
- `GET {BASE_URL}/api/stats` - Returns aggregate health statistics
  ```json
  {
    "avgHeartRate": 72,
    "minHeartRate": 58,
    "maxHeartRate": 95,
    "stepsToday": 8450
  }
  ```
- `GET {BASE_URL}/api/data?limit={number}` - Returns array of health readings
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
- `POST {BASE_URL}/api/admin/toggle` - Optional admin endpoint (gracefully hidden if CORS blocked)

**Environment Variables:**
- `VITE_API_BASE_URL` - Default API endpoint (optional, can be configured in UI at runtime)
- `NODE_ENV` - Environment mode (development/production)

**Recent Changes (November 2025):**
- ✅ Implemented complete PWA functionality with service worker and manifest
- ✅ Added demo mode with realistic mock data for instant testing
- ✅ Implemented temporary API fallback with clear user alerts
- ✅ Added "Retry Connection" button for manual API recovery
- ✅ Created mobile-responsive navigation with hamburger menu
- ✅ Removed permanent mock mode lock - fallback is now per-request
- ✅ All mock functionality marked with `//todo: remove mock functionality` comments
- ✅ Comprehensive error handling and loading states
- ✅ E2E testing completed and passing

**How to Remove Mock Data:**
1. Search codebase for `//todo: remove mock functionality`
2. Delete `client/src/lib/mockApi.ts`
3. Remove mock imports from `client/src/lib/api.ts`, `client/src/pages/Dashboard.tsx`, `client/src/pages/History.tsx`
4. Remove demo mode button from `client/src/components/SetupScreen.tsx`
5. Simplify error handling to show standard error messages instead of fallback data