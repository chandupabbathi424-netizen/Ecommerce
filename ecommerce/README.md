# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## E-commerce Frontend (This Project)

Features implemented:
- Product listing using Fake Store API
- Search, category filter, and sorting (client-side)
- Cart with mini cart dropdown and full cart page
- Cart persistence via `localStorage`
- Responsive UI using Tailwind CSS

Setup

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

Notes

- This project adds `tailwindcss`, `postcss`, `autoprefixer`, `axios`, and `react-router-dom` to enable styling and routing. Run `npm install` to fetch them.
- Checkout `src/pages/Products.jsx` for the search/filter/sort implementation and `src/context/CartContext.jsx` for cart logic.

