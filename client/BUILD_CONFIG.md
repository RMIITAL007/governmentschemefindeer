# React App Setup & Build Configuration

This document covers the build configuration and optimization for the React frontend.

## Configuration Files

### 1. `tailwind.config.js`
Tailwind CSS configuration for utility-first styling.
```javascript
- Content: Scans src/**/*.{js,jsx,ts,tsx} for class names
- Theme: Custom color customization
- Plugins: Extends Tailwind functionality
```

### 2. `postcss.config.js`
PostCSS plugins for CSS processing.
```javascript
- Tailwind CSS: Generates utility classes
- Autoprefixer: Adds vendor prefixes for browser compatibility
```

### 3. `tsconfig.json`
TypeScript configuration (optional, for type checking).

### 4. `.env`
Environment variables for API connection.
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Build Commands

### Development
```bash
npm start
```
- Starts dev server on `http://localhost:3000`
- HMR (Hot Module Reloading) enabled
- Development warnings enabled

### Production Build
```bash
npm run build
```
- Creates optimized production build in `build/` folder
- Minifies and bundles all assets
- Ready for deployment

### Testing
```bash
npm test
```
- Runs Jest test suite
- Watch mode by default

## Deployment-Ready Features

✅ **Optimizations**
- Code splitting
- Lazy loading
- Production minification
- Asset optimization

✅ **PWA Features**
- manifest.json for install
- Service worker ready
- Offline support capable

✅ **SEO**
- Meta tags in HTML
- Semantic HTML structure
- Mobile viewport settings

## Deployment Checklist

- [ ] Set `REACT_APP_API_URL` to production backend URL
- [ ] Run `npm run build`
- [ ] Test build: `npm run build && serve -s build`
- [ ] Deploy `build/` folder to hosting

## Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or use GitHub integration on vercel.com
```

## Custom Environment Variables

Create `.env.production`:
```
REACT_APP_API_URL=https://your-backend.herokuapp.com/api
```

## Performance Optimization

- ✅ Code splitting with React.lazy()
- ✅ Image optimization with srcset
- ✅ CSS-in-JS minimization
- ✅ Tree-shaking enabled
- ✅ Vendor bundle optimization

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS 12+, Android 5+)
