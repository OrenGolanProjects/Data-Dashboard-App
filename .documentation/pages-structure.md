# Pages Structure & Routing

## Overview

The application follows Next.js file-based routing with a clear separation between public and protected pages. The structure supports authentication, dashboard functionality, and user management.

## Page Structure

```
src/pages/
├── _app.tsx                    # App wrapper with providers
├── _document.tsx               # HTML document structure
├── index.tsx                   # Home page (public)
├── api/                        # API routes
│   ├── auth/
│   │   └── [...nextauth].ts    # NextAuth configuration
│   └── hello.ts                # Example API endpoint
├── auth/                       # Authentication pages
│   ├── error/
│   │   ├── Error.tsx           # Auth error handling
│   │   └── index.ts
│   ├── newuser/
│   │   ├── Newuser.tsx         # New user setup
│   │   └── index.ts
│   ├── signin/
│   │   ├── Signin.tsx          # Login page
│   │   └── index.ts
│   ├── signout/
│   │   ├── Signout.tsx         # Logout confirmation
│   │   └── index.ts
│   └── verifyrequest/
│       ├── VerifyRequest.tsx   # Email verification
│       └── index.ts
└── dashboard/                  # Protected dashboard pages
    ├── Dashboard.tsx           # Main dashboard
    ├── Dashboard.module.scss   # Dashboard styles
    ├── index.ts                # Dashboard exports
    ├── data/
    │   ├── Data.tsx            # Data visualization
    │   └── index.ts
    ├── profile/
    │   ├── Profile.tsx         # User profile
    │   └── index.ts
    └── settings/
        ├── Settings.tsx        # App settings
        └── index.ts
```

## Core Pages

### 1. Home Page (`/`)

**File**: `src/pages/index.tsx`

```typescript
import Dashboard from './dashboard';
import SideMenu from '../components/SideMenu';
import { useSession } from 'next-auth/react';
import Login from '@/components/Login';
import scss from './Home.module.scss';

const Home: React.FC = () => {
  const { data: session } = useSession();
  return (
    <main className={scss.main}>
      {session && <Dashboard />}
      {session && <Login />}
    </main>
  );
};
```

**Features**:

- Conditional rendering based on authentication state
- Shows dashboard for authenticated users
- Displays login component for unauthenticated users
- Responsive design with SCSS modules

### 2. App Wrapper (`_app.tsx`)

**File**: `src/pages/_app.tsx`

**Key Features**:

- Material-UI theme provider with light/dark mode
- NextAuth session provider
- Global layout with header and main content
- Theme context for color mode switching
- CSS baseline for consistent styling

**Providers**:

- `SessionProvider` - NextAuth session management
- `ThemeProvider` - Material-UI theming
- `ColorModeContext` - Theme toggle functionality

### 3. Document Structure (`_document.tsx`)

**File**: `src/pages/_document.tsx`

**Features**:

- Clean HTML document structure
- Optimized for theme system
- Material-UI integration
- SEO-friendly meta tags

## Authentication Pages

### 1. Sign In (`/auth/signin`)

**File**: `src/pages/auth/signin/Signin.tsx`

```typescript
const Signin = () => {
  const { data: session } = useSession();
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <h2>{session ? 'Thank you for loggin in' : 'Please login to continue'}</h2>
      <Login />
    </Box>
  );
};
```

**Features**:

- Conditional messaging based on session state
- Centered layout with Material-UI Box
- Integrated Login component
- Responsive design

### 2. Sign Out (`/auth/signout`)

**File**: `src/pages/auth/signout/Signout.tsx`

**Purpose**: Confirmation page for user logout

### 3. Error Handling (`/auth/error`)

**File**: `src/pages/auth/error/Error.tsx`

**Purpose**: Displays authentication errors and troubleshooting information

### 4. New User (`/auth/newuser`)

**File**: `src/pages/auth/newuser/Newuser.tsx`

**Purpose**: First-time user onboarding and setup

### 5. Verify Request (`/auth/verifyrequest`)

**File**: `src/pages/auth/verifyrequest/VerifyRequest.tsx`

**Purpose**: Email verification and account confirmation

## Dashboard Pages (Protected)

### 1. Main Dashboard (`/dashboard`)

**File**: `src/pages/dashboard/Dashboard.tsx`

The main dashboard now includes comprehensive data visualization components:

**Features**:

- Material-UI Grid layout system
- Responsive card-based design
- SCSS module styling
- DataRibbon component with key metrics
- TransactionsPerDay component with line charts
- TransactionBottomRow with doughnut charts
- Interactive data visualization

### 2. Data Page (`/dashboard/data`)

**File**: `src/pages/dashboard/data/Data.tsx`

**Purpose**: Data visualization and analytics dashboard

