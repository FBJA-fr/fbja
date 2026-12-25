import type { ReactNode } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

/** Rows of three stories inside the content column. */
export function Tiles({ children }: { children: ReactNode }) {
  return <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{children}</ul>;
}

type Props = {
  title: string;
  as?: "h2" | "h3";
  /** Small line under the text: topic and date, or level. */
  meta?: string;
  body?: string;
  href?: string;
  photo: string;
};

/** A story: photo, title and a few words, without a box. */
export function Tile({ title, as: Title = "h2", meta, body, href, photo }: Props) {
  const content = (
    <>
      <span className="reveal relative block aspect-3/2 overflow-hidden">
        <Image
          src={photo}
          alt=""
          fill
          sizes="(min-width: 1232px) 374px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-[scale] duration-700 ease-out motion-safe:group-hover:scale-103"
        />
      </span>
      <Title className={`mt-5 text-2xl leading-tight text-navy ${href ? "group-hover:underline group-hover:decoration-1" : ""}`}>{title}</Title>
      {body && <span className="mt-2 block text-ink/80">{body}</span>}
      {meta && <span className="mt-2 block text-sm text-ink/75">{meta}</span>}
    </>
  );
  return (
    <li>
      {href ? (
        <Link href={href} className="group block">
          {content}
        </Link>
      ) : (
        content
      )}
    </li>
  );
}
