# react-horizontal-date-picker

A modern, customizable horizontal date picker for React. Built with TypeScript, CSS modules, and [date-fns](https://date-fns.org/).

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

## Features

- Horizontal scrollable date row with smooth navigation
- Touch swipe support for mobile
- Circular arrow buttons and selected-date highlight
- Controlled and uncontrolled selection modes
- Custom colors and layout via props
- Fully typed TypeScript API
- Tree-shakeable ESM bundle

## Installation

```bash
npm install react-horizontal-date-picker
```

```bash
yarn add react-horizontal-date-picker
```

```bash
pnpm add react-horizontal-date-picker
```

### Peer dependencies

This package requires React 18 or 19:

```bash
npm install react react-dom
```

## Quick start

Import the component and its styles:

```tsx
import { useState } from 'react'
import { HorizontalDatePicker } from 'react-horizontal-date-picker'
import 'react-horizontal-date-picker/style.css'

function App() {
  const [selected, setSelected] = useState<Date>(new Date())

  return (
    <HorizontalDatePicker
      selectDate={selected}
      onDateChange={setSelected}
    />
  )
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `numberOfDays` | `number` | `60` | Number of consecutive dates to render, starting from today |
| `dateFormat` | `string` | `"EEE dd"` | [date-fns format string](https://date-fns.org/docs/format) used for each date card's `aria-label` |
| `selectDate` | `Date \| string` | — | Controlled selected date. Accepts ISO date strings (e.g. `"2026-06-22"`) |
| `onDateChange` | `(date: Date) => void` | — | Called when the user selects a date |
| `showArrow` | `boolean` | `true` | Show left/right scroll arrow buttons |
| `isSwipeable` | `boolean` | `true` | Enable horizontal touch swipe scrolling |
| `colors` | `HorizontalDatePickerColors` | — | Theme color overrides (see below) |
| `design` | `HorizontalDatePickerDesign` | — | Layout overrides (see below) |
| `minDate` | `Date` | — | Disable dates before this value |
| `maxDate` | `Date` | — | Disable dates after this value |
| `className` | `string` | — | Additional CSS class on the root element |

### `colors`

| Key | Description |
|-----|-------------|
| `primary` | Primary accent — selected border, month label, arrow buttons |
| `background` | Component and selected card background |
| `text` | Unselected date text and arrow icon fallback |
| `selectedText` | Selected date text color |
| `border` | Border color for cards and scrollbar |
| `arrowBackground` | Arrow button background (defaults to `primary`) |

### `design`

| Key | Type | Description |
|-----|------|-------------|
| `borderRadius` | `number` | Date card border radius in pixels |
| `dateCardWidth` | `number` | Date card width in pixels |
| `dateCardHeight` | `number` | Date card height in pixels |
| `gap` | `number` | Gap between date cards in pixels |

## Usage examples

### Uncontrolled (default)

Today is selected automatically. Selection is managed internally:

```tsx
<HorizontalDatePicker
  onDateChange={(date) => {
    console.log('Selected:', date)
  }}
/>
```

### Controlled

Pass `selectDate` and update it in `onDateChange`:

```tsx
import { useState } from 'react'
import { HorizontalDatePicker } from 'react-horizontal-date-picker'
import 'react-horizontal-date-picker/style.css'

function BookingPicker() {
  const [date, setDate] = useState<Date>(new Date())

  return (
    <HorizontalDatePicker
      selectDate={date}
      onDateChange={setDate}
      numberOfDays={30}
    />
  )
}
```

### ISO string date

```tsx
<HorizontalDatePicker
  selectDate="2026-06-22"
  onDateChange={(date) => console.log(date)}
/>
```

### Disable swipe and arrows

```tsx
<HorizontalDatePicker
  showArrow={false}
  isSwipeable={false}
/>
```

### Date range limits

```tsx
<HorizontalDatePicker
  minDate={new Date()}
  maxDate={new Date(2026, 11, 31)}
/>
```

## Custom theme example

Override colors and layout to match your brand:

```tsx
<HorizontalDatePicker
  selectDate={selected}
  onDateChange={setSelected}
  colors={{
    primary: '#5565F2',
    background: '#ffffff',
    text: '#64748b',
    selectedText: '#5565F2',
    border: '#e2e8f0',
    arrowBackground: '#5565F2',
  }}
  design={{
    borderRadius: 20,
    dateCardWidth: 80,
    dateCardHeight: 88,
    gap: 12,
  }}
/>
```

## Exported types

```tsx
import type {
  HorizontalDatePickerProps,
  HorizontalDatePickerColors,
  HorizontalDatePickerDesign,
} from 'react-horizontal-date-picker'
```

## Development

```bash
# Install dependencies
npm install

# Type check
npm run typecheck

# Lint
npm run lint

# Run tests
npm run test

# Build library
npm run build

# Verify build artifacts
npm run verify:build

# Validate package exports
npm run verify:exports

# Full pre-publish check
npm run prepublishOnly
```

## Browser support

Modern browsers with ES2020 support. Touch swipe requires a browser with native touch events.

## License

MIT
