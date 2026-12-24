// One home for every page: header panels, mobile menu and footer all read this list.
// Home is the logo, membership is the red button. /members stays out until it has content.
export const navGroups = [
  {
    key: "about",
    image: "/images/hero-v5.jpg",
    links: [
      { key: "aboutFbja", href: "/about" },
      { key: "committee", href: "/about/committee" },
      { key: "partners", href: "/partners" },
    ],
  },
  {
    key: "newsMedia",
    image: "/images/hero-press-1.jpg",
    links: [
      { key: "news", href: "/news" },
      { key: "statements", href: "/news/statements" },
      { key: "gallery", href: "/gallery" },
    ],
  },
  {
    key: "activities",
    image: "/images/news-workshop.jpg",
    links: [
      { key: "events", href: "/events" },
      { key: "training", href: "/training" },
      { key: "resources", href: "/resources" },
    ],
  },
] as const;

/** Single pages shown beside the groups. */
export const navLinks = [
  { key: "press", href: "/press" },
  { key: "contact", href: "/contact" },
] as const;

/** The nav link a path belongs to. The longest match wins: /news/statements/x is Statements, not News. */
export function currentHref(pathname: string): string | undefined {
  // Member profiles are opened from the committee page.
  const path = pathname.startsWith("/members/") ? "/about/committee" : pathname;
  return [...navGroups.flatMap((g) => g.links.map((l) => l.href as string)), ...navLinks.map((l) => l.href), "/membership"]
    .filter((href) => path === href || path.startsWith(`${href}/`))
    .sort((a, b) => b.length - a.length)[0];
}
