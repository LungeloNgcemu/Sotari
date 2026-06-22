# Sotari Foundation

Promotional website for the **Sotari Foundation** — a South African youth empowerment
organisation focused on skills development, music, performing arts, drama and film
production. Founded in 2024 by Mbali Kubheka.

## Tech stack

- **React 18 + TypeScript**
- **Vite** (dev server & build)
- **React Router v6** (client-side routing)
- **CSS Modules** (no Tailwind) + a global design-token stylesheet

## Getting started

```bash
npm install
npm run dev      # start the dev server at http://localhost:5173
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build
```

## Project structure

```
src/
  assets/           logo.png
  components/        Navbar, Footer, HeroSection, Icon, ScrollToTop
  data/              site.ts (shared content), gallery.ts (generated photo manifest)
  pages/             Home, About, Services, Films, Gallery, Contact
  styles/            global.css (brand tokens, reset, buttons, helpers)
  App.tsx            routes
  main.tsx           entry point (BrowserRouter)
public/
  logo.png
  gallery/           event-one, event-two, event-three (real event photos)
```

## Brand

| Token         | Value     |
| ------------- | --------- |
| Primary purple | `#3D2270` |
| Accent red     | `#C0152A` |
| Light grey bg  | `#F8F8F8` |

Headings use **Playfair Display**; body copy uses **Inter** (both via Google Fonts).

## Notes

- The gallery manifest (`src/data/gallery.ts`) is generated from the image folders under
  `public/gallery`. Re-generate it if you add or remove photos.
- The contact form currently shows a client-side confirmation; wire it to a mail/form
  service when ready.
- Social links in the footer/contact are placeholders (`#`) awaiting real URLs.
