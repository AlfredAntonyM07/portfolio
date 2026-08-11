# Alfred Antony M — Portfolio (Vite + React + Tailwind)

This workspace contains a minimal Vite + React scaffold with Tailwind CSS and the provided components.

Quick start:

1. Install dependencies

```bash
npm install
```

2. Start dev server

```bash
npm run dev
```

Notes:
- The contact form posts to `${VITE_BACKEND_URL}/api/contact` if `VITE_BACKEND_URL` is set in your environment.
- The `Hero` component dynamically loads the Spline viewer; WebGL must be available in the browser to see the interactive 3D view.
