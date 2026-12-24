---
name: FBJA
description: Plain, professional press-organisation site; white, navy, pale blue and red blocks, straight edges, whole photos.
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
    fontFamily: "Libre Franklin, Anek Bangla, Arial, sans-serif"
    fontWeight: 700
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

A plain press-organisation site, modelled on real ones: hero from the National Press Club of Australia, news from RSF, photo and colour blocks from CPJ, navigation bar from a reference the user supplied. The site is light: white pages with a soft blue glow at the top, everything inside the content column, pale panels, small type steps and room between sections. The homepage is the reference. Edge-to-edge panels, navy plates behind titles and giant numbers were tried and rejected as heavy. Themed looks ("Carte de Presse", "Métro Enamel", "Congress House") were rejected as unprofessional.

## Colors

- **Navy**: menu bar, titles and headings, main buttons, upcoming event dates.
- **Deep navy**: footer, menu bar once scrolled, homepage hero gradient.
- **Blue**: dates, roles, text links.
- **Mist**: the glow behind page openings; at 40% for panels; at 50% for the homepage team band.
- **Red**: join button, join blocks, submit buttons, the "Next event" tag, the current menu item. Nothing else.
- **Green**: focus ring on light surfaces. Focus is white on navy and red.

## Typography

Libre Franklin for everything; Anek Bangla takes over for Bengali characters, with taller leading. Mixed case only. Section headings are 30px, 36px from 640px, with -0.02em tracking.

## Layout

Content column is `max-w-308` with 16px gutters (1200px of content). Homepage sections use `py-10 sm:py-14`; inner pages end with `pb-10 sm:pb-14`. Panels sit 12px apart inside the column. Only the draggable committee row runs past it. One strong colour block per page at most (the red Join block).

## Shapes

Straight edges. Buttons, tags and small controls have a 4px radius, form fields 6px. Shadows only on things that float (dropdowns, the member dialog, scroll-to-top).

## Photos

Show the whole photo: keep the box close to the photo's own shape (16:9 for the group photo). Below 1024px a photo stacks above its text at full width. Portraits are transparent cut-outs standing at the bottom of their panel.

## Components

- **Primary button**: red with white bold text on light surfaces; white with navy text on navy and red.
- **PageHead**: navy title with the letterhead's two slanted bars, optional lead, no photo, over the glow. Articles, statements and member pages (`long`) have a smaller title without the bars.
- **Heading**: section title with smaller bars and a hairline running to an optional "view all".
- **Tiles / Tile**: row of 2 or 3 pale panels in the column. Centred text on top, then a photo (3:2) or pale characters (a day, "PDF", initials). Linked tiles shade blue and turn their photo grey on hover.
- **Homepage news**: the lead story large on the left, the others stacked beside it, photo on the right. Same panels and hover as Tile, text aligned left. The user asked to keep this arrangement instead of three equal tiles.
- **.panel**: flat pale block for forms, contact and legal details, member details.
- **Events** (`EventBoard`): the next event as a photo card with its date and countdown; the others as pale tiles with the day, paler once past. The sweep on hover is only on the homepage.
- **Press** (`PressBoard`): releases as a ruled list beside a pale press desk panel.
- **Navigation**: logo, About, News, Activities, Press Room, Contact, EN/বাংলা/FR toggle (current language white), red join button. From 768px a white masthead (large logo, tagline, and from 1024px the email) sits above a solid navy full-width strip; as the page scrolls that same logo shrinks straight down into the bar, the menu slides right to make room, and the strip becomes a floating deep navy pill (scroll-linked, in globals.css; instant with reduced motion). Logo, first menu label and join button sit on the edges of the content column; the pill overhangs it by 20px each side. The earlier translucent glass bar was rejected: it changed tint with every photo and nothing lined up. The open or current item is a white pill. A group opens a rounded white card with a photo and links with one-line descriptions, on hover, tap or keyboard. Three steps: from 1024px everything is in the bar; from 768px the links stay in the bar while language and join button move into a small menu card behind an icon button; below 768px everything is in the menu card, links as an accordion. From 1024px pages start underneath the bar; below that it has its own navy row. `src/lib/nav.ts` is the single list for header, mobile menu and footer; each page appears once.
- **Homepage statement**: only the latest one, centred. The word "Statement" sits between one red and one navy slanted bar, with thin red and navy lines that slide in on load and fade towards the edges, over a soft pale blue glow; the headline is the largest text on the page after the hero (`.ink-in`), then the date, a button and "view all". The thick letterhead bars were dropped as dated. Statements are not repeated in the news list. Rejected: navy block with the scanned letter, long text, several statements, a band attached to the hero, a pulsing dot.
- **News page**: topic pills (current one navy), one large story with the photo left and text right, then tiles in rows of three, ten stories a page, then page numbers (current one navy, gaps as an ellipsis). Topic and page live in the address. An article ends with three others, same topic first.
- **Committee portraits** (`MembersDirectory`): tall panels with cut-out portraits (`public/images/portraits/<slug>.webp`, 640x800, transparent, made from `public/images/members`; every head the same: hair at 45px, chin at 545px, face centred, so the row lines up), modelled on a video the user supplied. In colour by default; pointing shades the panel and turns the photo grey. Homepage: the first five, side by side, role and name appear on hover (always shown on touch), no dragging. "See the full committee" opens the committee page with the portraits travelling from the homepage into its row (view transition), after which the row shifts sideways and back to show it can be dragged. Committee page (`TeamRow`): no photo header; a large navy title on pale blue, then everyone in one draggable row, sized by window height so whole portraits fit on short screens, with a red "Drag" disc at the mouse and arrow buttons, names always shown. The biography popup (`MemberModal`) is the same shaded panel grown larger, with the text beside it. A member with a new photo needs a cut-out too.
- **Photo frames** (`.frame`): the site's own lively touch. As a photo scrolls in, the logo's red and navy bars sweep across it diagonally and uncover it. Section title bars slide in and their line draws out; event cards, portraits and short text columns rise one after another. Scrolling only starts these; each then plays at its own calm speed (about 1 to 2 seconds). Tying them to the scroll distance was rejected as too fast. A copy of a reference video (stepped section edges, a frozen photo with cards travelling over it) was rejected.
- **Hero slideshow**: four photos, 6s each, crossfade, thumbnails and a pause button; reduced motion shows the first only.

## Motion

Calm and short, defined once in globals.css. Hero photos zoom slowly; titles rise in on load; cards rise in as they scroll into view, plain text and list rows stay still; large photos settle to their real framing; menus and questions open smoothly; linked panels shade blue and their photo turns grey on hover. Only homepage event cards have `.sweep`: navy slides in from the left and the text turns white. Sliding everywhere was rejected as too much. No bouncing, spinning or typing effects. Everything is off with reduced motion, and content never depends on it.

## Do's and Don'ts

- Do open every inner page with PageHead.
- Don't put buttons in the homepage hero.
- Don't add curves, pills or decorative themes to page content. The navigation bar is the only pill-shaped element.
- Don't redraw the logo; use public/images/fbja-logo.png.
