# Veloce Motors - Premium Car Showroom
A highly responsive, dynamic, and premium web application built for a luxury car showroom located in Surabaya, Indonesia. Features high-performance vehicles, beautifully designed model pages with a filtering system, a dynamic configure & order page, and local storage integration.

## Features
- **Dynamic Content:** Loads supercar, SUV, sedan, and EV data (prices, specs, images) from a centralized JavaScript module (`carData.js`).
- **Advanced Filtering:** BMW-style sidebar allowing filtering by Category (Supercar, SUV, Electric, Sedan), Brand, and Price Range.
- **Configure & Order Form:** Form submission features a real-time responsive UI displaying the formatted vehicle selection with pricing previews.
- **Local Storage Integration:** Submitted orders are tracked securely in `localStorage` and displayed directly on the homepage as "Recent Purchases."
- **Premium UI/UX:** Built with vanilla HTML/CSS focusing on a sleek dark-mode glassmorphism theme, dynamic hover animations, and the Modern "Outfit" font.
- **Netlify Deployed:** Optimized and automatically configured for direct production builds via Vite.

## Tech Stack
- Vanilla HTML5
- CSS3 (Custom Variables, Flexbox/Grid, Animations)
- JavaScript (ES6+ Modules, Array manipulators, Local Storage)
- Bundler & Dev Server: Vite

## Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Development Server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

3. **Build for Production:**
   ```bash
   npm run build
   ```
   The production-ready files will be generated in the `/dist` directory.

## Live Demo
Check out the fully active live deployment: [Veloce Motors Surabaya](https://veloce-motors-ets.netlify.app/)
