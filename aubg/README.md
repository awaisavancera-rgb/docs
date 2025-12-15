# AUBG Homepage Clone

A Next.js clone of the American University in Bulgaria (AUBG) homepage.

## About

This project replicates the homepage of https://www.aubg.edu/home-us/?region=AD using Next.js 15, TypeScript, and Tailwind CSS.

## Features

- ✅ Responsive design for desktop and mobile
- ✅ Modern React components with TypeScript
- ✅ Tailwind CSS for styling
- ✅ Clean, maintainable component structure
- ✅ Accessibility features
- ✅ Smooth animations and transitions

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Font:** Inter (Google Fonts)

## Project Structure

```
aubg/
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Homepage
│   └── globals.css      # Global styles
├── components/
│   ├── Header.tsx       # Header with navigation
│   ├── Hero.tsx         # Hero section with stats and CTAs
│   ├── ImageCTA.tsx     # Image with call-to-action
│   ├── Academics.tsx    # Academic programs grid
│   ├── AUBGToday.tsx    # News/blog section
│   └── Footer.tsx       # Footer with links and contact info
└── public/
    └── images/          # Static images
```

## Components

### Header
- Sticky navigation bar
- Logo and branding
- Language selector (EN, BG, Albanian, Russian)
- Search functionality
- Donate and Apply Now buttons
- Responsive hamburger menu

### Hero Section
- Prominent headline and subheadline
- Key statistics (40+ nationalities, Liberal Arts, #1 career success)
- Three CTA cards for quick navigation
- Animated scroll indicator

### Image CTA
- Split layout with image and content
- Call-to-action button
- Responsive design

### Academics Section
- Grid layout of academic programs
- Hover effects
- Links to program pages

### AUBG Today
- News/blog posts grid
- Category tags
- Read more links

### Footer
- Four-column layout
- Quick links and resources
- Contact information
- Social media icons
- Copyright and legal links

## Design System

### Colors
- Primary Blue: `#002856`
- Light Blue: `#005092`
- Primary Red: `#E55B2B`
- Dark Red: `#CA2A02`

### Typography
- Font Family: Inter (sans-serif)
- Headings: Bold, large sizes
- Body: Regular weight, readable sizes

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Development

The project uses:
- **ESLint** for code linting
- **TypeScript** for type safety
- **Tailwind CSS** for utility-first styling

## Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 768px
- Desktop: > 768px

All components adapt seamlessly across screen sizes.

## Accessibility

- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader friendly

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This is a demo project created for educational purposes.

## Credits

Original design: American University in Bulgaria (https://www.aubg.edu)
