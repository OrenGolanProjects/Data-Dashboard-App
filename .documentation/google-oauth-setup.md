# Google OAuth Setup Guide

## Prerequisites

- Google account
- Access to Google Cloud Console
- Next.js project with NextAuth installed

## Step 1: Google Cloud Console Setup

### 1.1 Create or Select Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" → "New Project"
3. Enter project name: "Data Dashboard App"
4. Click "Create"

### 1.2 Enable Google+ API

1. In the project dashboard, go to "APIs & Services" → "Library"
2. Search for "Google+ API"
3. Click on "Google+ API" → "Enable"

### 1.3 Create OAuth 2.0 Credentials

1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "OAuth 2.0 Client IDs"
3. If prompted, configure OAuth consent screen first:
   - User Type: External
   - App name: "Data Dashboard App"
   - User support email: your email
   - Developer contact: your email
   - Add scopes: `userinfo.email`, `userinfo.profile`
   - Add test users: your email address

### 1.4 Configure OAuth Client

1. Application type: "Web application"
2. Name: "Data Dashboard Web Client"
3. Authorized JavaScript origins:
   - `http://localhost:3000` (development)
   - `https://yourdomain.com` (production)
4. Authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (development)
   - `https://yourdomain.com/api/auth/callback/google` (production)
5. Click "Create"

### 1.5 Get Credentials

1. Copy the Client ID
2. Copy the Client Secret
3. Save these for environment variables

## Step 2: Environment Configuration

### 2.1 Create Environment File

Create `.env.local` in project root:

```env
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-random-secret-key-here

# Google OAuth Credentials
GOOGLE_ID=your-google-client-id-here
GOOGLE_SECRET=your-google-client-secret-here
```

### 2.2 Generate NextAuth Secret

Generate a secure secret:

```bash
openssl rand -base64 32
```

Or use online generator: https://generate-secret.vercel.app/32

## Step 3: NextAuth Configuration

### 3.1 API Route Setup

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
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account && profile) {
        token.accessToken = account.access_token;
        token.id = profile.sub;
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.user.id = token.id;
      return session;
    },
  },
};

export default NextAuth(authOptions);
```

### 3.2 Session Provider Setup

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

## Step 4: Testing Authentication

### 4.1 Start Development Server

```bash
npm run dev
```

### 4.2 Test Sign In Flow

1. Navigate to `http://localhost:3000`
2. Click "Sign in" button
3. Should redirect to Google OAuth consent screen
4. After consent, redirect back to app
5. User should be signed in

### 4.3 Verify User Data

Check that user data is available:

```typescript
import { useSession } from 'next-auth/react';

const { data: session } = useSession();
console.log(session?.user); // Should contain name, email, image
```

## Step 5: Production Deployment

### 5.1 Update Environment Variables

For production, update `.env.local`:

```env
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-production-secret
GOOGLE_ID=your-production-client-id
GOOGLE_SECRET=your-production-client-secret
```

### 5.2 Update Google Console

1. Add production domain to authorized origins
2. Add production callback URL
3. Update OAuth consent screen for production

### 5.3 Deploy to Vercel

1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## Troubleshooting

### Common Issues

1. **"Invalid redirect URI"**
   - Check Google Console redirect URIs
   - Ensure exact match including protocol and port

2. **"Client ID not found"**
   - Verify environment variables are set
   - Check `.env.local` file exists
   - Restart development server

3. **"Access blocked"**
   - Check OAuth consent screen configuration
   - Ensure app is not in restricted mode
   - Add test users if in testing mode

4. **Session not persisting**
   - Verify NEXTAUTH_SECRET is set
   - Check NEXTAUTH_URL matches current domain
   - Clear browser cookies and try again

### Debug Mode

Enable NextAuth debug logging:

```typescript
export const authOptions: NextAuthOptions = {
  debug: process.env.NODE_ENV === 'development',
  // ... other options
};
```

### Check Environment Variables

```bash
# Verify variables are loaded
node -e "console.log(process.env.GOOGLE_ID)"
```

## Security Best Practices

1. **Environment Variables**
   - Never commit `.env.local` to version control
   - Use different secrets for development/production
   - Rotate secrets regularly

2. **OAuth Configuration**
   - Use HTTPS in production
   - Limit redirect URIs to known domains
   - Regularly review OAuth consent screen

3. **Session Management**
   - Use secure session storage
   - Implement proper DataSoftut
   - Set appropriate session timeouts

## Additional Resources

- [NextAuth.js Documentation](https://next-auth.js.org/)
- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Google Cloud Console](https://console.cloud.google.com/)
- [OAuth 2.0 Security Best Practices](https://tools.ietf.org/html/draft-ietf-oauth-security-topics)
