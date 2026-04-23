# Shadow Root Security Technologies Website

Phase 1 public website for Shadow Root Security Technologies. This deployment intentionally covers the external company site only. It does not deploy the full URUU internal platform or backend-heavy case management systems.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Vercel-optimized deployment
- Vercel Analytics
- Formspree contact intake

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Editable Launch Configuration

All launch links and contact values are centralized in:

```text
lib/site-config.ts
```

Current launch defaults:

- Primary domain fallback: `https://shadow-root-security.vercel.app`
- Open Graph image: `/og-image.png`
- Homepage hero image: `/hero-secure-systems.png`
- Formspree endpoint: `https://formspree.io/f/mlgaoqrj`
- Services and starting prices are editable in `lib/service-catalog.ts`.
- Demo, deck, company profile, pilot, partnership, and booking CTAs point to live internal routes.
- Social channels remain empty until official accounts are created. Empty external links resolve safely to `#`.
- The contact form posts to Formspree using a basic HTML `POST`, which is the simplest fit for this Next.js/Vercel public site.

## Environment Variables

Phase 1 does not require secrets or backend services. `.env.example` documents future-ready variables:

```bash
NEXT_PUBLIC_SITE_URL=https://shadow-root-security.vercel.app
NEXT_PUBLIC_CUSTOM_DOMAIN=
NEXT_PUBLIC_CONTACT_EMAIL=hello@shadowrootsecurity.tech
NEXT_PUBLIC_CONTACT_PHONE=
NEXT_PUBLIC_WHATSAPP_URL=
NEXT_PUBLIC_LINKEDIN_URL=
NEXT_PUBLIC_YOUTUBE_LINK=
NEXT_PUBLIC_GITHUB_LINK=
NEXT_PUBLIC_TWITTER_HANDLE=
NEXT_PUBLIC_ANALYTICS_ID=
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://formspree.io/f/mlgaoqrj
```

Set `NEXT_PUBLIC_SITE_URL` in Vercel after the production domain is known. The site also works without it by using the fallback in `lib/site-config.ts`.

## Vercel Deployment Steps

1. Initialize Git inside this folder if needed:

   ```bash
   git init
   git add .
   git commit -m "Prepare Shadow Root Phase 1 public website"
   ```

2. Create a GitHub repository, then push:

   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_ORG_OR_USER/shadow-root-website.git
   git push -u origin main
   ```

3. In Vercel, choose **Add New Project**.

4. Import the GitHub repository.

5. Use these settings:

   - Framework preset: `Next.js`
   - Install command: `npm install`
   - Build command: `npm run build`
   - Output directory: leave default
   - Root directory: repository root

6. Add environment variables only if available:

   - `NEXT_PUBLIC_SITE_URL=https://your-domain.example`
   - `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://formspree.io/f/mlgaoqrj`
   - `NEXT_PUBLIC_ANALYTICS_ID=` optional future analytics value

7. Deploy.

8. Copy the Vercel deployment URL and set `NEXT_PUBLIC_SITE_URL` in Vercel if it differs from the fallback.

## Adding a Custom Domain Later

1. In Vercel, open the project.
2. Go to **Settings > Domains**.
3. Add the production domain.
4. Follow Vercel DNS instructions:
   - Apex domain usually uses an `A` record to Vercel.
   - `www` usually uses a `CNAME` to Vercel.
5. After DNS verifies, update:
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_CUSTOM_DOMAIN`
6. Redeploy so sitemap, robots, canonical URLs, and social metadata use the final domain.

## Updating Contact Information

Edit `lib/site-config.ts`:

- `contact.email`
- `contact.phone`
- `contact.whatsapp`
- `links.calendarBooking`
- `links.pilotRequestForm`
- `links.partnershipForm`
- `links.bookDemo`

The contact page and footer read from that file.

For deployment-specific values, prefer Vercel environment variables so production can change without code edits.

## Formspree Integration

The site uses the Basic HTML Formspree guide because it is production-safe for a static/public Next.js contact form and avoids unnecessary client-side dependencies.

Current endpoint:

```text
https://formspree.io/f/mlgaoqrj
```

The form posts these fields:

- `name`
- `email`
- `organization`
- `message`
- `source`
- `_subject`
- `_gotcha` honeypot

## Analytics

Vercel Analytics is installed via `@vercel/analytics` and mounted in `app/layout.tsx`. After deploying on Vercel, enable Analytics in the Vercel project dashboard.

## Roadshow Profile

The roadshow/company profile is available at:

```text
/roadshow
```

Use the browser print dialog to export it as a PDF when a shareable company profile document is needed.

## Services and Pricing

Commercial service packages are maintained in:

```text
lib/service-catalog.ts
```

Current public packages include secure web development, institutional website builds, graphic design and launch identity, trust reviews, workflow modernization advisory, and secure pilot/web app prototypes. Prices are intentionally framed as starting points in ZMW.

## Post-Deployment Test Checklist

- Home, About, URUU, Services, Sectors, Pilots / Collaboration, and Contact load successfully.
- Roadshow profile and Privacy notice pages load successfully.
- Header and footer navigation links work on desktop and mobile.
- No internal route returns a 404.
- Site is responsive on mobile, tablet, and desktop.
- Page titles and meta descriptions are present.
- Open Graph tags render with `/og-image.png`.
- `/favicon.svg` loads.
- `/robots.txt` loads and points to `/sitemap.xml`.
- `/sitemap.xml` lists all public pages.
- CTA buttons point to real internal launch routes or configured external channels.
- `lib/site-config.ts` contains all public external links and contact settings.
- Contact page posts to the configured Formspree endpoint.
- Vercel Analytics is enabled in the Vercel dashboard after deployment.
