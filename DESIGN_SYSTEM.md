# African AI Innovation Hub - Design System & Landing Pages

A modern, professional African-inspired design system built with React, showcasing innovative AI solutions for healthcare, agriculture, and sustainable transport across the African continent.

## 🌍 Overview

This project features a comprehensive African-inspired design language with:

- **Distinctive Visual Identity** - Ndebele geometric patterns, Kente cloth motifs, Adinkra symbols, and contemporary African art
- **Premium Hero Background** - Animated SVG patterns, gradient mesh, floating particles, and interactive mouse tracking
- **Interactive Project Showcase** - Project cards with hover effects, multiple button states, and smooth animations
- **Performance Optimized** - Lighthouse score target >90, fully responsive, optimized SVGs
- **Accessibility Compliant** - WCAG standards, semantic HTML, keyboard navigation

## 📁 Project Structure

```
src/
├── home/
│   ├── App.jsx              # Main App component with routing
│   ├── App.css              # App-specific styles
│   ├── index.css            # Base CSS variables
│   └── main.jsx             # React entry point
├── components/
│   └── index.jsx            # Reusable React components
├── pages/
│   ├── HomePage.jsx         # Main landing page
│   └── ProjectDetailPage.jsx # Individual project pages
├── styles/
│   ├── globals.css          # Global styles and typography
│   ├── components.css       # Component-specific styles
│   └── african-patterns.svg # SVG pattern definitions
└── utils/
    └── animations.js        # Animation utilities and managers

aicmhn/
├── index.html               # AICMHN demo page

aaos/
├── index.html               # AAOS demo page

driver-training/
├── index.html               # AIDTN demo page
```

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary (African Green) | `#00A86B` | Buttons, links, accents |
| Secondary (Magenta) | `#E91E63` | Highlights, gradients |
| Accent (Teal) | `#2D8F7F` | Secondary accents |
| Gold | `#FFD700` | Premium accents |
| Dark Background | `#0A0A0A` | Main background |
| Secondary BG | `#1A1A1A` | Cards, sections |
| Tertiary BG | `#2A2A2A` | Hover states |

### SVG Patterns (Used Subtly)

1. **Ndebele Pattern** - Geometric diamond shapes (5% opacity)
   - Hero section overlay
   - Card backgrounds
   
2. **Kente Pattern** - Grid-based woven cloth design (5% opacity)
   - Section dividers
   - Footer backgrounds
   
3. **Adinkra Pattern** - Symbolic and circular motifs (4% opacity)
   - Project card overlays
   - Interactive elements
   
4. **Contemporary Geometric** - Modern polygon designs (4% opacity)
   - Timeline backgrounds
   - Accent elements
   
5. **Tribal Lines** - Reinterpreted tribal patterns (3% opacity)
   - Subtle backgrounds
   - Decorative elements

All patterns use low opacity (3-8%) and blend naturally without distracting from content.

### Typography

- **Font Family**: Inter (Fallback: -apple-system, BlinkMacSystemFont, 'Segoe UI')
- **Sizes**: 
  - xs: 0.75rem | sm: 0.875rem | base: 1rem | lg: 1.125rem
  - xl: 1.25rem | 2xl: 1.5rem | 3xl: 1.875rem | 4xl: 2.25rem
  - 5xl: 3rem | 6xl: 3.75rem
- **Weights**: 400 (regular) → 800 (black)
- **Line Heights**: 1.2 (tight) → 1.75 (relaxed)

## 🚀 Components

### Navigation (`<Navigation />`)
Sticky navigation with:
- Smooth hover effects on links
- Underline animation on hover
- Gradient logo text
- Responsive mobile layout

```jsx
<Navigation />
```

### Hero Section (`<Hero />`)
Premium animated background featuring:
- Multiple layered SVG patterns with drift animation
- Gradient mesh background with dynamic shifting
- Floating particles (15) with interactive mouse tracking
- Animated text with staggered reveals
- Call-to-action buttons

```jsx
<Hero />
```

### Project Cards (`<ProjectCard />`)
Interactive cards with:
- Hover elevation (8px) and glow effects
- Icon animation on hover (scale + rotate)
- Multiple button states (Primary, Secondary, Tertiary)
- Project tags with badges
- Background pattern animation

