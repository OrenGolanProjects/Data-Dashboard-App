# Data Dashboard App

A modern data dashboard application built with Next.js, TypeScript, Material-UI, NextAuth for Google authentication, and Storybook for component development.

## Features

- 🔐 Google OAuth authentication with NextAuth
- 📊 Responsive dashboard with comprehensive data visualization
- 📈 Interactive charts and graphs (line charts, doughnut charts)
- 📋 Data tables and analytics components
- 🎨 Material-UI components with light/dark theme toggle
- 📱 Mobile-responsive design
- ⚡ Next.js 15 with TypeScript
- 🔒 Secure session management
- 📚 Storybook for component development and testing
- 🎨 SCSS styling with organized theme system
- 🌓 Dynamic theme switching (light/dark mode)
- 🦶 Footer component with navigation and authentication
- 📊 Data cards with tooltips and metrics display

## Quick Start

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create `.env.local` file:

   ```env
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here
   GOOGLE_ID=your-google-client-id
   GOOGLE_SECRET=your-google-client-secret
   ```

3. **Run development server:**

   ```bash
   npm run dev
   ```

4. **Run Storybook (optional):**

   ```bash
   npm run storybook
   ```

5. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## Documentation

- [Authentication & Component Setup](.documentation/authentication-setup.md) - Complete guide for NextAuth, Google OAuth, Header, and Login components
- [Development Steps](.documentation/development-steps.md) - Project setup and development workflow
- [Google OAuth Setup](.documentation/google-oauth-setup.md) - Detailed Google OAuth configuration guide
- [Dashboard Components](.documentation/dashboard-components.md) - Comprehensive guide for data visualization components, charts, and analytics

## Project Structure

```
src/
├── components/
│   ├── Dashboard/           # Dashboard-specific components
│   │   ├── DataCard/        # Data metric cards with tooltips
│   │   ├── DataRibbon/      # Top metrics ribbon display
│   │   ├── TransactionBottomRow/  # Bottom row with doughnut charts
│   │   └── TransactionsPerDay/    # Line chart with transaction data
│   ├── DataChart/           # Chart.js integration component
│   ├── Footer/              # Footer with navigation and auth
│   ├── Header/              # Main navigation header with theme toggle
│   ├── Login/               # Authentication component
│   ├── SideMenu/            # Navigation sidebar
│   ├── ThemeToggleButton/   # Light/dark theme toggle component
│   ├── helper/              # Utility functions
│   └── mockData.ts          # Sample data for charts and graphs
├── pages/
│   ├── api/auth/            # NextAuth API routes
│   ├── dashboard/           # Dashboard pages
│   └── index.tsx            # Home page
├── theme/
│   ├── darkTheme.ts         # Dark theme configuration
│   └── lightTheme.ts        # Light theme configuration
└── styles/                  # SCSS modules and global styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run storybook` - Start Storybook development server
- `npm run build-storybook` - Build Storybook for production

## Tech Stack

- **Framework:** Next.js 15
- **Language:** TypeScript
- **UI Library:** Material-UI (MUI) with custom theming
- **Authentication:** NextAuth.js
- **Data Visualization:** Chart.js with React integration
- **Styling:** SCSS Modules + Material-UI theming
- **Icons:** Material Icons
- **Component Development:** Storybook
- **Theme System:** Custom light/dark theme toggle
- **Charts:** Line charts, doughnut charts, responsive data visualization

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js Documentation](https://next-auth.js.org/)
- [Material-UI Documentation](https://mui.com/)
- [Storybook Documentation](https://storybook.js.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
