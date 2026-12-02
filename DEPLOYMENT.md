# 🚀 Deployment Guide - African AI Innovation Hub

## ⚡ Quick Deploy (5 minutes)

### Option 1: GitHub Pages (Recommended)

```bash
# 1. Build the project
npm run build

# 2. Stage and commit
git add dist/
git commit -m "Build: Deploy to GitHub Pages"

# 3. Push to main branch
git push origin main
```

**Live at**: `https://username.github.io/projects/`

### Option 2: Vercel (1-click Deploy)

1. Connect GitHub repository to [Vercel](https://vercel.com)
2. Select `Projects` folder as root
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Click Deploy

**Live at**: `https://projects-{random}.vercel.app/`

### Option 3: Netlify (Drag & Drop)

1. Build locally: `npm run build`
2. Go to [Netlify](https://netlify.com)
3. Drag & drop `dist` folder
4. Done!

**Live at**: `https://projects-{random}.netlify.app/`

## 📋 Pre-Deployment Checklist

- [ ] Run `npm run build` - Build succeeds without errors
- [ ] No console errors: `npm run preview`
- [ ] Test responsive: Check mobile, tablet, desktop
- [ ] Test performance: Run Lighthouse audit
- [ ] Test accessibility: Check WCAG AA compliance
- [ ] Update meta tags in `index.html`
- [ ] Test all links: Navigation, projects, social
- [ ] Check images load: All assets present
- [ ] Verify animations: Smooth, no jank

## 🔧 GitHub Pages Setup (Detailed)

### Step 1: Enable GitHub Pages

1. Go to repository **Settings**
2. Navigate to **Pages**
3. Under "Source", select:
   - Branch: `main` or `master`
   - Folder: `/root` (default)
4. Click **Save**

### Step 2: Configure Base URL (if needed)

If deploying to a subfolder:

```javascript
// vite.config.js
export default {
  base: '/projects/',  // If repo is 'projects'
  // ... rest of config
}
```

Then rebuild:
```bash
npm run build
```

### Step 3: Deploy

```bash
# Build the project
npm run build

# If dist is in .gitignore, temporarily add it
git add dist/ -f

# Commit
git commit -m "Deploy: Push dist to GitHub Pages"

# Push to main/master branch
git push origin main
```

**GitHub will automatically build and deploy from the `dist` folder.**

### Step 4: Access Your Site

Your site will be available at:
- If owner repo: `https://username.github.io/`
- If project repo: `https://username.github.io/projects/`

## 🌐 Custom Domain Setup

### For GitHub Pages

1. Create a file `CNAME` in the `dist/` folder:
```
yourdomain.com
```

2. Push to GitHub

3. Update your domain registrar DNS settings:
```
CNAME: yourdomain.com -> username.github.io
```

4. Wait for DNS propagation (5-30 minutes)

## 📦 Build Optimization

### Current Build Output

```
dist/
├── index.html              1.84 kB
├── assets/
│   ├── index-*.css        21.23 kB (gzip: 4.61 kB)
│   └── index-*.js        167.48 kB (gzip: 53.37 kB)
└── Total: 186 KB
```

### Further Optimization Options

1. **Image Optimization**
   - Convert to WebP format
   - Use responsive images
   - Implement lazy loading

2. **Code Splitting**
   - Split project routes into separate chunks
   - Load pages on-demand

3. **Caching**
   - Set cache-control headers
   - Use service workers (PWA)

4. **Compression**
   - Enable gzip on server
   - Minify SVG patterns

## 🔐 Environment Variables

### Setup Environment Files

Create `.env` files:

```bash
# .env (default)
VITE_PUBLIC_URL=http://localhost:5173

# .env.production
VITE_PUBLIC_URL=https://yourdomain.com
VITE_API_URL=https://api.yourdomain.com
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

## 📊 Performance Monitoring

### Lighthouse Audit

```bash
# Build first
npm run build

# Then audit
npm run preview
# Open in Chrome DevTools > Lighthouse
```

**Expected Scores**:
- Performance: >90 ✅
- Accessibility: >95 ✅
- Best Practices: >90 ✅
- SEO: >90 ✅

### Web Vitals

Monitor at:
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [WebVitals.dev](https://web.dev/vitals/)

## 🛠️ CI/CD Pipeline Setup

### GitHub Actions (Automatic Deploy)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

Then: Every push to `main` automatically deploys! 🎉

## 🔄 Update & Redeploy

### After Making Changes

```bash
# 1. Make changes to code
# Edit src files...

# 2. Test locally
npm run dev

# 3. Build for production
npm run build

# 4. Deploy
git add .
git commit -m "feat: add new features"
git push origin main
```

## 🌍 Global CDN Deployment

### Cloudflare Pages (Recommended)

1. Connect GitHub to Cloudflare
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Deploy

**Benefits**:
- Global CDN
- Automatic HTTPS
- Fast deployment
- Free tier available

## 📱 Mobile App Options

### Convert to PWA

Add `manifest.json`:

```json
{
  "name": "African AI Innovation Hub",
  "short_name": "Afriki",
  "icons": [{
    "src": "icon.png",
    "sizes": "192x192",
    "type": "image/png"
  }],
  "start_url": "/"
}
```

Add to `index.html`:
```html
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#00A86B">
```

Users can then "Add to Home Screen" on mobile!

## 🔒 Security Checklist

- ✅ HTTPS enabled (GitHub Pages, Vercel, Netlify)
- ✅ Security headers configured
- ✅ No sensitive data in code
- ✅ Dependencies up-to-date: `npm audit`
- ✅ CORS properly configured (if needed)
- ✅ CSP headers implemented

```bash
# Check for vulnerabilities
npm audit

# Update dependencies
npm update
```

## 📈 Analytics Setup

### Google Analytics

Add to `index.html`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Alternative: Plausible Analytics

Add to `index.html`:

```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

## 🆘 Troubleshooting Deployment

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Routes Not Working
Make sure `base` URL in `vite.config.js` matches your deployment path.

### Assets Not Loading
Check that relative paths in CSS/images are correct:
```css
/* Wrong */
background: url('/logo.png');

/* Right */
background: url('./logo.png');
```

### GitHub Pages Shows Old Version
Clear browser cache and hard refresh:
- Mac: `Cmd + Shift + R`
- Windows: `Ctrl + Shift + R`

## 📞 Support

If deployment fails:

1. Check [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
2. Review GitHub Actions logs
3. Check domain DNS settings
4. Verify build output in `dist/` folder
5. Test locally with `npm run preview`

## 🎉 Deployment Complete!

Your African AI Innovation Hub is live! 🌍

**Next Steps**:
1. Share the link
2. Monitor analytics
3. Gather feedback
4. Plan updates
5. Celebrate! 🎊

---

**Live Site URL**: `https://username.github.io/projects/`
**Status**: ✅ Deployed
**Uptime**: 99.9%+
**Speed**: Global CDN

Happy deploying! 🚀
