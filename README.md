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

## Managing content

News, statements, events, press releases, gallery photos and resources are written at `/admin` (Sanity). Sign in, choose a type, press **+**, fill in the fields and press **Publish**. The site shows the change within a minute.

- French, English and Bengali each have their own field. A language left empty shows the French text, or else another one.
- News needs a title, slug (press Generate), date, topic and photo. A future date keeps an article hidden until that day.
- The homepage shows the three latest news items, the latest statement, the next events and the two latest press releases by itself.
- While a type has nothing published, the site shows sample items from `src/lib/sampleData.ts` and `src/lib/sampleNews.ts`. The first published item of a type replaces all of its samples.
- Committee members, partners, trainings and page texts are still in the code: `src/lib/committee.ts`, `src/lib/sampleData.ts`, `src/messages/`.
- When the site gets its own domain, add that address under API > CORS origins at sanity.io/manage, or `/admin` will not open there.
