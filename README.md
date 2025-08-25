# Sri Abirami Mahal — Premium Venue & Room Booking

A modern, responsive website for a luxury wedding venue booking business built with Next.js 14+, TypeScript, Tailwind CSS, and shadcn/ui.

## 🚀 Features

- **Modern Design**: Luxury aesthetic with glassmorphism effects and animated gradients
- **Responsive Layout**: Mobile-first design that works on all devices
- **Interactive Components**: Smooth animations with Framer Motion
- **Accessibility**: WCAG 2.1 AA compliant with proper ARIA labels
- **Performance**: Optimized with Next.js Image component and lazy loading
- **SEO Ready**: Built-in metadata and OpenGraph support

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI)
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Fonts**: Inter + Cormorant Garamond (Google Fonts)

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with theme setup
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles and custom CSS
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── nav/
│   │   └── navbar.tsx      # Navigation component
│   ├── hero/
│   │   └── hero.tsx        # Hero section
│   ├── sections/
│   │   ├── services-section.tsx
│   │   └── contact-section.tsx
│   └── common/
│       ├── whatsapp-button.tsx
│       └── footer.tsx
├── lib/
│   ├── cn.ts              # Utility for class names
│   └── utils.ts           # General utilities
├── types/
│   └── index.ts           # TypeScript type definitions
└── data/
    ├── gallery.json       # Sample gallery data
    └── contact.json       # Contact information
```

## 🎨 Design System

### Colors
- **Primary Gradient**: `#667eea` to `#764ba2` (Purple-blue)
- **Accent Colors**: 
  - Pink: `#ff6b6b`
  - Teal: `#4edcc4`
  - WhatsApp Green: `#25d366`

### Typography
- **Display**: Cormorant Garamond (serif)
- **Body**: Inter (sans-serif)
- **Responsive**: Clamp-based font sizes

### Components
- **Glass Cards**: Translucent cards with backdrop blur
- **Gradient Buttons**: Custom gradient button styles
- **Animated Elements**: Smooth hover and scroll animations

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wedding-mahal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Pages & Features

### Current Implementation
- ✅ **Home Page**: Hero section, services, contact
- ✅ **Responsive Navigation**: Mobile-friendly with sheet menu
- ✅ **Glassmorphism Design**: Modern translucent effects
- ✅ **WhatsApp Integration**: Direct booking via WhatsApp
- ✅ **Smooth Animations**: Framer Motion animations

### Planned Features
- 🔄 **Gallery Page**: Masonry grid with lightbox
- 🔄 **Facilities Page**: Detailed venue information
- 🔄 **Rooms & Suites**: Accommodation listings
- 🔄 **Packages Page**: Pricing tiers and comparisons
- 🔄 **Booking System**: Multi-step booking form
- 🔄 **Contact Page**: Location map and enquiry form

## 🎯 Key Components

### Hero Section
- Split layout with animated content
- Three CTA buttons (WhatsApp, Gallery, Call)
- Responsive image with glassmorphism frame

### Services Section
- Three service cards with icons and descriptions
- Hover animations and gradient backgrounds
- Responsive grid layout

### Contact Section
- Three contact method cards
- Direct links to WhatsApp, phone, and email
- Consistent design with services section

### Navigation
- Sticky header with glassmorphism effect
- Mobile-responsive with slide-out menu
- Brand gradient and smooth transitions

## 🔧 Customization

### Colors
Update the color palette in `tailwind.config.ts`:
```typescript
colors: {
  mahal: {
    'bg-start': '#667eea',
    'bg-end': '#764ba2',
    // ... other colors
  }
}
```

### Content
- Update contact information in `src/data/contact.json`
- Modify gallery data in `src/data/gallery.json`
- Edit component content directly in respective files

### Styling
- Custom CSS classes in `src/app/globals.css`
- Tailwind utilities for responsive design
- Component-specific styles in each component

## 📊 Performance

- **Lighthouse Score**: Target 90+ for all metrics
- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic with Next.js App Router
- **Font Loading**: Optimized Google Fonts loading

## 🔒 Accessibility

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **ARIA Labels**: Screen reader friendly navigation
- **Keyboard Navigation**: Full keyboard accessibility
- **Color Contrast**: WCAG 2.1 AA compliant
- **Focus Management**: Visible focus indicators

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Compatible with Next.js
- **AWS Amplify**: Full Next.js support
- **Self-hosted**: Standard Node.js deployment

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support or questions:
- **Email**: bookings@royalmahal.example
- **WhatsApp**: +91 98765 43210
- **Phone**: +91 98765 43210

---

Built with ❤️ for luxury wedding experiences
