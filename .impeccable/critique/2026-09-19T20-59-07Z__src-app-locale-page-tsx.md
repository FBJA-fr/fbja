---
target: homepage
total_score: 14
max_score: 28
na_heuristics: 7,9,10
p0_count: 1
p1_count: 2
target_identity: "file:D:\\Websites\\FBJA\\src\\app\\[locale]\\page.tsx"
target_fingerprint: "sha256:9202c6305ef8589e155e66afa28a6865f3e78e42aa9da0d2dda82cbc4eb04ce5"
target_path: "D:\\Websites\\FBJA\\src\\app\\[locale]\\page.tsx"
timestamp: 2026-09-19T20-59-07Z
slug: src-app-locale-page-tsx
---
# Critique: homepage
Method: dual-agent (A + B; B had no browser). Score 14/28 (n/a: 7, 9, 10). Acceptable.
P0: placeholder content shown as fact (fake Live, unconfirmed partner logos, sample news).
P1: hero has no CTA (cta/ctaSecondary keys unused in HomeHero.tsx).
P1: dense triple-column newsroom, news duplicated (page.tsx L135, L159), ~25 blocks.
P2: no France-Bangladesh bridge concept; category-interchangeable news portal.
P2: a11y and trilingual gaps (alt="", no carousel pause/reduced-motion, 8px dots, 10px tags, h1 leading clips Bengali, hardcoded English tags).
Detector: 0 findings on TSX (CSS not scanned).
