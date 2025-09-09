# Middleware & Route Guarding

## Overview

The application uses NextAuth middleware for authentication-based route protection and automatic redirects. This ensures secure access to protected routes and provides a seamless user experience.

## Middleware Configuration

### File: `src/middleware.ts`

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

## Route Protection Strategy

### Protected Routes

The middleware automatically protects routes based on NextAuth configuration:

- **Dashboard Routes**: All `/dashboard/*` routes require authentication
- **API Routes**: Protected API endpoints require valid session
- **Admin Routes**: Future admin routes will be automatically protected

### Public Routes

These routes remain accessible without authentication:

- `/` - Home page (shows login prompt if not authenticated)
- `/auth/*` - Authentication pages
- `/api/auth/*` - NextAuth API endpoints

## Authentication Flow

### 1. Unauthenticated Access

When a user tries to access a protected route:

1. Middleware intercepts the request
2. Checks for valid session
3. Redirects to `/auth/signin` if no session
4. User completes authentication
5. Redirects back to original destination

### 2. Authentication Pages

The middleware configures custom pages for different auth states:

- **Sign In**: `/auth/signin` - Login form with Google OAuth
- **Sign Out**: `/auth/signout` - Confirmation page
- **Error**: `/auth/error` - Authentication error handling
- **Verify Request**: `/auth/verify-request` - Email verification
- **New User**: `/auth/new-user` - First-time user setup

### 3. Session Management

- Sessions are automatically validated on each request
- Invalid/expired sessions trigger re-authentication
- Successful authentication creates persistent session
- Session data available throughout the application

## Implementation Details

### Middleware Features

- **Automatic Protection**: No manual route configuration needed
- **Custom Pages**: Branded authentication pages
- **Error Handling**: Graceful error page redirects
- **Session Validation**: Real-time session checking
- **Redirect Management**: Seamless post-auth navigation

### Security Considerations

- **CSRF Protection**: Built into NextAuth middleware
- **Session Security**: Secure session storage and validation
- **Route Validation**: Server-side authentication checks
- **Error Boundaries**: Secure error handling without data leaks

## Custom Route Protection

### Manual Protection

For additional route protection beyond middleware:

```typescript
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

const ProtectedComponent = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) router.push('/auth/signin');
  }, [session, status, router]);

  if (status === 'loading') return <div>Loading...</div>;
  if (!session) return null;

  return <div>Protected content</div>;
};
```

### Role-Based Protection

For future role-based access control:

```typescript
export default withAuth({
  callbacks: {
    authorized: ({ token, req }) => {
      const { pathname } = req.nextUrl;

      if (pathname.startsWith('/admin')) {
        return token?.role === 'admin';
      }

      return !!token;
    },
  },
  pages: {
    signIn: '/auth/signin',
    signOut: '/auth/signout',
    error: '/auth/error',
    verifyRequest: '/auth/verify-request',
    newUser: '/auth/new-user',
  },
});
```

## Testing Route Protection

### Development Testing

1. Start development server: `npm run dev`
2. Navigate to protected route without authentication
3. Verify redirect to sign-in page
4. Complete authentication
5. Verify redirect back to original route

### Production Considerations

- Ensure `NEXTAUTH_URL` is set correctly
- Configure proper redirect URIs in OAuth providers
- Test authentication flow in production environment
- Monitor authentication errors and user experience

## Troubleshooting

### Common Issues

1. **Infinite Redirects**: Check middleware configuration and page routes
2. **Session Not Persisting**: Verify `NEXTAUTH_SECRET` is set
3. **OAuth Errors**: Check provider configuration and redirect URIs
4. **Route Not Protected**: Ensure middleware is properly configured

### Debug Mode

Enable NextAuth debug mode for troubleshooting:

```typescript
export const authOptions: NextAuthOptions = {
  debug: process.env.NODE_ENV === 'development',
  // ... other options
};
```

## Future Enhancements

- Role-based access control
- Multi-factor authentication
- Session timeout management
- Advanced route permissions
- Audit logging for protected routes
