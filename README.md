# Return Pickup Scheduler

A clean, minimal scheduling modal for return pickups built with React and Tailwind CSS.

## Features

- Pre-filled address display with edit capability
- Phone number input (required) with formatting
- Email input (optional)
- Date picker showing next 7 days
- Three time window options (Morning, Midday, Afternoon)
- Form validation
- Confirmation screen with pickup summary
- Fully responsive design

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
  components/
    PickupScheduler.jsx   # Main modal component with scheduling and confirmation views
  App.jsx                 # Demo page showcasing the component
  index.css               # Tailwind CSS imports and base styles
  main.jsx                # React entry point
```

## Component Usage

```jsx
import PickupScheduler from './components/PickupScheduler';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        Schedule Pickup
      </button>

      <PickupScheduler
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
```

## Props

| Prop | Type | Description |
|------|------|-------------|
| `isOpen` | boolean | Controls modal visibility |
| `onClose` | function | Callback when modal is closed |

## Customization

The component uses mock data that can be easily replaced with real customer data:

```jsx
const mockCustomer = {
  name: "Sarah Chen",
  address: {
    line1: "2847 Oakwood Drive",
    line2: "Apt 4B",
    city: "Austin",
    state: "TX",
    zip: "78704"
  },
  phone: "",
  email: "sarah.chen@email.com"
};

const mockReturn = {
  orderId: "#RT-4892",
  items: [
    { name: "Classic Fit Chino - Navy", size: "32x30", qty: 1 }
  ]
};
```

## Tech Stack

- React 19
- Vite
- Tailwind CSS 3
- Inter font (Google Fonts)

## Design Principles

- Clean, minimal aesthetic
- Mobile-first responsive design
- Accessible form inputs
- Clear visual hierarchy
- Premium D2C brand feel
