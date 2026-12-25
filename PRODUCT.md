# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
All four audiences confirmed, equal weight:
- Prospective members: French-Bangladeshi / Bangladeshi journalists and media professionals in France deciding whether to join.
- Press, partners, institutions: media, partner outlets, public bodies seeking statements, contacts, credibility.
- Current members: use directory, events, training, resources.
- General readers: follow news and statements from the community.

Trilingual audience: English, French, Bengali.

## Product Purpose
Website of the France Bangladesh Journalists Association (FBJA). Brings French-Bangladeshi journalists in France together around professionalism, press freedom, training and solidarity; gives the association a public voice and a membership funnel.

## Positioning
Only France-based Bangladeshi journalist body: a lasting bridge between the French and Bangladeshi press, combining mutual aid, training and professional representation.

## Capabilities and Constraints
- Next.js 16 (App Router), Tailwind 4, shadcn/base-ui, next-intl (en/fr/bn), own admin (`/admin`) on Supabase.
- Pages: home, about (+ committee), members (directory + profiles), membership application, news + statements, events, gallery, training, resources, press, partners, contact.
- Locale routing under `src/app/[locale]`; copy in `src/messages/{en,fr,bn}.json`.
- Undecided: real news/statement content, real stats (founded, members, countries), real event/gallery content.

## Brand Commitments
Name: France Bangladesh Journalists Association (FBJA). Logo at `public/images/fbja-logo.png`.

## Evidence on Hand
- Real: executive committee members and photos (`public/images/members/`).
- Placeholder, must not be presented as fact: picsum.photos images, `src/lib/sampleData.ts`, stats, news/statement items, partner logos (FMM, France24, RFI) unconfirmed as real partnerships.

## Product Principles
- Credibility first: verifiable people and facts over decoration; never fabricate proof.
- Three languages are equal citizens, including Bengali script.
- One clear path to join; one clear path to reach the press desk.
- Serve the bridge between two press cultures, not one diaspora niche.
