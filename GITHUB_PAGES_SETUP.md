# GitHub Pages Setup - Projects Repository

## ✅ Setup Complete

Your Projects repository is fully configured for GitHub Pages deployment.

### Configuration Files

- **`.github/workflows/deploy.yml`** - GitHub Actions workflow for automatic deployment
- **`.nojekyll`** - Disables Jekyll processing
- **`vite.config.js`** - Vite build configuration
- **`package.json`** - Node.js dependencies and scripts
- **`index.html`** - Entry point (HTML)
- **`src/home/`** - React application source code

### How It Works

1. **Push to main branch** → GitHub Actions workflow triggers
2. **Build stage** runs `npm ci && npm run build`
3. **Output** goes to `dist/` directory
4. **Deploy stage** automatically deploys to GitHub Pages
5. **Site goes live** at https://amansoni.github.io/projects/

### Key Technologies

- **Vite** - Fast build tool and dev server
- **React** - UI framework
- **GitHub Actions** - CI/CD automation
- **GitHub Pages** - Static hosting

### Quick Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Deployment

Your site automatically deploys when you:
1. Push code to the `main` branch
2. Trigger the workflow manually from GitHub Actions

**Live Site**: https://amansoni.github.io/projects/  
**Repository**: https://github.com/amansoni/projects  
**Actions**: https://github.com/amansoni/projects/actions

### Environment

- **Build Tool**: Vite
- **Framework**: React
- **Node.js**: Version 22 (in GitHub Actions)
- **Deployment**: GitHub Pages

### Customization

- Edit `src/home/App.jsx` to change the content
- Modify `src/home/App.css` to customize styling
- Update `index.html` for meta tags and head content
- Change `vite.config.js` for build configuration

### File Structure

```
Projects/
├── .github/workflows/
│   └── deploy.yml              # GitHub Actions workflow
├── .nojekyll                   # Jekyll bypass
├── index.html                  # HTML entry point
├── vite.config.js             # Vite configuration
├── package.json               # Dependencies & scripts
├── src/home/
│   ├── main.jsx               # React app entry
│   ├── App.jsx                # Main component
│   ├── App.css                # App styles
│   └── index.css              # Global styles
└── dist/                       # Build output (created on build)
```

## Troubleshooting

**Q: Site shows 404?**
- A: Wait 1-2 minutes for initial deploy
- Check https://github.com/amansoni/projects/actions for build status

**Q: Build fails?**
- A: Check workflow logs in GitHub Actions
- Run `npm run build` locally to debug

**Q: Changes not showing?**
- A: Clear browser cache (Ctrl+Shift+Delete)
- GitHub may cache for up to 10 minutes

---

**Setup completed!** Your GitHub Pages site is ready to deploy. 🚀
