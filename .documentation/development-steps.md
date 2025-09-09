# Data Dashboard App - Development Steps

## Project Setup

### 1. Initialize Next.js Project

```bash
npx create-next-app@latest data-dashboard-app --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

### 2. Install Dependencies

```bash
# Core dependencies
npm install @mui/material @emotion/react @emotion/styled next-auth
npm install chart.js react-chartjs-2
npm install --save-dev @types/node @types/react @types/react-dom

# Storybook dependencies
npm install --save-dev @storybook/nextjs-vite @storybook/addon-docs @storybook/addon-onboarding @storybook/addon-a11y @storybook/addon-vitest

# SCSS support
npm install --save-dev sass
```

### 3. Configure NextAuth

- Created `src/pages/api/auth/[...nextauth].ts`
- Added SessionProvider to `src/pages/_app.tsx`
- Implemented middleware for route protection (`src/middleware.ts`)

### 4. Set Up Theme System

- Created `src/theme/darkTheme.ts` - Dark theme configuration
- Created `src/theme/lightTheme.ts` - Light theme configuration
- Implemented theme context in `_app.tsx`
- Added theme toggle functionality

## Component Structure

### 5. Create Core Components

- `src/components/Header/Header.tsx` - Main header with theme toggle
- `src/components/SideMenu/SideMenu.tsx` - Navigation sidebar
- `src/components/Login/Login.tsx` - Authentication component
- `src/components/ThemeToggleButton/ThemeToggleButton.tsx` - Theme switcher
- `src/components/Footer/Footer.tsx` - Footer with navigation and authentication
- `src/components/DataChart/DataChart.tsx` - Chart.js integration component

### 6. Create Dashboard Components

- `src/components/Dashboard/DataCard/DataCard.tsx` - Data metric cards with tooltips
- `src/components/Dashboard/DataRibbon/DataRibbon.tsx` - Top metrics ribbon display
- `src/components/Dashboard/TransactionBottomRow/TransactionBottomRow.tsx` - Bottom row with doughnut charts
- `src/components/Dashboard/TransactionsPerDay/TransactionsPerDay.tsx` - Line chart with transaction data
- `src/components/helper/Utils.ts` - Utility functions for data formatting
- `src/components/mockData.ts` - Sample data for charts and graphs

### 7. Create Dashboard Pages

- `src/pages/dashboard/Dashboard.tsx` - Main dashboard
- `src/pages/dashboard/data/Data.tsx` - Data view
- `src/pages/dashboard/profile/Profile.tsx` - User profile
- `src/pages/dashboard/settings/Settings.tsx` - Settings page

### 8. Create Authentication Pages

- `src/pages/auth/signin/Signin.tsx` - Login page
- `src/pages/auth/signout/Signout.tsx` - Logout confirmation
- `src/pages/auth/error/Error.tsx` - Auth error handling
- `src/pages/auth/newuser/Newuser.tsx` - New user setup
- `src/pages/auth/verifyrequest/VerifyRequest.tsx` - Email verification

### 7. Set Up Styling System

- Converted CSS to SCSS modules
- Created `src/pages/Home.module.scss`
- Created `src/pages/dashboard/Dashboard.module.scss`
- Implemented responsive design patterns

### 8. Configure Storybook

- Created `.storybook/main.ts` - Storybook configuration
- Created `.storybook/preview.ts` - Global story settings
- Created `.storybook/vitest.setup.ts` - Testing setup
- Added component stories for development

### 9. Update Document Structure

- Simplified `src/pages/_document.tsx` for clean HTML structure
- Removed inline styles in favor of SCSS modules
- Optimized for theme system integration

## File Structure

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.tsx
│   │   └── index.ts
│   ├── Login/
│   │   ├── Login.tsx
│   │   └── index.ts
│   ├── SideMenu/
│   │   ├── SideMenu.tsx
│   │   ├── SideMenu.stories.tsx
│   │   └── index.ts
│   └── ThemeToggleButton/
│       ├── ThemeToggleButton.tsx
│       └── index.ts
├── pages/
│   ├── api/
│   │   └── auth/
│   │       └── [...nextauth].ts
│   ├── dashboard/
│   │   ├── Dashboard.tsx
│   │   ├── Dashboard.module.scss
│   │   ├── data/
│   │   │   ├── Data.tsx
│   │   │   └── index.ts
│   │   ├── profile/
│   │   │   ├── Profile.tsx
│   │   │   └── index.ts
│   │   ├── settings/
│   │   │   ├── Settings.tsx
│   │   │   └── index.ts
│   │   └── index.ts
│   ├── _app.tsx
│   ├── _document.tsx
│   ├── index.tsx
│   └── Home.module.scss
├── theme/
│   ├── darkTheme.ts
│   └── lightTheme.ts
└── styles/
    └── (removed - using SCSS modules)
```

## Development Commands

```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
npm run storybook        # Start Storybook development server
npm run build-storybook  # Build Storybook for production
```

## Key Features Implemented

- Next.js 15 with TypeScript
- NextAuth authentication with Google OAuth
- Middleware-based route protection
- Material-UI components with custom theming
- Light/dark theme toggle system
- Responsive layout with header and sidebar
- Dashboard with data, profile, and settings pages
- Authentication pages (signin, signout, error, etc.)
- Session management and route guarding
- SCSS styling system
- Storybook for component development
- Mobile-responsive design

## Theme System Features

- **Dynamic Theme Switching:** Toggle between light and dark themes
- **Persistent State:** Theme preference maintained across sessions
- **Material-UI Integration:** Seamless integration with MUI components
- **Custom Color Schemes:** Red for dark theme, yellow for light theme
- **Responsive Design:** Theme works across all device sizes

## Storybook Integration

- **Component Stories:** Each component has corresponding story files
- **Theme Support:** Stories support both light and dark themes
- **Accessibility Testing:** Built-in a11y addon for testing
- **Documentation:** Auto-generated component documentation
- **Responsive Testing:** Multiple viewport sizes for testing

## SCSS Styling System

- **Module-based:** Each component has its own SCSS module
- **Responsive Design:** Mobile-first approach with breakpoints
- **Theme Integration:** SCSS variables work with Material-UI themes
- **Clean Structure:** Organized and maintainable styling
