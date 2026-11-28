# Dhruv Parmar Portfolio — Next.js Page Router

Migrated from Create React App to Next.js Pages Router. JavaScript/JSX, component-folder pattern, and SCSS are retained. No Tailwind is used.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Build with `npm run build`, then run with `npm start`.

## Structure
- `src/pages`: Pages Router (`index.jsx`, `_app.js`, `_document.js`)
- `src/shared/components`: Existing component pattern retained
- `src/shared/components/Hero/index.jsx`: Extracted Hero section
- `src/assets/scss/components/Hero/_hero.scss`: Hero styles
- `src/assets/scss/helper/_variables.scss`: CSS variables only
- `src/assets/scss/helper/_base.scss`: Base, layout, reusable, footer, responsive styles extracted from the former variables file
- `src/assets/scss/components`: Component styles
- `src/assets/scss/main.scss`: SCSS entrypoint
