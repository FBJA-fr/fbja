// One home for every page: header panels, mobile menu and footer all read this list.
// Home is the logo, membership is the red button. /members stays out until it has content.
export const navGroups = [
  {
    key: "about",
    links: [
      { key: "aboutFbja", href: "/about" },
      { key: "committee", href: "/about/committee" },
      { key: "organisations", href: "/organisations" },
    ],
  },
  {
    key: "newsMedia",
    links: [
      { key: "news", href: "/news" },
      { key: "statements", href: "/news/statements" },
      { key: "gallery", href: "/gallery" },
    ],
  },
  {
    key: "activities",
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

/** Pages that open with a photo across the window, under the menu: PageHead with `photo`, and the homepage. */
export const photoPages = ["/", "/about", "/news", "/events", "/training", "/press", "/membership", "/contact"];

/** The nav link a path belongs to. The longest match wins: /news/statements/x is Statements, not News. */
export function currentHref(pathname: string): string | undefined {
  // Member profiles are opened from the committee page.
  const path = pathname.startsWith("/members/") ? "/about/committee" : pathname;
  return [...navGroups.flatMap((g) => g.links.map((l) => l.href as string)), ...navLinks.map((l) => l.href), "/membership"]
    .filter((href) => path === href || path.startsWith(`${href}/`))
    .sort((a, b) => b.length - a.length)[0];
}
