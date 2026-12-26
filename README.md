# Yuvraj Singh Portfolio

Next.js App Router portfolio for Yuvraj Singh, AI Engineer & Software Developer.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000. To check production output, run `npm run build` and then `npm run start`.

The Hanken Grotesk Latin variable font is self-hosted under its original SIL Open Font License in `app/fonts`. This keeps the original typography and removes Google Fonts requests during builds.

## Netlify deployment and SEO

Netlify automatically uses its Next.js adapter with the build configuration in `netlify.toml`.

- Canonical origin: https://yuvraj-site.netlify.app
- Sitemap: https://yuvraj-site.netlify.app/sitemap.xml
- Robots: https://yuvraj-site.netlify.app/robots.txt

If the primary domain changes, set `SITE_URL` to the new HTTPS origin in the Netlify build environment and redeploy. Do not set it to a temporary deploy URL. Production pages are indexable. Netlify deploy previews and branch deploys use noindex metadata and continue to reference the production canonicals.

### Google Search Console

1. Add a URL-prefix property for `https://yuvraj-site.netlify.app/`.
2. Choose the HTML tag verification method, and copy only the value from the tag's content attribute.
3. Add a Netlify build environment variable named `GOOGLE_SITE_VERIFICATION` with that value and redeploy.
4. Verify ownership in Search Console, then submit `sitemap.xml`.

### Maintaining metadata

- Edit `lib/seo.ts` to update static page metadata and register new public page paths. The sitemap derives its static paths from the same registry.
- Edit `data/projects.js` to update project titles, descriptions, images and slugs. Project routes, metadata and sitemap entries derive from this list.
- Update `data/profile.ts` and the portfolio itself whenever verified professional identity or profile URLs change.

After deployment, inspect the home page and representative project pages in Search Console and use Google's URL Inspection tool to confirm the intended canonical and indexing status.
