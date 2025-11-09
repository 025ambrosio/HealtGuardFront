# HealthGuard - Health Monitoring Application

## Overview

HealthGuard is a full-stack Progressive Web App (PWA) for real-time health monitoring. The application features a React-based frontend that consumes health data APIs, displaying heart rate trends, daily steps, and sleep metrics through interactive visualizations. The backend provides a REST API built with Express and uses in-memory storage with support for PostgreSQL database integration via Drizzle ORM.

The application is designed as a health dashboard with auto-refreshing data, offline capabilities, and installable PWA features for mobile and desktop use.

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

**Data Visualization:**
- Chart.js with react-chartjs-2 for rendering heart rate line charts
- Custom KPI card components for displaying health metrics

**PWA Implementation:**
- Service worker for offline caching and asset management
- Web App Manifest for installable application support
- beforeinstallprompt event handling for custom install prompts
- Cache-first strategy for static assets, network-first for API calls

**API Configuration:**
- Dynamic API base URL configuration via localStorage
- Environment variable support (VITE_API_BASE_URL)
- Mock data fallback system for development/testing without backend
- Setup screen on first launch to configure API endpoint

### Backend Architecture

**Server Framework:**
- Express.js for HTTP server and routing
- TypeScript for type safety across the stack
- HTTP server creation for potential WebSocket upgrades

**Development Workflow:**
- Vite middleware mode integration for development hot-reload
- Custom logging middleware for API request tracking
- Raw body preservation for webhook-style integrations

**Storage Layer:**
- In-memory storage implementation (MemStorage class) for development
- Interface-based storage design (IStorage) allowing multiple implementations
- Ready for Drizzle ORM + PostgreSQL integration (schema defined in shared/schema.ts)

**Build Process:**
- Frontend: Vite bundling to dist/public
- Backend: esbuild bundling to dist/index.js with ESM output
- Separate development and production modes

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

**API Endpoints (Expected):**
- GET /api/stats - Aggregate health statistics
- GET /api/data?limit={number} - Health readings with optional limit

**Environment Variables:**
- DATABASE_URL - PostgreSQL connection string (required for database features)
- VITE_API_BASE_URL - Default API endpoint (optional, can be configured in UI)
- NODE_ENV - Environment mode (development/production)