This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Setting up the admin

1. Create a Supabase project and run `supabase/schema.sql` in its SQL Editor.
2. Copy `.env.local.example` to `.env.local` and fill it in. Set the same three variables on the host, then rebuild: the build needs `SUPABASE_URL` to allow the photos.

`npm test` checks the sign-in session and the form validation.

## Search engines

- The public address is `https://www.fbja-fr.com`, set in `src/lib/seo.ts`. Canonical links, the sitemap (`/sitemap.xml`) and share images use it. If the site moves, set `SITE_URL` before building.
- Titles and descriptions of the fixed pages are in `src/messages/` under `seo`. News and statements use their own title and summary.
- Sample articles and statements are marked `noindex` and left out of the sitemap.
- Pages are built ahead and refreshed when something is published. The build reads from Supabase, so it fails while Supabase is down.

## Managing content

News, statements, events, press releases, gallery photos and resources are written at `/admin`. Sign in with the shared password, choose a type, press **Add**, fill in the fields and press **Publish**. The site shows the change at once.

- French, English and Bengali each have their own field. A language left empty shows the French text, or else another one.
- Text is plain: an empty line starts a new paragraph.
- News needs a title, date, topic and photo. A future date keeps news, statements and press releases hidden until that day.
- **Gallery** holds folders, one per event: a name, place and date, and up to 100 photos chosen together. The first photo is the cover; the folder added last comes first.
- **Homepage** sets the large photos at the top and picks the statement, the main news and the main event. A pick left on Automatic, or whose item was deleted, shows the latest.
- **Save draft** keeps unfinished work off the site, also for something already published: the site keeps showing the published version. **Preview** saves a draft and opens the site with all drafts included, in your browser only.
- Without picks, the homepage shows the three latest news items, the latest statement, the next events and the two latest press releases by itself.
- While a type has nothing published, the site shows sample items from `src/lib/sampleData.ts` and `src/lib/sampleNews.ts`. The first published item of a type replaces all of its samples. The gallery has no samples: it says that photos will follow.
- Committee members, organisations, trainings and page texts are still in the code: `src/lib/committee.ts`, `src/lib/organisations.ts`, `src/lib/sampleData.ts`, `src/messages/`.
- When an editor leaves, change `ADMIN_PASSWORD`: it signs everyone out.
