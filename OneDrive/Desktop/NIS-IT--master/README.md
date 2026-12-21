# NIS IT Consultants Pvt. Ltd. — Website

A premium React + Tailwind marketing site inspired by the HireHive design language,
built for NIS IT Consultants Pvt. Ltd.

## Run it on your laptop

You need [Node.js](https://nodejs.org) 18+ installed. Then, from this folder:

```bash
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`).

## Build for deployment

```bash
npm run build
```

This creates a `dist/` folder with a fully static site — that folder is what you deploy.

## Deploy (pick one, all free tiers work fine)

**Vercel**
1. `npm install -g vercel`
2. `vercel` (from this project folder), follow the prompts. Build command `npm run build`, output folder `dist`.

**Netlify**
1. Drag-and-drop the `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or
2. `npm install -g netlify-cli` then `netlify deploy --prod` (build command `npm run build`, publish dir `dist`).

**Your own hosting (cPanel, etc.)**
Run `npm run build`, then upload the contents of `dist/` to your web root (e.g. `public_html`).

## Editing content

Almost all text, contact details, services, team, testimonials, blog posts, and FAQs live in
one place: `src/data/content.js`. Change the values there and every section updates automatically.

Company contact details (address, landline, email) are in the `company` object at the top of
that file.

The logo lives at `src/assets/logo.png` — replace that file (keep the same name) to swap it.

## Notes

- Images for hero backgrounds, portfolio, team, and blog currently pull from Unsplash as
  placeholders — swap the URLs in `src/data/content.js` for your own photography before launch.
- The contact form currently just shows a confirmation alert. Wire the `handleSubmit` function
  in `src/components/Contact.jsx` to your email service (e.g. Formspree, EmailJS) or backend API.
- The Google Map embed uses a generic search query for the area — replace `mapEmbed` in
  `content.js` with your exact Google Maps "Embed a map" link once you have the pinned location.
