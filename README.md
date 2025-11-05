# ALX Listing App 04 - API Integration for All Pages

A fully integrated Airbnb clone with dynamic API integration for property listings, details, bookings, and reviews. Built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

### API Integration
- **Dynamic Property Listings**: Fetches properties from `/api/properties` endpoint
- **Property Details**: Loads individual property data from `/api/properties/:id`
- **Booking Submission**: Posts booking data to `/api/bookings` endpoint
- **Reviews Integration**: Fetches property reviews from `/api/properties/:id/reviews`
- **Loading States**: Animated loading indicators for all API calls
- **Error Handling**: Comprehensive error handling with retry functionality

### Booking Form
- **Contact Details**: First name, last name, email, and phone number inputs
- **Payment Information**: Card number, expiration date, and CVV fields
- **Billing Address**: Complete address form with street, city, state, zip, and country
- **API Submission**: Form data submitted to backend API with validation
- **Success/Error Messages**: Real-time feedback for form submissions
- **Responsive Design**: Mobile-first approach with Tailwind CSS

### Order Summary
- **Property Information**: Property name, image, rating, and review count
- **Stay Details**: Check-in/out dates and total nights
- **Price Breakdown**: Detailed cost breakdown with booking fees and taxes
- **Security Badges**: Payment security and instant booking indicators
- **Sticky Positioning**: Stays visible while scrolling on desktop

### Cancellation Policy & Ground Rules
- **Cancellation Tiers**: Free, partial, and no-refund policies with visual indicators
- **House Rules**: Clear guidelines for guests with checkmark icons
- **Terms Agreement**: User acknowledgment of booking terms

## 🛠️ Technical Stack

- **Next.js 14**: React framework with TypeScript support
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **TypeScript**: Type-safe development with interfaces and props
- **React Hooks**: useState for form state management
- **SVG Icons**: Custom icons for enhanced user experience

## 📁 Project Structure

```
alx-listing-app-03/
├── components/
│   └── booking/
│       ├── BookingForm.tsx          # Contact, payment, and billing form
│       ├── OrderSummary.tsx         # Booking details and price breakdown
│       └── CancellationPolicy.tsx   # Policy and ground rules
├── pages/
│   ├── booking/
│   │   └── index.tsx               # Main booking page
│   └── _app.tsx                    # App configuration
├── styles/
│   └── globals.css                 # Global styles and Tailwind imports
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── postcss.config.js               # PostCSS configuration
└── next.config.js                  # Next.js configuration
```

## 🎨 Design Features

### Responsive Layout
- **Desktop**: Two-column grid with form on left, summary on right
- **Mobile**: Single column with stacked components
- **Tablet**: Adaptive layout with optimized spacing

### Visual Enhancements
- **Gradient Backgrounds**: Modern gradient overlays and buttons
- **Shadow Effects**: Subtle shadows for depth and hierarchy
- **Hover Animations**: Interactive elements with smooth transitions
- **Color-Coded Sections**: Different colors for policy types and status indicators

### User Experience
- **Form Validation**: Real-time validation with error states
- **Loading States**: Visual feedback during form submission
- **Accessibility**: ARIA labels and keyboard navigation support
- **Mobile Optimization**: Touch-friendly inputs and buttons

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**:
```bash
git clone https://github.com/Hayzedid/alx-listing-app-03.git
cd alx-listing-app-03
```

2. **Install dependencies**:
```bash
npm install
```

3. **Run the development server**:
```bash
npm run dev
```

4. **Open in browser**:
Visit [http://localhost:3000/booking](http://localhost:3000/booking)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (single column, stacked layout)
- **Tablet**: 768px - 1024px (optimized spacing)
- **Desktop**: > 1024px (two-column grid with sticky sidebar)

## 🎯 Component Features

### BookingForm Component
- **State Management**: React useState for form data
- **TypeScript Interface**: FormData interface for type safety
- **Form Sections**: Contact, payment, and billing address sections
- **Input Validation**: Required field validation and formatting
- **Submit Handler**: Form submission with console logging

### OrderSummary Component
- **Props Interface**: BookingDetails interface for type safety
- **Price Calculations**: Dynamic subtotal and grand total calculations
- **Property Display**: Image, rating, and booking details
- **Security Indicators**: Payment security and instant booking badges
- **Responsive Images**: Optimized image display with hover effects

### CancellationPolicy Component
- **Policy Tiers**: Visual representation of cancellation policies
- **Ground Rules**: Comprehensive list of house rules
- **Icon Integration**: SVG icons for visual enhancement
- **Color Coding**: Different colors for policy types (green, yellow, red)

## 🎨 Styling Approach

### Tailwind CSS Classes
- **Layout**: Grid, flexbox, and responsive utilities
- **Spacing**: Consistent padding and margin scales
- **Colors**: Custom color palette with semantic meanings
- **Typography**: Font weights, sizes, and line heights
- **Animations**: Hover effects and transitions

### Custom CSS
- **Global Styles**: Font imports and base styles
- **Scrollbar Styling**: Custom scrollbar design
- **Animation Keyframes**: Fade-in and slide-up animations
- **Utility Classes**: Line clamp and focus ring utilities

## 🔧 Configuration Files

### Next.js Configuration
- **Image Domains**: Configured for external image sources
- **React Strict Mode**: Enabled for development best practices

### Tailwind Configuration
- **Custom Colors**: Extended color palette
- **Font Family**: Inter font integration
- **Animations**: Custom animation utilities
- **Content Paths**: Optimized for component scanning

### TypeScript Configuration
- **Path Mapping**: @ alias for clean imports
- **Strict Mode**: Enabled for type safety
- **Module Resolution**: Bundler resolution for Next.js

## 📊 Form Data Structure

```typescript
interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  cardNumber: string;
  expirationDate: string;
  cvv: string;
  streetAddress: string;
  aptSuite: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}
```

## 🏷️ Booking Details Structure

```typescript
interface BookingDetails {
  propertyName: string;
  price: number;
  bookingFee: number;
  totalNights: number;
  startDate: string;
  endDate: string;
  rating: number;
  reviewCount: number;
  propertyImage: string;
}
```

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Key Features Implemented

### ✅ Responsive Design
- Mobile-first approach with Tailwind CSS
- Adaptive layouts for all screen sizes
- Touch-friendly interface elements

### ✅ Form Functionality
- Complete contact and payment forms
- TypeScript interfaces for type safety
- Form state management with React hooks

### ✅ Visual Design
- Modern gradient backgrounds and shadows
- Interactive hover effects and animations
- Color-coded policy sections

### ✅ User Experience
- Sticky order summary on desktop
- Clear visual hierarchy and spacing
- Accessible form labels and inputs

## 🔮 Future Enhancements

- **Form Validation**: Advanced validation with error messages
- **Payment Integration**: Real payment processing integration
- **Data Persistence**: Form data saving and restoration
- **Accessibility**: Enhanced ARIA support and keyboard navigation
- **Internationalization**: Multi-language support
- **Dark Mode**: Theme switching capability

## 📄 License

This project is part of the ALX Software Engineering Program.

---

**Status**: ✅ Complete responsive booking detail page with user input and payment processing interface ready for evaluation!