```jsx
<ProjectCard
  title="Project Title"
  description="Description"
  icon="🚀"
  tags={['Tag1', 'Tag2']}
  links={[
    { label: 'Live Demo', href: './demo/', type: 'primary' },
    { label: 'Details', href: '/projects/demo', type: 'secondary' }
  ]}
/>
```

### Statistics Counter (`<StatsCounter />`)
Animated counters that:
- Trigger when in viewport (Intersection Observer)
- Use easeOutQuad easing for smooth animation
- Support number formatting with commas
- Display 2-second animation duration

```jsx
<StatsCounter number="50" label="Communities" />
```

### Technology Badges (`<TechBadges />`)
Minimal badges showcasing tech stack with:
- Dot indicator before text
- Hover scale effect
- Color-coded appearance

```jsx
<TechBadges technologies={['React', 'AI', 'IoT']} />
```

### Timeline (`<Timeline />` & `<TimelineItem />`)
Vertical timeline with:
- Gradient centerline
- Animated markers with glow on hover
- Responsive design (single column on mobile)
- Alternating content layout (desktop)

```jsx
<Timeline items={[
  { title: 'Title', description: 'Description', date: 'Date' },
  // ...
]} />
```

### Africa Map (`<AfricaMap />`)
Interactive SVG map with:
- Gradient-filled continent
- 4 animated connection points with pulsing glow
- Digital connectivity visualization
- Network lines showing interconnectedness

```jsx
<AfricaMap />
```

### Footer (`<Footer />`)
Comprehensive footer with:
- Multiple column layout (Projects, Navigation, Connect)
- Quick navigation links
- Social media integration (GitHub, LinkedIn)
- Subtle pattern background
- Copyright information

```jsx
<Footer />
```

## ✨ Animations

### Scroll Reveal Animation
Elements fade in and slide up as they enter the viewport using Intersection Observer.

```css
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.reveal.active {
  opacity: 1;
  transform: translateY(0);
}
```

### Particle System
15 floating particles with:
- Random movement and rotation
- Mouse tracking attraction (150px radius)
- Smooth animation loops via requestAnimationFrame
- SVG circle elements with glow filter

### Counter Animation
Statistics counters with easeOutQuad easing function:
```
progress = 1 - (1 - progress)²
```

### Hover Effects
- **Button Ripple**: Growing semi-transparent circle on hover
- **Card Elevation**: translateY(-8px) on hover
- **Icon Animation**: scale(1.1) rotate(5deg)
- **Border Glow**: color transition and shadow effect
- **Link Underline**: animated width expansion

### Keyframe Animations

| Animation | Duration | Effect |
|-----------|----------|--------|
| fadeIn | 0.3s | Fade from 0 to 1 opacity |
| slideInUp | 0.6s | Slide up from 20px below |
| slideInDown | 0.6s | Slide down from 20px above |
| slideInLeft | 0.6s | Slide from left side |
| slideInRight | 0.6s | Slide from right side |
| scaleIn | 0.6s | Scale from 0.95 to 1 |
| float | 2s | Gentle up/down floating motion |
| glow | 2s | Pulsing shadow glow effect |
| pulse | 2s | Opacity pulse effect |

## 📱 Responsive Design

Fully responsive breakpoints:

| Breakpoint | Width | Layout |
|-----------|-------|--------|
| Desktop | 1200px+ | Full 3-column grid |
| Tablet | 768px - 1199px | 2-column responsive |
| Mobile | < 768px | Single column stacked |

**Touch-friendly specifications:**
- Minimum button size: 44px
- Minimum tap target: 44x44px
- Font size: ≥16px for inputs
- Line height: ≥1.5

## 🔧 Key Technologies

- **React 18** - UI framework with hooks
- **Vite** - Next-generation build tool
- **CSS3** - Grid, Flexbox, Custom Properties
- **SVG** - Animated patterns and graphics
- **Intersection Observer API** - Scroll reveal and lazy loading
- **RequestAnimationFrame** - Hardware-accelerated animations
- **LocalStorage** - Theme persistence

## 🎯 Features

### Theme Support
- **Dark Mode** (default)
- **Light Mode** (via CSS class)
- Persistence in localStorage

