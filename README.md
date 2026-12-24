# Re:Play

Re:Play is my personal archive of the video games I've played, with ratings, reviews in English and Italian, and statistics. Anyone can browse it, while writing is reserved to me through a built-in CMS.

The visual experience is dark and editorial, so the game covers do the talking. A monochrome palette with a restrained violet accent, tight corners and clean typography make it feel like a magazine archive more than a store.

On the site you'll find an overview with key numbers and standout reviews, a library with instant search, combinable filters and shareable URLs, a page for every game, developer and publisher, an RSS feed for reviews, statistics and a "Surprise me" button for a random pick.

## 🎨 Aesthetic

**Dark Editorial Archive** Geist Sans and Geist Mono, a dark-only monochrome palette with violet accents, tight radii and cover-led layouts.

## ⚙️ Stack

- Next.js 16 (App Router, Cache Components)
- React 19 + TypeScript
- Tailwind CSS v4 (CSS-first config via `@theme`)
- shadcn/ui on Base UI
- Supabase (PostgreSQL with row-level security, Auth, Storage)
- React Hook Form + Zod, Sonner
- `sharp` image pipeline and pure CSS charts
- Playwright tests, deployed on Vercel
