# Dashboard Components & Data Visualization

## Overview

The dashboard system provides comprehensive data visualization capabilities using Chart.js integration with Material-UI components. The system includes interactive charts, data cards, and responsive layouts for displaying business metrics and analytics.

## Component Architecture

### Core Components

```
src/components/
├── Dashboard/                    # Dashboard-specific components
│   ├── DataCard/                # Metric display cards
│   ├── DataRibbon/              # Top metrics ribbon
│   ├── TransactionBottomRow/    # Bottom row with doughnut charts
│   └── TransactionsPerDay/      # Line chart component
├── DataChart/                   # Chart.js integration
├── Footer/                      # Navigation footer
├── helper/                      # Utility functions
└── mockData.ts                  # Sample data
```

## DataChart Component

### Overview

The `DataChart` component provides Chart.js integration with theme-aware styling and responsive design.

**File**: `src/components/DataChart/DataChart.tsx`

### Features

- Chart.js integration with React
- Theme-aware styling (light/dark mode)
- Responsive canvas rendering
- Automatic chart cleanup
- TypeScript support

### Usage

```typescript
import DataChart from '@/components/DataChart';

<DataChart
  type="line"
  data={lineChartData}
  options={customOptions}
/>
```

### Chart Types Supported

- **Line Charts**: Time series data, trends
- **Doughnut Charts**: Distribution data, percentages
- **Bar Charts**: Comparative data
- **Pie Charts**: Category breakdowns

### Theme Integration

**File**: `src/components/DataChart/Theme.ts`

```typescript
export const darkOptions: ChartConfiguration['options'] = {
  scales: {
    y: {
      beginAtZero: true,
      grid: { color: '#4f4f4f' },
      ticks: { color: '#fff' },
    },
    x: {
      grid: { color: '#4f4f4f' },
      ticks: { color: '#fff' },
    },
  },
  plugins: {
    legend: {
      labels: { color: '#fff' },
    },
  },
};
```

## Dashboard Components

### 1. DataCard Component

**File**: `src/components/Dashboard/DataCard/DataCard.tsx`

Displays individual metrics with tooltips and descriptions.

#### Props

```typescript
export type DataCardProps = {
  title: string; // Card title
  value: string; // Main metric value
  description: string; // Tooltip description
};
```

#### Features

- Material-UI Paper component
- Info icon with tooltip
- Responsive typography
- SCSS module styling

#### Usage

```typescript
<DataCard
  title="Total Sales"
  value="462"
  description="The totals of all DataSoft products in the current financial year"
/>
```

### 2. DataRibbon Component

**File**: `src/components/Dashboard/DataRibbon/DataRibbon.tsx`

Displays a horizontal ribbon of key metrics at the top of the dashboard.

#### Features

- Grid layout with responsive design
- Multiple DataCard components
- Key business metrics display
- Consistent spacing and alignment

#### Metrics Displayed

- Total Sales: 462
- Total Value: $25,732.53
- Total Profit: $12,345.67
- Total Profit Margin: 12.5%

### 3. TransactionsPerDay Component

**File**: `src/components/Dashboard/TransactionsPerDay/TransactionsPerDay.tsx`

Combines a line chart with summary cards for transaction analytics.

#### Features

- Line chart showing transaction trends
- Three summary cards with metrics
- Theme-aware styling
- Responsive grid layout

#### Chart Data

```typescript
export const lineChartData = {
  labels: months({ count: 12 }),
  datasets: [
    {
      label: 'Transactions',
      data: [65, 59, 80, 81, 56, 55, 60, 49, 112, 72, 52, 43],
      fill: false,
      borderColor: 'rgb(75, 192,192)',
      tension: 0.1,
    },
  ],
};
```

#### Summary Cards

- **Total Products**: 1.275 (428.7% change)
- **Buy-to-details**: 4.40% (899.4% change)
- **Refunds**: 0 (0% change)

### 4. TransactionBottomRow Component

**File**: `src/components/Dashboard/TransactionBottomRow/TransactionBottomRow.tsx`

Displays four doughnut charts for different data distributions.

#### Features

- Four doughnut charts in grid layout
- Different data categories
- Responsive design
- Paper component styling

#### Chart Categories

1. **User Types Distribution**
   - Premium: 45%
   - Standard: 35%
   - Basic: 20%

2. **Device Usage Analytics**
   - Mobile: 60%
   - Desktop: 30%
   - Tablet: 10%

