---
name: FBJA
description: Cinematic press-organisation site; wide photos edge to edge, large serif titles, white space, navy and red.
colors:
  navy: "#002060"
  navy-deep: "#001540"
  blue: "#2158b8"
  mist: "#dbe7fa"
  red: "#c8101c"
  green: "#006a4e"
  paper: "#ffffff"
  ink: "#14203a"
typography:
  display:
    fontFamily: "Newsreader, Noto Serif Bengali, Georgia, serif"
    fontWeight: 500
  body:
    fontFamily: "Libre Franklin, Anek Bangla, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  button: "4px"
  field: "6px"
  photo: "0"
---

# Design System: FBJA

## Overview

Cinematic: photos run across the whole window, titles are large and in a serif, and sections are clearly but not widely spaced. Modelled on charity: water and the Ford Foundation, chosen by the user from a list of real sites. The user approved the homepage, then the same for every page. Rejected before this: a centred logo with a split hero, themed looks ("Carte de Presse", "Métro Enamel", "Congress House"), pale boxes everywhere, slanted bars beside titles, a soft blue glow behind page openings.

## Colors

- **Navy**: menu labels, titles and headings, main buttons, upcoming event dates.
- **Deep navy**: footer, homepage hero gradient.
- **Blue**: dates, roles, text links.
- **Mist**: the glow behind page openings; at 40% for panels; at 50% for the homepage team band.
- **Red**: join button, join blocks, submit buttons, the "Next event" tag, the line under the current menu item, the filling of the back-to-top block. Nothing else.
- **Green**: focus ring on light surfaces. Focus is white on navy and red.

## Typography

Newsreader (variable, optical size on) for titles, names and large statements, weight 500, 600 for h3 and smaller; Libre Franklin for text, menus, dates and buttons. In Bengali, Noto Serif Bengali and Anek Bangla, with taller leading and no negative tracking. Mixed case only. Three large steps in globals.css: `.hero-title` (homepage), `.page-title` (page openings), `.display` (section titles, large sentences). No small label above a title.

## Layout

Text column is `max-w-308` with 16px gutters (1200px of content); wide photos and navy bands run edge to edge. Sections use `py-10 sm:py-14`, page bodies under a photo `py-10 sm:py-12`; the user found more than that, and rows with one half empty, "gaps". Fill both columns or use one. Lists are ruled lines, not boxes. Red is for buttons and the coming event only. Main pages (About, News, Events, Training, Press, Membership, Contact) open with a wide photo; lists and single items open with a large title on white.

Only phones (under 768px) get stacked, single-column lists; tablets get the computer layout, asked for by the user. The menu is the exception: its full bar needs 1024px.

## Shapes

Straight edges. Buttons, tags and small controls have a 4px radius, form fields 6px. Shadows only on things that float (dropdowns, the member dialog, scroll-to-top).

## Photos

Wide photos (`wide-*.jpg`, 2560px) fill the window with `.photo-shade` under any text. The group photo is always shown whole, at column width. Portraits are transparent cut-outs standing at the bottom of their panel. One per page opening, never the same on two; no recognisable stranger as the main subject (visitors would take them for a member) and no large brand name. Sources, all public domain or CC0 from Wikimedia Commons (File: names): wide-cameras (Secretary Blinken Participates In a MOU Signing Ceremony..., 52886870182), wide-studio-mic (Silver and black studio microphone condenser), wide-newspaper (Scribbling in a newspaper), wide-reader (Person reading a newspaper), wide-stage-mic (Microphone on a karaoke night), wide-film-gear (Filming essentials), wide-microphone (Ben Koorengevel 2017-03), wide-classic-camera (Dreaming in Film), wide-typewriter (Red typewriter on black), wide-sound-desk (Pentagon Press Briefing Room audio console), wide-seine (Sunset over the Seine River in 2016).

## Components

