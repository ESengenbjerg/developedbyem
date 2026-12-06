# developedbyem

My developer portfolio, built with React, TypeScript and Vite.

## Run locally

```bash
npm install
npm run dev      # dev server with hot reload
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
npm run lint     # oxlint
npm run format   # format all files with Prettier
```

## Where things live

| Path              | What                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------- |
| `src/data/`       | All content that repeats: projects, education, tech stack. Edit here to add a project. |
| `src/components/` | One component per page section.                                                        |
| `src/hooks/`      | Scroll and fade behaviour (active nav link, fade-in on scroll).                        |
| `src/styles/`     | Global CSS.                                                                            |
| `public/`         | Files served as-is, e.g. `profile.jpeg`.                                               |