3. **Payment Methods Breakdown**
   - Credit Card: 55%
   - PayPal: 25%
   - Bank Transfer: 20%

4. **Regional Distribution**
   - North: 40%
   - South: 25%
   - East: 20%
   - West: 15%

## Footer Component

**File**: `src/components/Footer/Footer.tsx`

Provides navigation and authentication controls at the bottom of the application.

### Features

- Navigation links to all main pages
- Authentication state management
- Sign in/out functionality
- Material-UI Paper component
- SCSS module styling

### Navigation Links

- Home
- Data
- Profile
- Settings
- Terms & Conditions
- Accessibility Statement

### Authentication Integration

```typescript
<Button
  variant={'text'}
  color={session ? 'error' : 'success'}
  onClick={() => (session ? signOut() : signIn())}
>
  {session ? 'Sign Out' : 'Sign In'}
</Button>
```

## Utility Functions

### Utils.ts

**File**: `src/components/helper/Utils.ts`

Provides utility functions for data formatting and chart configuration.

#### Functions

```typescript
export const months = (config: any) => {
  const cfg = config || {};
  const count = cfg.count || 12;
  const section = cfg.section;
  const values = [];

  for (let i = 0; i < count; ++i) {
    const value = MONTHS[Math.ceil(i) % 12];
    values.push(value.substring(0, section));
  }

  return values;
};
```

## Mock Data System

**File**: `src/components/mockData.ts`

Provides sample data for development and testing of chart components.

### Data Sets

#### Line Chart Data

- 12 months of transaction data
- Sample values: [65, 59, 80, 81, 56, 55, 60, 49, 112, 72, 52, 43]

#### Doughnut Chart Data Sets

1. **User Types**: Premium, Standard, Basic
2. **Device Types**: Mobile, Desktop, Tablet
3. **Payment Methods**: Credit Card, PayPal, Bank Transfer
4. **Regions**: North, South, East, West

### Usage

```typescript
import {
  lineChartData,
  doughnutChartData1,
  doughnutChartData2,
  doughnutChartData3,
  doughnutChartData4,
} from '@/components/mockData';
```

## Styling System

### SCSS Modules

Each component has its own SCSS module for styling:

- `DataCard.module.scss`
- `DataRibbon.module.scss`
- `TransactionBottomRow.module.scss`
- `TransactionsPerDay.module.scss`
- `Footer.module.scss`

### Theme Integration

Components integrate with Material-UI theme system:

```typescript
const theme = useTheme();
// Use theme.palette.success.main for colors
```

## Responsive Design

### Grid System

Components use Material-UI Grid system for responsive layouts:

```typescript
<Grid className={scss.dataRibbon}>
  <Grid>
    <DataCard {...props} />
  </Grid>
</Grid>
```

### Breakpoints

- Mobile: < 600px
- Tablet: 600px - 960px
- Desktop: > 960px

## Performance Considerations

### Chart Optimization

- Automatic chart cleanup on component unmount
- Efficient re-rendering with useEffect dependencies
- Canvas-based rendering for better performance

### Data Loading

- Mock data for development
- Lazy loading for large datasets
- Efficient data structure for charts

## Integration with Dashboard

### Layout Structure

```
Dashboard
├── DataRibbon (top metrics)
├── TransactionsPerDay (line chart + cards)
└── TransactionBottomRow (doughnut charts)
```

### Theme Consistency

All components respect the global theme:

- Light mode: Light backgrounds, dark text
- Dark mode: Dark backgrounds, light text
- Chart colors adapt to theme

## Future Enhancements

### Planned Features

- Real-time data updates
- Interactive chart filtering
- Export functionality
- Custom chart configurations
- Advanced analytics
- Data drill-down capabilities

### Chart Types to Add

- Bar charts for comparisons
- Area charts for trends
- Scatter plots for correlations
- Heat maps for data density
- Gauge charts for KPIs

## Troubleshooting

### Common Issues

1. **Charts not rendering**: Check Chart.js registration
2. **Theme not applying**: Verify theme context
3. **Responsive issues**: Check Grid configuration
4. **Performance**: Monitor chart cleanup

### Debug Mode

Enable Chart.js debug mode:

```typescript
const chart = new Chart(canvas, {
  ...config,
  options: {
    ...options,
    responsive: true,
    maintainAspectRatio: false,
  },
});
```