- **Primary button**: red with white bold text on light surfaces; white with navy text on navy and red.
- **PageHead**: with `photo`, a wide photo under the menu with the title and lead at the bottom left (list the page in `photoPages` in nav.ts so the bar lies clear on it); without, a navy title on white. Articles and statements (`long`) use the `.display` size.
- **Heading**: section title in `.display`, "view all" at the end of the line.
- **Tiles / Tile**: stories in rows of three: photo, title, a few words, then topic and date. No box; the photo grows slightly on hover and the title is underlined.
- **Ruled lists**: statements (date, large headline, small picture of the signed letter), resources, organisations, events and press releases.
- **Organisations** (`OrganisationRow`, `src/lib/organisations.ts`): replaced the partners. Ruled rows with the logo in a thin frame on the left (light logos on navy, the name where there is none), then name, full name and a few words; the whole row opens the organisation's website in a new tab. Its page has France, Bangladesh and Global, two columns. The homepage shows the first six of each as cards (`OrganisationCard`) on deep navy, before the press releases.
- **Gallery**: one Tile per event folder (first photo, name, place and date, number of photos), asked for by the user instead of all photos together. A folder opens its own page: one wide photo, then two beside each other, and again, without captions.
- **Homepage news**: on tablets and computers one photo fills the left half of the window and the three stories stand on the right; elsewhere the lead story is large and the others follow; photo, title, date, no box. Not three equal tiles.
- **Forms**: on white, no box; labels always visible.
- **Events** (`EventBoard`): on the homepage the next event fills the window with its photo and a very large date; on the events page its photo stands beside its title, date and countdown. The others are ruled lines with a large day, title and place. An event without a photo of its own shows news-workshop.jpg.
- **Press** (`PressBoard`): releases as ruled rows with date, title and arrow, the newest one large, beside a navy panel with the press desk contact; on the homepage the latest four, with the microphone photo in the panel.
- **Navigation**: one white bar, after a reference the user supplied: large logo on the left (white suits its white plate), About, News, Activities, Press Room, Contact in the middle, then EN/বাংলা/FR as plain text (current language underlined) and the red join button with the slant of the logo's blocks. 104px tall from 1280px, 96px from 768px, 72px below; once the page scrolls it slims to 64px with a smaller logo and a shadow, and its place in the page keeps the full height so nothing jumps. A red line at the bottom of the bar marks the open or current item and draws out on hover. A group opens a small white panel right under its label, links with one-line descriptions, on hover, tap or keyboard. On the homepage the bar lies clear over the photo with white text, and turns white as soon as the page scrolls or a menu opens (`data-clear`, `in-data-clear:`). Three steps: from 768px everything is in the bar; from 768px language and join button move into a small panel behind an icon button; below 768px everything is in a full-width panel, links as an accordion. `src/lib/nav.ts` is the single list for header, mobile menu and footer. Rejected: a white masthead above a navy bar, a translucent glass bar, pills, a floating bar a wide photo menu, and a centred logo with the menu below it.
- **Homepage statement**: only the latest one, in its own section right after the hero (the user asked for it to leave the photo): the headline in `.display` with "Statement" and the date on the left, the opening lines with a navy button on the right. Recent news follows, then the Paris photo, the events, and "What we do" with the mission text above its cards. Statements are not repeated in the news list. Rejected: on the hero photo, navy block with the scanned letter, long text, several statements, a pulsing dot.
- **News page**: topics as text (current one underlined in red), one large story with the photo left and text right, then tiles in rows of three, ten stories a page, then page numbers (current one navy, gaps as an ellipsis). Topic and page live in the address. An article ends with three others, same topic first.
- **Committee portraits** (`MembersDirectory`): tall panels with cut-out portraits (`public/images/portraits/<slug>.webp`, 640x800, transparent, made from `public/images/members`; every head the same: hair at 45px, chin at 545px, face centred, so the row lines up), modelled on a video the user supplied. In colour by default; pointing shades the panel and turns the photo grey. Homepage: everyone, in a row moved by scrolling the page, role and name always shown, no dragging. "See the full committee" opens the committee page with the portraits travelling from the homepage into its row (view transition), after which the row shifts sideways and back to show it can be dragged. Committee page (`TeamRow`): no photo header; a large navy title on pale blue, then everyone in one draggable row, sized by window height so whole portraits fit on short screens, with a red "Drag" disc at the mouse and arrow buttons, names always shown. The biography popup (`MemberModal`) is the same shaded panel grown larger, with the text beside it. A member with a new photo needs a cut-out too.
- **Scroll effects on the homepage** (all in globals.css, CSS only; chosen by the user from real examples): the statement headline fills with navy line by line (`.ink-in`; the user asked to keep it); the news hold still while the large photo changes with the story being read, its title dark and the line above it filling (`.swap`, from 768px); the photo of the next event grows from a card to the whole window, its text turning from navy to white exactly where the photo passes (`.unfold`); the organisations hold still while their three columns slide, the middle one the other way (`.wall`, from 768px; rows to swipe below it); other photos open to their full frame and settle as they scroll in (`.reveal`, from 768px, also on news, events and gallery; on phones photos just move with the page, asked for by the user; it replaced a wipe from left to right, which the user found not premium); the photo of Paris holds still while the vision sentence lights up word by word (`.still`); "What we do" is five cards, half text, half photo, each sliding over the one before (`.stack`); the team section holds still while the whole committee moves sideways (`.sideways`, from 768px; swiped below it). A held section stays where it is while the next one slides over it, so the page reads as one movement; the user found sections that let go and scroll away "detached". Nothing on the homepage fades on its own clock: everything follows the scroll position, and `SmoothScroll` (Lenis) turns wheel steps into a glide on every page (touch keeps its own). On short windows, with reduced motion or without scroll timelines, the page simply scrolls.
- **Back to top** (`ScrollToTop`): a navy block with the slant of the logo's blocks and a long arrow; red rises in it as the page is read. Below 768px it shows only while scrolling back up and at the end of the page, so it never covers what is being read. Rejected: the usual rounded square with a small chevron.
- **JoinBand**: closing wide photo with the invitation and the red join button, on the homepage and About.
- **Homepage hero** (`HomeHero`, `HeroSlides`): the signing of the Marseille Charter first (asked for by the user; the whole group visible on computers, faces above the title; on phones the photos sit 16% higher for that), then press production photos (cameras, microphones), across the whole window, under the menu, up to 66rem tall. Navy shading at the top and bottom keeps the menu and text readable. The association's name is large at the bottom left, with one sentence. 6s each, crossfade, one short line per photo and a pause button at the bottom right; reduced motion shows the first only. Photos should be at least 2400px wide. Rejected: text beside a photo in two halves.

## Motion

Calm and short, defined once in globals.css. Hero photos zoom slowly; titles rise in on load; portraits rise in as they scroll into view, photos open, the homepage event rows rise, other text and list rows stay still; large photos settle to their real framing; menus and questions open smoothly; linked panels shade blue and their photo turns grey on hover. No bouncing, spinning or typing effects. Everything is off with reduced motion, and content never depends on it.

## Do's and Don'ts

- Do open every inner page with PageHead.
- Don't use one wide photo twice on a page.
- Don't put buttons in the homepage hero.
- Don't add curves, pills or decorative themes to page content or the navigation.
- Don't redraw the logo; use public/images/fbja-logo.png.
