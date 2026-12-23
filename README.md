# Ferguson Roofing — Website & CMS

A premium responsive Next.js website for Ferguson Roofing, with a protected /admin content manager and a PostgreSQL-backed enquiry inbox.

## Stack

- Next.js 16 App Router, React 19, and TypeScript
- Tailwind CSS 4 custom editorial design system
- GSAP, ScrollTrigger, and MorphSVG
- Lenis smooth scrolling synchronized to the GSAP ticker
- Drizzle ORM and PostgreSQL
- Signed admin session cookie using JOSE and bcrypt password verification
- Resend API for optional email notifications

## Local development

Requirements: Node.js 20.9+ (Node 22 recommended) and pnpm 10.

    pnpm install
    cp .env.example .env.local

Create a PostgreSQL database (Neon, Supabase, or another managed PostgreSQL service), set DATABASE_URL in .env.local, then create the tables:

    pnpm db:push
    pnpm dev

Open http://localhost:3000.

## Admin setup

The CMS has one administrator configured through environment variables. There is no public registration route.

1. Set ADMIN_EMAIL to the administrator's email address.
2. Generate a bcrypt password hash:

    node -e "require('bcryptjs').hash('REPLACE_WITH_A_LONG_UNIQUE_PASSWORD', 12).then(console.log)"

3. Put the resulting hash into ADMIN_PASSWORD_HASH.
4. Generate a session signing secret:

    openssl rand -base64 48

5. Set the output as ADMIN_SESSION_SECRET.

Visit /admin/login. An authenticated session is stored in an HTTP-only, Secure-in-production, SameSite=Strict cookie and expires after eight hours.

The admin area manages:
- Pages and page copy
- Services
- Roofing materials
- Selected projects and their image URLs
- Testimonials
- FAQs
- Business details and homepage hero copy
- Incoming estimate enquiries, follow-up status, and private notes

The image fields accept HTTPS images from images.unsplash.com and images.pexels.com by default. To use another approved image host, add it to next.config.ts and the CMS allowlist in lib/actions.ts. Use imagery Ferguson Roofing owns or has permission to publish. Do not present generic stock imagery as a completed Ferguson Roofing project.

## Lead notifications

Estimate requests are stored in PostgreSQL. To also email the team, configure:

- RESEND_API_KEY
- RESEND_FROM_EMAIL (must be a sender/domain verified in Resend)
- LEAD_NOTIFICATION_EMAIL (optional override; otherwise the CMS lead-notification email / public contact email is used, initially TJ@FergusonRoof.com)

If Resend is not configured or a notification fails, a saved enquiry remains available in the admin inbox. The public form only reports success after the database confirms that the enquiry was saved.

## Deploying to Vercel

1. Import this repository into Vercel.
2. Use the development branch for preview work and main for production releases.
3. Add all required environment variables to the appropriate Vercel environments.
4. Run pnpm db:push once against the production database before publishing.
5. Verify the Resend sender domain if email notifications are required.
6. Set NEXT_PUBLIC_SITE_URL to the deployed website's canonical origin.
7. Deploy and test the homepage, contact form, admin sign-in, and estimate workflow.

The production database must be a managed PostgreSQL service; the app does not attempt to persist CMS changes to a serverless filesystem.

## Business content and publication checks

The initial website content is seeded as safe fallback content in lib/content.ts. Once the database is configured, admin edits override those defaults. Deleting an override restores the starter content.

Before connecting the real Ferguson Roofing domain or presenting the site as official, have the business owner confirm:
- Current service area and service availability
- Current contact numbers, email, mailing details, and ownership wording
- Whether the published material systems and installation approach remain current
- The testimonials and attributions
- All photography, project descriptions, and marketing claims

The current starter testimonials use short excerpts from the existing public Ferguson Roofing testimonial page. Obtain approval before using any additional customer content.

## Motion and accessibility

Lenis is driven by the GSAP ticker (one animation loop) and updates ScrollTrigger. The site does not disable animations based on the operating system's prefers-reduced-motion setting, per the requested visual direction. A visible Pause motion control lets visitors pause decorative GSAP timelines manually. Motion avoids flashing effects and uses transforms/opacity where practical.

## Checks

    pnpm typecheck
    pnpm build

GitHub Actions runs both checks on pushes and pull requests targeting development and main.
