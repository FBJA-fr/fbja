import type { ReactNode } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

const columns = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
};

/** Row of tiles inside the content column, the layout every list on the inner pages shares. */
export function Tiles({ cols, children }: { cols: keyof typeof columns; children: ReactNode }) {
  return <ul className={`mx-auto grid max-w-308 gap-3 px-4 pb-10 sm:pb-14 ${columns[cols]}`}>{children}</ul>;
}

type Props = {
  title: string;
  as?: "h2" | "h3";
  kicker?: string;
  body?: string;
  href?: string;
  /** What stands at the bottom, as the portraits do in the committee: a photo, large pale characters, or anything else. */
  photo?: string;
  glyph?: string;
  children?: ReactNode;
  sizes?: string;
};

/** Pale panel in the committee style: text centred at the top, picture standing at the bottom. Shades on hover when it links. */
export function Tile({ title, as: Title = "h2", kicker, body, href, photo, glyph, children, sizes = "(min-width: 768px) 33vw, 100vw" }: Props) {
  const content = (
    <>
      <span className="block px-5 pb-6 pt-6">
        {kicker && <span className="block text-sm font-semibold leading-snug text-blue">{kicker}</span>}
        <Title className="mx-auto mt-1.5 max-w-md text-xl font-bold leading-tight tracking-[-0.01em] text-balance">{title}</Title>
        {body && <span className="mx-auto mt-2 block max-w-sm text-ink/80">{body}</span>}
      </span>
      {photo && (
        <span className="frame relative mt-auto block aspect-3/2 w-full overflow-hidden">
          <Image src={photo} alt="" fill sizes={sizes} className="object-cover" />
        </span>
      )}
      {glyph && (
        <span aria-hidden="true" className="mt-auto block pb-7 pt-4 font-heading text-6xl font-bold leading-none tracking-[-0.04em] text-navy/25 lg:pt-8">
          {glyph}
        </span>
      )}
      {children}
    </>
  );
  const className = "tile flex h-full flex-col bg-mist/40 text-center text-navy";
  return (
    <li>
      {href ? (
        <Link href={href} className={`${className} focus-visible:-outline-offset-4!`}>
          {content}
        </Link>
      ) : (
        <div className={className}>{content}</div>
      )}
    </li>
  );
}
