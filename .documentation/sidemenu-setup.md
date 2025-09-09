# SideMenu Component Setup

## Overview

The SideMenu component provides a collapsible navigation drawer for the dashboard application.

## Features

- Collapsible drawer with smooth animations
- Navigation to dashboard sections (Data, Profile, Settings)
- Sign out functionality
- Responsive design with mobile support
- Material-UI integration

## Implementation Details

### Component Structure

```typescript
const SideMenu = () => {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  const mobileCheck = useMediaQuery('(min-width: 600px)');
  // ...
};
```

### Key Features

1. **Drawer Width**: 240px when expanded
2. **Animation**: Smooth transitions using Material-UI theme transitions
3. **Responsive**: Adapts to mobile screens (600px breakpoint)
4. **Navigation Items**:
   - Data (EqualizerIcon)
   - Profile (PersonIcon)
   - Settings (SettingsIcon)
   - Sign Out (ExitToAppIcon)

### State Management

- `open`: Controls drawer expansion state
- `mobileCheck`: Determines mobile vs desktop layout

### Styling

- Uses SCSS modules for custom styling
- Material-UI sx prop for dynamic styling
- Theme-aware colors and transitions

### Dependencies

- @mui/material (Drawer, List, ListItem, etc.)
- @mui/icons-material (Navigation icons)
- next/link (Routing)
- next-auth/react (Authentication)

## Usage

The SideMenu is conditionally rendered in the Layout component when a user session exists:

```typescript
{session && <SideMenu />}
```

## File Structure

```
src/components/SideMenu/
├── SideMenu.tsx          # Main component
├── SideMenu.module.scss  # Styles
├── SideMenu.stories.tsx  # Storybook stories
└── index.ts             # Export
```
