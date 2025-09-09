# Header Component Cleanup

## Overview

The Header component provides the main navigation bar with user authentication, theme toggle, and responsive design features.

## Features

- Responsive navigation bar
- User authentication integration
- Theme toggle functionality
- Mobile-responsive design
- User profile menu

## Implementation Details

### Component Structure

```typescript
export type HeaderProps = {
  ColorModeContext: React.Context<{ toggleColorMode: () => void }>;
};

const Header = (props: HeaderProps) => {
  const { ColorModeContext } = props;
  // ...
};
```

### Key Features

1. **Responsive Design**: Adapts to tablet (768px) and mobile breakpoints
2. **Authentication**: Integrates with NextAuth for user sessions
3. **Theme Toggle**: Supports light/dark mode switching
4. **User Menu**: Profile avatar with dropdown menu
5. **Branding**: DataSoft logo and typography

### State Management

- `anchorElNav`: Controls navigation menu state
- `anchorElUser`: Controls user profile menu state

### Responsive Behavior

- Desktop: Full logo and user name display
- Tablet: Conditional user name display
- Mobile: Compact logo and hidden user name

### User Menu Actions

- Sign In/Out functionality
- Profile settings access

### Dependencies

- @mui/material (AppBar, Toolbar, Menu, etc.)
- @mui/icons-material (Menu, Adb icons)
- next-auth/react (Authentication)
- ThemeToggleButton component

## Props

- `ColorModeContext`: React context for theme switching

## Styling

- Material-UI AppBar with custom positioning
- Responsive typography and spacing
- Theme-aware colors and styling

## Usage

Include in pages that require navigation:

```typescript
<Header ColorModeContext={ColorModeContext} />
```

## File Structure

```
src/components/Header/
├── Header.tsx  # Main component
└── index.ts   # Export
```

## Cleanup Notes

- Removed unused navigation menu functionality
- Streamlined responsive design logic
- Optimized Material-UI component usage
- Improved accessibility with proper ARIA labels
