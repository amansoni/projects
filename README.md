# projects

Source for https://amansoni.github.io/projects/ - a personal Projects portfolio.

- `/projects/` - portfolio home listing all projects
- `/projects/aaos/` - African Agricultural Operating System (AAOS) case study

## Add a project

1. Add an entry to `src/projects.js` (order controls Previous/Next navigation).
2. Create `<slug>/index.html` and `src/<slug>/`, then register the page in `vite.config.js` under `build.rollupOptions.input`.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
```

## Deploy

In **Settings > Pages**, set Source to **GitHub Actions**. Pushes to `main` deploy automatically via `.github/workflows/deploy.yml`.

