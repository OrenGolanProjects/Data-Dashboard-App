# Authentication & Component Setup Guide

## 1. NextAuth Configuration

### Environment Variables Setup

Create a `.env.local` file in the project root:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
GOOGLE_ID=your-google-client-id
GOOGLE_SECRET=your-google-client-secret
```

### NextAuth API Route

File: `src/pages/api/auth/[...nextauth].ts`

```typescript
import NextAuth, { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID as string,
      clientSecret: process.env.GOOGLE_SECRET as string,
      authorization: {
        params: {
          prompt: 'consent',
          access_type: 'offline',
          response_type: 'code',
        },
      },
    }),
  ],
};

export default NextAuth(authOptions);
```

### Session Provider Setup

File: `src/pages/_app.tsx`

```typescript
import '@/styles/globals.css';
import { SessionProvider } from 'next-auth/react';

export default function App({
  Component,
  pageProps: { session, ...pageProps },
}) {
  return (
    <SessionProvider session={session}>
      <Component {...pageProps} />
    </SessionProvider>
  );
}
```

## 2. Header Component Setup

### Dependencies

```bash
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material
npm install chart.js react-chartjs-2
```

### Header Component

File: `src/components/Header/Header.tsx`

Key features:

- Material-UI AppBar with responsive design
- User authentication state management
- Profile avatar with dropdown menu
- Sign in/out functionality
- Mobile-responsive navigation menu

### Component Structure

```typescript
import { useSession, signIn, signOut } from 'next-auth/react';
import { AppBar, Toolbar, Avatar, Menu, MenuItem } from '@mui/material';

const Header = () => {
  const { data: session } = useSession();
  // Component logic for authentication state
  // Responsive menu handling
  // User profile management
};
```

### Features Implemented

- **Authentication State**: Uses `useSession` hook to check login status
- **User Profile**: Displays user name and avatar from Google account
- **Responsive Design**: Mobile hamburger menu, desktop navigation
- **Sign In/Out**: Integrated with NextAuth for seamless authentication

## 3. Login Page Setup

### Login Component

File: `src/components/Login/Login.tsx`

```typescript
import { Button } from '@mui/material';
import { useSession, signIn, signOut } from 'next-auth/react';

const Login = () => {
  const { data: session } = useSession();

  if (session) {
    return (
      <Button variant='contained' color='error' onClick={() => signOut()}>
        Sign out
      </Button>
    );
  }

  return (
    <>
      <h2>Please login to continue</h2>
      <Button variant='contained' color='success' onClick={() => signIn()}>
        Sign in
      </Button>
    </>
  );
};
```

### Features

- **Conditional Rendering**: Shows different UI based on authentication state
- **Material-UI Integration**: Uses MUI Button components
- **NextAuth Integration**: Uses `signIn()` and `signOut()` functions

## 4. Google Authentication Setup

### Google Cloud Console Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client IDs"
5. Set application type to "Web application"
6. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (development)
   - `https://yourdomain.com/api/auth/callback/google` (production)

### Environment Configuration

Add to `.env.local`:

```env
GOOGLE_ID=your-google-client-id-here
GOOGLE_SECRET=your-google-client-secret-here
```

### NextAuth Google Provider

The Google provider is configured with:

- **Client ID & Secret**: From Google Cloud Console
- **Authorization Params**:
  - `prompt: 'consent'` - Forces consent screen
  - `access_type: 'offline'` - Enables refresh tokens
  - `response_type: 'code'` - Uses authorization code flow

### User Data Available

After successful authentication, user object contains:

```typescript
{
  name: string; // User's full name
  email: string; // User's email address
  image: string; // Profile picture URL
  id: string; // Google user ID
}
```

## 5. Integration Steps

### 1. Install Dependencies

```bash
npm install next-auth @mui/material @emotion/react @emotion/styled @mui/icons-material
npm install chart.js react-chartjs-2
```

### 2. Configure Environment

Create `.env.local` with Google OAuth credentials

### 3. Set Up NextAuth

- Create API route at `src/pages/api/auth/[...nextauth].ts`
- Wrap app with `SessionProvider` in `_app.tsx`

### 4. Create Components

- Header component with authentication state
- Login component with sign in/out functionality
- Footer component with navigation and authentication
- Dashboard components with data visualization
- DataChart component for Chart.js integration

### 5. Test Authentication

- Start development server: `npm run dev`
- Navigate to login page
- Test Google sign-in flow
- Verify user data display in header

## 6. Security Considerations

- Store sensitive credentials in environment variables
- Use HTTPS in production
- Implement proper session management
- Add CSRF protection (handled by NextAuth)
- Validate user permissions for protected routes

## 7. Middleware & Route Protection

### Middleware Configuration

File: `src/middleware.ts`

```typescript
import { withAuth } from 'next-auth/middleware';

export default withAuth({
  pages: {
    signIn: '/auth/signin',
    signOut: '/auth/signout',
    error: '/auth/error',
    verifyRequest: '/auth/verify-request',
    newUser: '/auth/new-user',
  },
});
```

### Route Protection Features

- **Automatic Protection**: Dashboard routes require authentication
- **Custom Auth Pages**: Branded authentication flow
- **Session Validation**: Real-time session checking
- **Redirect Management**: Seamless post-auth navigation

## 8. Troubleshooting

### Common Issues

1. **"Invalid redirect URI"**: Check Google Console configuration
2. **"Client ID not found"**: Verify environment variables
3. **Session not persisting**: Check NEXTAUTH_SECRET is set
4. **CORS errors**: Ensure NEXTAUTH_URL is correctly set
5. **Infinite redirects**: Check middleware configuration and page routes
6. **Route not protected**: Ensure middleware is properly configured

### Debug Mode

Enable NextAuth debug mode:

```typescript
export const authOptions: NextAuthOptions = {
  debug: process.env.NODE_ENV === 'development',
  // ... other options
};
```
