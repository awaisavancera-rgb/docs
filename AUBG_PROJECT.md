# AUBG Homepage Clone - Project Documentation

## Overview

This repository now contains a Next.js clone of the American University in Bulgaria (AUBG) homepage, located in the `/aubg` directory.

## Original Site

The clone is based on: https://www.aubg.edu/home-us/?region=AD

## Project Location

```
/aubg/
```

## What Was Cloned

The homepage includes the following major sections:

### 1. Header/Navigation
- Sticky header with AUBG branding
- Language selector (EN, BG, Albanian, Russian)
- Search functionality
- Donate and Apply Now call-to-action buttons
- Responsive hamburger menu for mobile

### 2. Hero Section
- Main headline highlighting AUBG's value proposition
- Key statistics:
  - 40+ nationalities on campus
  - Liberal Arts education
  - #1 in career success
- Three featured CTA cards:
  - Study in Europe
  - European Home Away from Home
  - FAFSA information

### 3. Image CTA Section
- "World-Class U.S. Education in Europe" messaging
- Visual with accompanying text
- Call-to-action button

### 4. Academics Section
- Grid showcase of academic programs:
  - Bachelor's Degrees
  - Summer Programs
  - Exchange Programs
  - Executive MBA
  - English Language Institute (ELI)

### 5. AUBG Today (News/Blog)
- Latest news and updates
- Student achievements
- Alumni success stories
- Category tags

### 6. Footer
- Four-column layout with:
  - About AUBG
  - Quick Links
  - Resources
  - Contact Information
- Social media links (Facebook, LinkedIn, Instagram, Twitter/X)
- Copyright and legal links

## Technology Stack

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Font:** Inter (Google Fonts)
- **Build Tool:** Turbopack (Next.js default)

## Design Features

### Responsive Design
- Mobile-first approach
- Breakpoints: 640px (sm), 768px (md), 1024px (lg)
- Hamburger menu for mobile navigation
- Grid layouts that adapt to screen size

### Color Palette
- Primary Blue: `#002856` (Dark blue for headings and primary elements)
- Light Blue: `#005092` (Interactive elements, hover states)
- Primary Red: `#E55B2B` (Call-to-action buttons, highlights)
- Dark Red: `#CA2A02` (Button hover states)

### Interactive Elements
- Smooth scrolling
- Hover effects on cards and links
- Animated transitions
- Dropdown menus
- Mobile menu overlay

### Accessibility
- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader friendly markup

## Running the Project

### Development Mode

```bash
cd aubg
npm run dev
```

Open http://localhost:3000

### Production Build

```bash
cd aubg
npm run build
npm start
```

## Component Architecture

### Main Components

1. **Header.tsx** - Navigation bar with menu, search, and language selector
2. **Hero.tsx** - Hero section with stats and CTA cards
3. **ImageCTA.tsx** - Split image/content section with call-to-action
4. **Academics.tsx** - Grid of academic program cards
5. **AUBGToday.tsx** - News/blog section with article cards
6. **Footer.tsx** - Site footer with links and contact info

### Page Structure

```
app/
├── layout.tsx    # Root layout with metadata and font
├── page.tsx      # Homepage composition
└── globals.css   # Global styles and custom CSS
```

## Key Features Implemented

✅ **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
✅ **Modern React Patterns** - Hooks, TypeScript, client components where needed
✅ **Clean Component Structure** - Reusable, maintainable components
✅ **Tailwind Styling** - Utility-first CSS for rapid development
✅ **Accessibility** - WCAG compliant markup and interactions
✅ **Performance** - Static generation, optimized builds
✅ **SEO Ready** - Proper metadata and semantic HTML

## Customization Notes

### Adding Images
Place images in `/aubg/public/images/` and reference them using:
```tsx
<Image src="/images/your-image.jpg" alt="Description" width={800} height={600} />
```

### Modifying Colors
Update the color scheme in:
- `/aubg/app/globals.css` (CSS variables)
- Tailwind classes in components (e.g., `bg-[#002856]`)

### Adding New Sections
1. Create a new component in `/aubg/components/`
2. Import and add to `/aubg/app/page.tsx`

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Future Enhancements

Potential additions for a more complete clone:

1. **Images** - Add actual images from AUBG website
2. **Dynamic Content** - Connect to a CMS or API
3. **Additional Pages** - Admissions, Academics, etc.
4. **Animations** - More sophisticated scroll animations
5. **Video Integration** - Hero video background
6. **Form Handling** - Contact forms, application forms
7. **Internationalization** - Full i18n support for multiple languages
8. **Analytics** - Google Analytics or similar
9. **Search Functionality** - Working search with results
10. **Blog/News System** - Dynamic blog posts

## Deployment

The project can be deployed to:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Digital Ocean App Platform**
- Any Node.js hosting

### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd aubg
vercel
```

## Development Notes

- The project uses Next.js 15 with the App Router
- TypeScript ensures type safety
- ESLint configured for code quality
- All components are in `/components` directory
- Styling follows mobile-first responsive design
- Interactive elements use React hooks for state management

## Credits

- Original Design: American University in Bulgaria (https://www.aubg.edu)
- Framework: Next.js (https://nextjs.org)
- Icons: Custom SVG icons matching the original design
- Fonts: Inter from Google Fonts

---

## Quick Start Summary

```bash
# Navigate to project
cd aubg

# Install dependencies (if not already done)
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit http://localhost:3000 to see the AUBG homepage clone!
