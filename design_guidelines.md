# HealthGuard Frontend Design Guidelines

## Design Approach: Material Design System

**Rationale:** Health monitoring applications require clarity, trust, and efficient data presentation. Material Design provides excellent patterns for data-heavy interfaces with strong visual hierarchy and proven usability for health/productivity tools.

---

## Typography

**Font Family:** 
- Primary: Inter or Roboto via Google Fonts CDN
- Use single font family throughout for consistency

**Type Scale:**
- Page titles: text-3xl font-bold
- Section headers: text-xl font-semibold
- Card titles/labels: text-sm font-medium uppercase tracking-wide
- Body text: text-base
- Data values (KPIs): text-4xl font-bold
- Table headers: text-xs font-medium uppercase
- Table data: text-sm

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, and 8
- Standard padding: p-4 or p-6
- Card spacing: gap-4 or gap-6
- Section margins: mb-6 or mb-8
- Container padding: px-4 sm:px-6 lg:px-8

**Container Structure:**
- Max-width: max-w-7xl mx-auto
- Responsive padding: px-4 lg:px-8
- Page padding: py-6 lg:py-8

---

## Component Library

### Dashboard Layout
**Header:**
- Full-width header with app name, settings icon button (top-right), and install PWA button
- Sticky positioning for easy access
- Height: h-16, with flex items-center justify-between

**KPI Cards Grid:**
- Grid layout: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4
- Each card: rounded-lg shadow-md with p-6
- Card structure: Label (top, muted), Value (large, bold), Trend indicator (optional, small)
- Min-height: min-h-32 for consistency

**Chart Section:**
- Full-width card below KPIs: rounded-lg shadow-md p-6
- Chart title with "Update Now" button aligned right
- Chart container: aspect ratio 16:9 on mobile, fixed height h-80 on desktop
- Last updated timestamp below chart (text-xs text-muted)

**Auto-refresh Indicator:**
- Small, unobtrusive badge showing countdown/status
- Position: Fixed bottom-right with backdrop-blur

### History Page Layout
**Table Design:**
- Full-width responsive table with alternating row backgrounds
- Sticky header row
- Column widths: Time (25%), Heart Rate (20%), Steps (20%), Sleep (20%), User (15%)
- Mobile: Stack into cards with labeled values
- Pagination controls: Bottom-center with previous/next buttons

### Setup Screen (First-time)
**Centered Modal Approach:**
- Center screen overlay with backdrop blur
- Card: max-w-md with rounded-xl shadow-xl p-8
- Title: text-2xl font-bold mb-4
- Input field: Large, rounded with clear labels
- Primary CTA button: Full-width, prominent
- Helper text explaining what API base URL is needed

### Settings Modal
**Overlay Modal:**
- Backdrop: Semi-transparent overlay with backdrop-blur-sm
- Modal card: max-w-lg centered with rounded-lg shadow-2xl p-6
- Close button: Top-right with X icon from Heroicons
- Form layout: Single column with labeled input and save/cancel buttons

### Navigation
**Simple Top Bar:**
- Logo/app name on left (text-xl font-bold)
- Navigation links: Dashboard, History (inline, mx-4)
- Settings gear icon on right
- Height: h-16 with border-b

### Buttons
**Hierarchy:**
- Primary: Filled background, rounded-md px-4 py-2 font-medium
- Secondary: Border outline, rounded-md px-4 py-2
- Icon-only: p-2 rounded-full for settings/close buttons

**Update Now Button:**
- Prominent placement next to chart title
- Primary style with icon (refresh from Heroicons)

**Install PWA Button:**
- Secondary style in header
- Show/hide based on installability
- Icon + "Install App" text

---

## Icons

**Library:** Heroicons (outline style) via CDN
- Settings: cog-6-tooth
- Refresh: arrow-path
- Close: x-mark
- Heart: heart
- Chart: chart-bar
- User: user-circle

---

## Data Visualization

**Chart.js Configuration:**
- Line chart with smooth curves
- Grid lines: Subtle, horizontal only
- Axis labels: Clear, readable font size
- Tooltip: Show precise values on hover
- Responsive: maintainAspectRatio: false for desktop, true for mobile
- Animation: Minimal (300ms) for updates

**KPI Card Data Presentation:**
- Primary value: Large, bold, centered
- Label: Above value, muted, uppercase
- Unit: Adjacent to value, smaller font
- Min/Max: Below primary value in smaller text with arrow indicators

---

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px - Single column, stacked cards, simplified table
- Tablet: 768px-1024px - 2-column KPI grid
- Desktop: > 1024px - Full 4-column grid

**Mobile Optimizations:**
- Larger touch targets (min-h-12 for buttons)
- Table converts to card list
- Chart maintains readability with reduced height
- Settings accessible via hamburger menu if needed

---

## Loading & Error States

**Loading Indicators:**
- Skeleton screens for KPI cards (animated pulse)
- Spinner for chart data refresh
- Position: Center of container

**Error States:**
- Inline error messages below failed components
- Retry button prominently displayed
- CORS error: Gracefully hide admin toggle with subtle notice

**Empty States:**
- Center-aligned message with icon
- Clear call-to-action (e.g., "Configure API" for missing data)

---

## PWA Elements

**Install Prompt:**
- Banner or button in header
- Dismissible but persistent
- Clear value proposition: "Install for offline access"

**Offline Indicator:**
- Toast notification when offline
- Disable real-time updates gracefully
- Show cached data with timestamp

---

## Accessibility

- Semantic HTML throughout (nav, main, section, article)
- ARIA labels for icon-only buttons
- Keyboard navigation support
- Focus indicators on interactive elements
- Color contrast ratios meet WCAG AA standards
- Table headers properly marked with scope

---

## Images

**No hero images required** - This is a data-focused utility application where imagery would distract from core functionality. All visual interest comes from clean data presentation, charts, and iconography.