```javascript
ThemeManager.init()      // Initialize theme
ThemeManager.toggle()    // Toggle light/dark
ThemeManager.setTheme('light' | 'dark')
```

### Lazy Loading
Images load only when in viewport for better performance.

```javascript
LazyLoadManager.init()   // Initialize lazy loading
```

### Smooth Scrolling
Native HTML smooth scroll behavior with anchor navigation.

```javascript
setupSmoothScroll()      // Enable smooth scroll
```

### Performance Monitoring
Console logs for metrics:

```javascript
PerformanceMonitor.init()
// Logs: Page Load, Connect, Render times
```

## 🚀 Getting Started

### Installation

```bash
cd Projects
npm install
```

### Development

```bash
npm run dev
```

Starts Vite dev server at `http://localhost:5173`

### Build

```bash
npm run build
```

Outputs optimized build to `dist/` folder.

### Preview

```bash
npm run preview
```

Locally preview the production build.

## 🌐 Routing

The app uses client-side routing based on URL path:

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | HomePage | Main landing page |
| `/projects/aicmhn` | AICMHN | Mental health project |
| `/projects/aaos` | AAOS | Agriculture project |
| `/projects/aidtn` | AIDTN | Driver training project |

Demo pages (static):
- `./aicmhn/index.html` - AICMHN interactive demo
- `./aaos/index.html` - AAOS interactive demo
- `./driver-training/index.html` - AIDTN interactive demo

## 📊 Performance Metrics

### Lighthouse Targets
- **Performance**: >90
- **Accessibility**: >95
- **Best Practices**: >90
- **SEO**: >90

### Build Optimization
```
dist/index.html                   1.84 kB (gzip: 0.88 kB)
dist/assets/index-*.css          21.23 kB (gzip: 4.61 kB)
dist/assets/index-*.js          167.48 kB (gzip: 53.37 kB)
Build time: 347ms
```

### Optimizations Implemented
- Minified CSS and JavaScript
- SVG patterns optimized with low opacity
- Lazy-loaded images with Intersection Observer
- CSS transforms for hardware-accelerated animations
- No external UI frameworks (vanilla CSS)
- Efficient event delegation
- Debounced scroll events
- Optimized animation loops

## ♿ Accessibility

- **Semantic HTML5** - Proper heading hierarchy, article tags
- **ARIA Labels** - Screen reader support where needed
- **Keyboard Navigation** - Full keyboard support (Tab, Enter, Escape)
- **Focus States** - Visible outline on interactive elements
- **Color Contrast** - WCAG AA compliance (4.5:1 for text)
- **Readable Typography** - Minimum font size 16px, line-height 1.5
- **Alt Text** - Descriptive image alternatives
- **Motion Respect** - prefers-reduced-motion support

## 🛠️ Customization

### Colors
Edit CSS variables in `src/styles/globals.css`:

```css
:root {
  --primary: #00A86B;
  --secondary: #E91E63;
  --accent: #2D8F7F;
  /* Customize as needed */
}
```

### Patterns
Modify SVG patterns in `src/styles/african-patterns.svg` or CSS patterns in `src/styles/components.css`:

```css
background-image: url("data:image/svg+xml,...");
background-size: 200px 200px;
opacity: 0.05;
```

### Animations
Adjust animation timings in:
- `src/utils/animations.js` - Animation managers
- `src/styles/globals.css` - Keyframe animations
- `src/styles/components.css` - Component animations

```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

## 📋 Deployment

### GitHub Pages
1. Build the project: `npm run build`
2. Push `dist/` folder to GitHub Pages branch
3. Enable GitHub Pages in repository settings
4. Access at `https://username.github.io/projects/`

### Environment Variables
```bash
VITE_API_URL=https://api.example.com
VITE_PUBLIC_URL=https://username.github.io/projects/
```

## 📝 License

MIT License - feel free to use this design system for your projects.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or issues.

## 📧 Contact

For questions or feedback:
- **GitHub**: [github.com/amansoni](https://github.com/amansoni)
- **LinkedIn**: [linkedin.com/in/amansoni](https://linkedin.com/in/amansoni)
- **Email**: contact@afriki.dev

---

**Built with ❤️ for African Innovation & Tech-for-Good**

This design system showcases how modern web technologies can celebrate African heritage while delivering world-class user experiences.
