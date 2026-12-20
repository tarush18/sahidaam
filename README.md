# SahiDaam

**खर्च करने से पहले, हमसे पूछो।**  
*Independent buying and repair guidance for Indian households.*

SahiDaam helps consumers compare products, understand repair quotations, evaluate warranties and frame repair-versus-replacement decisions before spending.

## Technology

- Next.js 16.5.3 App Router with TypeScript and Turbopack
- React 19 and Tailwind CSS 4
- Radix UI components and Lucide icons
- React Hook Form and Zod validation
- Static generation for services, categories and guides
- English and Hindi interface content

## Local development

```bash
npm install
npm run dev -- -p 3002
```

Open [http://localhost:3002](http://localhost:3002).

Quality checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Required production environment

Create `.env.local` from `.env.example` and set the real HTTPS production domain:

```env
NEXT_PUBLIC_SITE_URL=https://www.your-real-domain.com
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your-search-console-token
```

`NEXT_PUBLIC_SITE_URL` drives canonical URLs, Open Graph URLs, `robots.txt`, `sitemap.xml` and structured data. Never deploy production with the localhost fallback.

## Public routes

- `/` — home and consumer decision overview
- `/services` and `/services/[slug]` — advisory services
- `/categories` and `/categories/[slug]` — category-specific buying and repair guidance
- `/guides`, `/guides/buying`, `/guides/repair`, `/guides/[slug]` — editorial guides
- `/compare` — product comparison tool
- `/quotation-check` — quotation review tool
- `/repair-vs-replace` — repair-versus-replacement calculator
- `/ask` — advisory request flow
- `/how-it-works`, `/about`, `/faqs`, `/contact`, `/become-advisor`
- `/privacy-policy`, `/terms`

Customer, advisor and admin dashboard routes are not public. Middleware redirects `/customer`, `/advisor` and `/admin` routes to the homepage, and these paths are excluded from crawling.

## SEO implementation

- Unique titles, descriptions, canonicals, Open Graph and Twitter metadata
- Dynamic metadata for every service, category and guide detail page
- `Organization`, `WebSite`, `Service`, `CollectionPage`, `Article` and `BreadcrumbList` JSON-LD
- Statically generated detail pages with `generateStaticParams`
- Generated `robots.txt`, XML sitemap, web app manifest and social sharing image
- Index controls for authentication and private dashboard routes
- Responsive AVIF/WebP image optimization with explicit `sizes`
- Self-hosted Next.js fonts with `display: swap`
- Internal links across services, categories, guides and decision tools
- Semantic page headings and crawlable server-rendered content

## Content and ranking checklist

Technical SEO makes the site crawlable and understandable; rankings are not guaranteed. Before launch:

1. Set the final HTTPS domain in `NEXT_PUBLIC_SITE_URL`.
2. Add the site to Google Search Console and Bing Webmaster Tools.
3. Submit `/sitemap.xml` after deployment.
4. Replace all temporary business/contact information with verified details.
5. Publish original, expert-reviewed guides with author information and accurate update dates.
6. Validate structured data with Google Rich Results Test and Schema.org Validator.
7. Measure real-user Core Web Vitals: LCP under 2.5 s, INP under 200 ms and CLS under 0.1.
8. Earn relevant editorial links and mentions; do not purchase spammy backlinks.
9. Review Search Console coverage, queries and page experience monthly.

## Content architecture

Current service, category and guide content lives in:

- `src/mocks/services.ts`
- `src/mocks/categories.ts`
- `src/mocks/articles.ts`

For scheduled publishing, migrate guides to a database or CMS with draft, review, publish date and `updatedAt` fields. Keep editorial review in the workflow rather than automatically publishing unverified AI output.

## Important product status

Interactive forms currently use in-browser state. Connect a production backend, authentication, durable storage, email delivery and file storage before accepting real customer data. Privacy and terms content must receive legal review before launch.
