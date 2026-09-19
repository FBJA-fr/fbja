---
name: FBJA
description: A press credential for a Paris-Dhaka journalists' association; cool laminate, navy band, bridge stripe.
colors:
  navy: "#0b2545"
  navy-deep: "#071a33"
  press-red: "#a32433"
  bridge-red: "#c8202f"
  bangladesh-green: "#006a4e"
  laminate-ground: "#e7edf3"
  card-paper: "#f6f9fc"
  ink: "#0c1a2c"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial, Helvetica, sans-serif"
    fontSize: "clamp(2.75rem, 7.2vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow Condensed, Arial, Helvetica, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Barlow Condensed, Arial, Helvetica, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "Barlow, Arial, Helvetica, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Barlow Condensed, Arial, Helvetica, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    letterSpacing: "0.04em"
rounded:
  control: "6px"
  card: "14px"
  photo-frame: "3px"
spacing:
  page-gutter: "16px"
  card-pad: "32px"
  stack: "24px"
components:
  button-primary:
    backgroundColor: "{colors.press-red}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.navy}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.navy}"
    textColor: "#ffffff"
  button-nav-cta:
    backgroundColor: "{colors.navy}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-nav-cta-hover:
    backgroundColor: "{colors.press-red}"
  card-flat:
    backgroundColor: "{colors.card-paper}"
    rounded: "{rounded.card}"
  page-head:
    backgroundColor: "{colors.navy}"
    textColor: "#ffffff"
    rounded: "{rounded.card}"
  field-input:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "48px"
  nav-bar:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.navy}"
    height: "44px"
  footer:
    backgroundColor: "{colors.navy-deep}"
    textColor: "#ffffff"
---

# Design System: FBJA

## Overview

**Creative North Star: "Carte de Presse"**

The site is a credential. Every surface should read as an issued, verifiable document: a name, a seat, a legal number, faces that vouch. It is a cool laminate card on a cool laminate ground, with a navy band, fine security line-work, and a four-colour seam that ties Paris to Dhaka.

Density is calm and ordered. Identity data is set like card fields (small label, condensed value) rather than marketing copy. Emphasis is rationed: the full credential treatment (navy band, stripe, guilloche) marks the structural moments, and everything else is a quiet flat card or a ruled list. The system should be recognizable with all copy removed.

**Key Characteristics:**
- Navy band, paper body, guilloche line pattern, bridge stripe seam, on structural pieces only.
- Condensed display over a humane grotesque body; giant caps for page titles only.
- Fielded identity data (dl rows, framed ID portraits, the official logo) as the signature.
- Lists are ruled rows inside one flat panel, not card grids.
- Trilingual (EN/FR/BN); Bengali switches to Noto Sans Bengali with taller leading and no forced caps.

## Colors

Cool blue-grey laminate with a navy anchor and two flag reds/greens used as small, deliberate marks.

### Primary
- **Passport Navy** (navy): page-header and hero band, headings, nav CTA, secondary outline, selection, scrollbar, guilloche-dark.
- **Credential Red** (press-red): the in-content primary action fill, active nav underline, hero tagline accent, nav CTA hover.

### Secondary
- **Bangladesh Green** (bangladesh-green): focus ring, green guilloche arc, stripe segment.
- **Bridge Red** (bridge-red): stripe segments only.

### Neutral
- **Laminate Ground** (laminate-ground): page background.
- **Card Paper** (card-paper): flat cards, sticky header, action strip.
- **Night Ink** (ink): body text (often at 80% opacity), field text.
- **Deep Navy** (navy-deep): footer.

### Named Rules
**The Small Flag Rule.** Red and green appear as marks (stripe, primary button, focus), never as large fills. Navy carries the mass.
**The Single Action Rule.** Red fill is reserved for the in-content primary action (join); the nav CTA and all secondary actions are navy.

## Typography

**Display Font:** Barlow Condensed (Arial fallback), weights 500-800
**Body Font:** Barlow (Arial fallback), weights 400-700
**Bengali:** Noto Sans Bengali replaces both under `lang=bn`.

**Character:** Condensed, tight display like a printed card; plain readable body.

### Hierarchy
- **Display** (800, clamp 2.75rem-5.5rem, 0.92, uppercase): homepage h1 and mission title (2.25-3rem). Bengali hero caps to clamp 2rem-3.75rem.
- **Page title** (800, 2.25rem, 3.75rem from sm, uppercase): PageHead h1. Long titles (articles, statements) use 700, 1.875-3rem, sentence case.
- **Headline** (700, 1.5-1.875rem, sentence case): every section heading.
- **Title** (600, 1.125rem, snug): field values, row titles.
- **Body** (400, 1.0625rem, 1.55; Bengali 1.75): paragraphs, lead max ~42rem.
- **Label** (600-700, 0.95rem, +0.04em, uppercase): buttons and nav; field keys are 0.875rem semibold navy at 75%.

