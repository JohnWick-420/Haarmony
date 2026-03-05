# Haarmony Interiors Landing Page - PRD

## Original Problem Statement
Create a landing page for interior designer business "Haarmony Interiors" with comprehensive sections showcasing their services, portfolio, and contact information.

## Business Information
- **Business Name**: Haarmony Interiors
- **Location**: Pune, India
- **Website**: https://haarmonyinteriors.com/
- **Contact**: 
  - Email: sudhirjugadar01@gmail.com
  - Phone: +91 9975861758
  - Address: 1578, Anurag Apt., Shurkrwar Peth, Pune - 411003
  - Instagram: @haarmony_interiors

## User Personas
1. **Homeowners** - Looking for residential interior design services
2. **Business Owners** - Seeking commercial space design solutions
3. **Property Developers** - Need full-service design and execution
4. **Design Enthusiasts** - Exploring consultation services

## Core Requirements (Static)
### Sections
- Hero Section with video/image toggle & compelling CTAs
- About Section with company overview and animated stats
- Services Section (4 services with scroll animations)
  - Residential Design
  - Commercial Design
  - Consultation Services
  - Full-Service Design & Execution
- Portfolio Gallery with category filters & stagger animations
- Testimonials Section
- Contact Section with form & WhatsApp integration
- Footer with contact info, social media & website link

### Design Requirements
- Modern, luxury aesthetic with new black/white logo
- Rose/Pink/Orange brand color gradient
- Responsive design
- Advanced scroll-based animations (Intersection Observer)
- Professional photography & video integration
- Clean typography
- Micro-interactions & hover effects

## What's Been Implemented

### Version 2.0 - Enhanced with Animations (Date: Dec 21, 2025)

✅ **New Logo & Branding:**
- Updated to black/white logo design
- Logo scales on hover with smooth transition
- Adaptive brightness for scrolled header state

✅ **Hero Section Enhancements:**
- Video/Image toggle functionality
- Ken Burns animation on background image
- Staggered fade-in animations for heading lines
- Gradient text effect on "Space Into Art"
- Animated scroll indicator
- Stats row with hover scale effects
- Play button for video toggle

✅ **Scroll-Based Animations:**
- Custom `useScrollAnimation` hook with Intersection Observer
- Fade-in and slide-up animations triggered on scroll
- Stagger animations for grid items (delays based on index)
- About section stats animate in sequence
- Services cards slide from left/right alternately
- Portfolio items scale up with stagger effect
- All animations respect `threshold` and `once` options

✅ **Enhanced Interactions:**
- Service cards rotate slightly on hover
- Portfolio images darken and scale on hover
- Stats cards scale up on hover
- Smooth color transitions throughout
- Transform effects on all interactive elements
- WhatsApp button with pulse animation & tooltip

✅ **Decorative Elements:**
- Background blur circles for depth
- Gradient overlays on sections
- Subtle noise texture on body
- Enhanced shadows on hover states

✅ **Footer Updates:**
- Added website link with Globe icon
- Animated social icons with shadow effects
- Pulse animation on heart icon
- Hover scale on social buttons

✅ **Video Integration:**
- Uploaded video available via toggle in hero
- Auto-play, loop, muted for background use
- Smooth transition between video and image

### Components Structure
```
/app/frontend/src/
├── components/
│   ├── Header.jsx (animated logo, smooth nav)
│   ├── Hero.jsx (video toggle, stagger animations)
│   ├── About.jsx (scroll animations, stats)
│   ├── Services.jsx (slide-in animations)
│   ├── Portfolio.jsx (stagger & scale animations)
│   ├── Testimonials.jsx
│   ├── Contact.jsx (form + WhatsApp)
│   ├── Footer.jsx (website link added)
│   └── WhatsAppButton.jsx (floating button)
├── hooks/
│   └── useScrollAnimation.js (custom hook)
├── utils/
│   └── mock.js (all data + video/logo URLs)
└── App.css (enhanced animations)
```

### Animation Types Implemented
1. **Fade-in-down** - Badge elements
2. **Fade-in-up** - Text blocks with stagger
3. **Slide-up** - Section content
4. **Ken Burns** - Hero background image zoom
5. **Scroll indicator** - Bouncing mouse indicator
6. **Bounce** - WhatsApp notification badge
7. **Ping** - WhatsApp button pulse ring
8. **Scale** - Hover effects on cards
9. **Rotate** - Subtle rotation on hover
10. **Stagger** - Sequential animations for grids

## Technology Stack
- **Frontend**: React 19, Tailwind CSS, Shadcn UI
- **Animations**: Intersection Observer API, CSS Keyframes
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Notifications**: Sonner
- **Backend**: FastAPI (not yet implemented)
- **Database**: MongoDB (not yet implemented)

## Prioritized Backlog

### P0 Features (Not Started)
- Backend API for contact form submissions
- Database integration for storing inquiries
- Admin panel for managing portfolio and testimonials

### P1 Features (Enhancement)
- Image optimization and lazy loading
- SEO meta tags and OpenGraph
- Google Analytics integration
- More real project images
- Blog section for design tips

### P2 Features (Nice to Have)
- 3D room visualization
- Before/After slider for projects
- Client testimonial video integration
- Multi-language support
- Dark mode toggle
- Parallax scrolling effects

## Next Tasks
1. ✅ Build frontend with mock data
2. ✅ Add enhanced animations
3. ✅ Integrate video & new logo
4. ✅ Add WhatsApp direct contact
5. ⏳ Get user feedback on new design
6. ⏳ Build backend API for contact form
7. ⏳ Integrate frontend with backend
8. ⏳ Add more portfolio projects with real images
9. ⏳ SEO optimization
10. ⏳ Performance optimization

## Design Notes
- All animations are performant using CSS transforms
- Intersection Observer ensures animations trigger only when visible
- Stagger delays create natural flow (100-150ms between items)
- Hover effects use scale/rotate/translate for GPU acceleration
- Color transitions maintain brand consistency
