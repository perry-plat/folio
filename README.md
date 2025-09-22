Portfolio site built with Next.js App Router and Tailwind CSS.

## Getting Started

```bash
npm run dev
```

Open http://localhost:3000

Edit pages under `src/app/*`. Styles in `src/app/globals.css`.

## SEO

- Set `NEXT_PUBLIC_SITE_URL` in `.env` for correct `sitemap.xml` and `robots.txt`.
- Open Graph image comes from `src/app/opengraph-image.tsx`.

## Deployment (Vercel)

1. Push to GitHub and import in Vercel.
2. Add `NEXT_PUBLIC_SITE_URL` in Project → Settings → Environment Variables.
3. Add your custom domain in Vercel → Domains.
4. Point DNS to Vercel and set primary domain.