### Named Rules
**The Caps Are Rationed Rule.** Uppercase display is for page titles, the hero and the mission title. Section headings are sentence case.
**The No Forced Caps in Bengali Rule.** `.caps` becomes normal case and zero tracking in `bn`.

## Layout

Single centered column, max width 72rem (`max-w-6xl`), 16px page gutters. Every inner page opens with the PageHead card; the homepage opens with the hero card, split 1.35fr / 1fr at 1024px and up, stacking below. Spacing rhythm is 8/12/16/24/32px inside cards, ~56px between sections. News, statements, events and training are ruled rows (1px navy at 15%) inside one flat panel; news carries one lead story. Committee and homepage team are equal-size framed portraits with no lead card. Touch targets are at least 44px (nav) and 48px (actions, fields).

## Elevation & Depth

Layered soft shadows on cards, tonal contrast elsewhere. Photos do not zoom on hover.

### Shadow Vocabulary
- **Laminate** (`inset 0 1px 0 rgb(255 255 255/.85), 0 1px 2px rgb(11 37 69/.14), 0 18px 32px -16px rgb(11 37 69/.38)`): panels with band, mission and dark panels, image tiles.
- **Laminate flat** (`0 1px 2px rgb(11 37 69/.12), 0 6px 14px -8px rgb(11 37 69/.28)`): the default secondary surface, on card paper.
- **Laminate hero** (four-layer, to `0 44px 64px -28px rgb(11 37 69/.5)`): the hero and the PageHead card.
- **Header hairline** (`0 1px 2px rgb(11 37 69/.12)`).

### Named Rules
**The Navy Shadow Rule.** Shadows are tinted navy, always soft and offset downward; never black, never hard-offset.
**The Flat Default Rule.** New secondary surfaces are flat cards. Full guilloche is reserved for the hero, the page header body, mission panels and dark panels.

## Shapes

Small laminate corners: 14px on cards, 6px on buttons and fields, 3px on ID photo frames (5px white mat with 1px navy hairline). The bridge stripe (6px tall, four segments: navy, red, green, red) is a structural seam: under the header and in nav dropdowns, under the PageHead and hero bands, on mission and press-desk panels, on contact, and above the footer. It does not appear on list cards. A guilloche radial-line pattern textures paper and navy surfaces.

## Components

### Buttons
- **Shape:** 6px radius, min height 48px, condensed uppercase.
- **Primary:** Credential Red fill, white text, 28px horizontal padding; hover to navy. In-content only.
- **Secondary:** 2px navy outline, navy text; hover fills navy with white text.
- **Nav CTA:** navy fill, white text, 44px high; hover to red.

### Page Header (signature)
Laminate-hero card: navy band with the title, bridge stripe, guilloche body with an optional lead paragraph and back link. Opens every inner page.

### Hero Card
Navy band with name and association number, bridge stripe, guilloche body with display h1, the three official names as a `dl`, seat and languages, and the official FBJA logo in the right column (never redrawn), then a paper action strip. Entrance is a 0.9s rise with one glare sweep.

### Cards / Containers
Flat card (14px, card paper, flat shadow, no stripe) is the default. Team members are `.id-frame` portraits, equal size. Lists are divided rows inside one flat panel.

### Inputs / Fields
Field component: always-visible label above (0.875rem semibold navy), white control, 6px radius, 1px navy border at 40% (full on hover/focus), 48px minimum height.

### Navigation
Sticky paper bar with logo, condensed uppercase links in navy at 70% (100% on hover), active link marked by a 3px red inset underline. Dropdowns are paper panels with a bridge stripe top. Below 1024px a Menu button opens a full-width list. Bridge stripe closes the header.

### Footer
Deep navy with bridge stripe on top; logo, address, email, links and legal identifiers (SIRET, RNA) in white at 75%.

### Sample Note
A small ink-70% line that labels placeholder content as sample data.

## Do's and Don'ts

### Do:
- **Do** open every inner page with PageHead.
- **Do** use flat cards or ruled rows for secondary content; keep guilloche and stripe for structural pieces.
- **Do** present identity facts as label/value fields, and use Field for every form input.
- **Do** keep focus as a 2px green outline with 3px offset.
- **Do** label sample content with SampleNote.
- **Do** respect reduced motion (reveal and card animations turn off).

### Don't:
- **Don't** use red as a large fill, in the nav, or for secondary actions.
- **Don't** redraw the FBJA logo; use public/images/fbja-logo.png.
- **Don't** set section headings in giant caps or put the stripe on list cards.
- **Don't** revert to a news-portal layout of hero, event tiles, and three-column desk.
