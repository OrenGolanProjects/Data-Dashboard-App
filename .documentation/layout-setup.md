# Layout Component Setup

## Overview

The Layout component serves as the main wrapper for dashboard pages, providing consistent structure and conditional rendering of navigation elements.

## Features

- Session-based conditional rendering
- SEO optimization with Head component
- Responsive layout structure
- Integration with authentication system

## Implementation Details

### Component Structure

```typescript
interface LayoutProps {
  children: React.ReactNode;
}

const Layout = (props: LayoutProps) => {
  const { data: session } = useSession();
  // ...
};
```

### Key Features

1. **Session Management**: Uses NextAuth session to conditionally render SideMenu
2. **SEO Head**: Includes title, description, viewport, and favicon
3. **Flexible Content**: Accepts children props for page content
4. **Responsive Design**: Uses SCSS modules for styling

### Props

- `children`: React.ReactNode - Page content to be rendered

### Dependencies

- next/head (SEO optimization)
- next-auth/react (Session management)
- SideMenu component (Conditional navigation)

### Styling

- Uses Layout.module.scss for custom styling
- Main layout class for consistent structure

## Usage

Wrap dashboard pages with the Layout component:

```typescript
<Layout>
  <DashboardContent />
</Layout>
```

## Conditional Rendering

The SideMenu is only rendered when a user session exists:

```typescript
{session && <SideMenu />}
```

## SEO Configuration

- Title: "DataSoft - Data Dashboard"
- Description: "Data dashboard"
- Viewport: Responsive design
- Favicon: /favicon.ico

## File Structure

```
src/components/Layout/
├── Layout.tsx          # Main component
├── Layout.module.scss  # Styles
└── index.ts           # Export
```