**Features**:

- Comprehensive data visualization
- Chart.js integration
- Interactive charts and graphs
- Data tables and analytics

### 3. Profile Page (`/dashboard/profile`)

**File**: `src/pages/dashboard/profile/Profile.tsx`

**Purpose**: User profile management and account settings

**Features**:

- User profile information display with avatar
- Form-based profile editing with Material-UI components
- Session integration with NextAuth
- Password change functionality
- Email preferences management
- Responsive design with Grid layout

**Implementation Details**:

```typescript
const Profile = () => {
  const { data: session } = useSession();
  const names = session?.user?.name?.split(' ') || [];
  const firstName = names[0] || '';
  const lastName = names.length > 1 ? names[names.length - 1] : '';
  const email = session?.user?.email || '';

  const [formData, setFormData] = useState({
    firstName: firstName,
    lastName: lastName,
    email: email,
    password: '',
    confirmPassword: '',
    receiveEmails: false,
  });
```

**Form Fields**:

- First Name (TextField)
- Last Name (TextField)
- Email (TextField)
- Password (TextField)
- Confirm Password (TextField)
- Receive sales analytics emails (Checkbox)

**UI Components**:

- Material-UI Paper component for form container
- Avatar component displaying user image from session
- Grid system for responsive layout
- Typography for welcome message
- Form validation and submission handling

### 4. Settings Page (`/dashboard/settings`)

**File**: `src/pages/dashboard/settings/Settings.tsx`

**Purpose**: Application settings and dashboard feature toggles

**Features**:

- Dashboard feature toggle switches
- Form-based settings management
- State management for individual settings
- Material-UI Switch components
- Responsive Grid layout

**Implementation Details**:

```typescript
const Settings = () => {
  const [showRevenue, setShowRevenue] = useState(false);
  const [showProfit, setShowProfit] = useState(false);
  const [showOreders, setShowOreders] = useState(false);
  const [showCustomers, setShowCustomers] = useState(false);
```

**Settings Options**:

- Revenue display toggle
- Profit display toggle
- Orders display toggle
- Customers display toggle

**UI Components**:

- Material-UI FormControl and FormGroup
- Switch components for each setting
- FormControlLabel for labeled switches
- Submit button for saving changes
- Grid system for layout organization

**Form Handling**:

- Individual change handlers for each switch
- Form submission with preventDefault
- Console logging for development (TODO: implement actual persistence)

## API Routes

### 1. NextAuth API (`/api/auth/[...nextauth]`)

**File**: `src/pages/api/auth/[...nextauth].ts`

**Features**:

- Google OAuth provider configuration
- Session management
- JWT token handling
- Callback URL configuration

### 2. Hello API (`/api/hello`)

**File**: `src/pages/api/hello.ts`

**Purpose**: Example API endpoint for testing

## Routing Behavior

### Public Routes

- `/` - Home page (conditional content based on auth)
- `/auth/*` - All authentication pages
- `/api/auth/*` - NextAuth API endpoints

### Protected Routes

- `/dashboard/*` - All dashboard pages require authentication
- Future admin routes will be automatically protected

### Route Protection

- Middleware automatically protects routes
- Unauthenticated users redirected to `/auth/signin`
- Successful authentication redirects to original destination
- Session validation on each request

## Styling System

### SCSS Modules

Each page can have its own SCSS module:

- `Home.module.scss` - Home page styles
- `Dashboard.module.scss` - Dashboard-specific styles

### Material-UI Integration

- Consistent theming across all pages
- Responsive design patterns
- Component-based styling
- Theme-aware color schemes

## Navigation Flow

### Authentication Flow

1. User visits protected route
2. Middleware checks authentication
3. Redirects to `/auth/signin` if not authenticated
4. User completes Google OAuth
5. Redirects back to original destination
6. Dashboard content becomes available

### Dashboard Navigation

1. User accesses `/dashboard`
2. Main dashboard displays with navigation cards
3. Side menu provides navigation to sub-pages
4. Each sub-page maintains consistent layout
5. Theme and session state preserved across navigation

## Future Enhancements

### Implemented Features

- ✅ Dynamic dashboard widgets with data visualization
- ✅ Advanced data visualization with Chart.js
- ✅ Interactive charts (line charts, doughnut charts)
- ✅ Data cards with tooltips and metrics
- ✅ Footer component with navigation
- ✅ Responsive design across all components

### Planned Features

- User profile customization
- Application settings management
- Role-based page access
- Multi-language support
- Progressive Web App features

### Page Expansions

- Data page: Enhanced charts, graphs, and analytics
- Profile page: User management and preferences
- Settings page: Application configuration
- Admin pages: User management and system settings
- Help/Support pages: Documentation and assistance
