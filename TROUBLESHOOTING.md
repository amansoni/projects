# Troubleshooting Guide - Blank Screen Fix

## ❌ Problem: Blank Screen After Deploy

Your site deployed successfully but showed a blank white/dark screen with no content.

### Root Cause

**Missing React Dependencies**

The `package.json` file was missing critical runtime dependencies:
- `react` (React library)
- `react-dom` (React DOM renderer)

This caused:
1. Build to fail in GitHub Actions
2. Vite to generate incomplete bundles
3. React components not to render on the page

## ✅ Solution Applied

### Step 1: Identify the Problem
```bash
npm run build
# Error: Failed to resolve import "react/jsx-runtime"
```

### Step 2: Add Missing Dependencies
Updated `package.json`:
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "vite": "^5.0.8"
  }
}
```

### Step 3: Install Packages
```bash
npm install
# or
npm install react react-dom
```

### Step 4: Build Successfully
```bash
npm run build
# ✓ built in 419ms
```

### Step 5: Commit and Deploy
```bash
git add package.json package-lock.json
git commit -m "fix: Add React and ReactDOM dependencies"
git push origin main
```

## 🔍 How to Verify

### Local Build
```bash
npm run build
# Should see success message
```

### Check dist Folder
```bash
# Should contain:
dist/
├── index.html
└── assets/
    ├── index-HASH.js (large file ~100-150KB)
    └── index-HASH.css
```

### Monitor GitHub Actions
1. Go to: https://github.com/amansoni/projects/actions
2. Look for the latest workflow run
3. Check the build step completed successfully
4. Verify the deploy step succeeded

### Test the Live Site
1. Wait 1-2 minutes after push
2. Visit: https://amansoni.github.io/projects/
3. Hard refresh: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)
4. Should see:
   - Dark theme background
   - Green gradient "Projects" title
   - Welcome content section
   - Links section with GitHub/LinkedIn
   - Footer

## 🛠️ Common Issues & Fixes

### Issue 1: Still Showing Blank Screen
**Solution:**
1. Wait another 1-2 minutes (GitHub cache)
2. Hard refresh browser (`Ctrl+Shift+R`)
3. Clear browser cache completely
4. Check GitHub Actions logs for errors

### Issue 2: Console Shows JavaScript Errors
**Solution:**
1. Open Browser DevTools (`F12`)
2. Check Console tab for errors
3. Common errors:
   - "Cannot find module 'react'" → dependencies not installed
   - "Failed to resolve" → missing package.json entry
   - 404 on script files → check base path in vite.config.js

### Issue 3: Old Build Deployed
**Solution:**
```bash
# Force rebuild
git commit --allow-empty -m "Trigger rebuild"
git push origin main
```

### Issue 4: Vite Config Base Path Wrong
**Check vite.config.js:**
```js
export default defineConfig({
  base: '/projects/',  // Must match GitHub Pages path
  // ...
})
```

## 📋 Preventive Checklist

Before pushing to GitHub, ensure:

- [ ] `npm install` completes without errors
- [ ] `npm run build` succeeds locally
- [ ] `dist/` folder contains HTML and assets
- [ ] `dist/index.html` has correct script paths
- [ ] All dependencies in `package.json`
- [ ] No unresolved imports in source files
- [ ] `vite.config.js` has correct `base` path

## 🚀 Recovery Steps

If your site goes blank again:

```bash
# 1. Check local build
npm install
npm run build

# 2. If build fails, check errors
# Common: Missing dependencies in package.json

# 3. Add missing packages
npm install missing-package-name

# 4. Test build again
npm run build

# 5. Commit and push
git add .
git commit -m "fix: resolve build issue"
git push origin main

# 6. Monitor GitHub Actions
# Visit: https://github.com/amansoni/projects/actions
```

## 📚 Related Files

- `package.json` - Dependency manifest
- `vite.config.js` - Build configuration
- `src/home/main.jsx` - React entry point
- `.github/workflows/deploy.yml` - GitHub Actions workflow
- `dist/` - Build output directory (auto-generated)

## 🔗 Useful Commands

```bash
# Install all dependencies
npm install

# Build for production
npm run build

# Preview production build locally
npm run preview

# Check for dependency issues
npm audit

# Clean node_modules and reinstall
rm -r node_modules package-lock.json
npm install

# View npm logs
npm run build --verbose
```

## 📞 Need Help?

If the site is still blank after these steps:

1. Check GitHub Actions logs at: https://github.com/amansoni/projects/actions
2. Look for error messages in the build step
3. Verify all source files are present in the repository
4. Ensure `vite.config.js` and `package.json` are correct
5. Try a full rebuild with empty commit

---

**Last Updated**: December 2, 2024  
**Status**: Blank screen issue resolved ✅  
**Deployment**: Active and working
