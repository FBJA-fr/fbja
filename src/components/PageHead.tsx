import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/JsonLd";
import { siteUrl } from "@/lib/seo";

type Props = {
  title: string;
  lead?: string;
  back?: { href: string; label: string };
  /** Sentence-length titles (articles, statements) are set smaller. */
  long?: boolean;
};

/** Page opening: navy title with the letterhead's two slanted bars, over a soft blue glow. */
export default async function PageHead({ title, lead, back, long = false }: Props) {
  const home = `${siteUrl}/${await getLocale()}`;
  return (
    <header className="pale-top mx-auto max-w-308 px-4 pb-7 pt-8 sm:pb-9 sm:pt-10 lg:pt-28">
      {back && (
        <JsonLd
          data={{
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "FBJA", item: home },
              { "@type": "ListItem", position: 2, name: back.label, item: `${home}${back.href}` },
              { "@type": "ListItem", position: 3, name: title },
            ],
          }}
        />
      )}
      {back && (
        <Link
          href={back.href}
          className="mb-2 inline-flex min-h-11 items-center gap-2 font-semibold text-blue underline decoration-blue/40 hover:decoration-blue"
        >
          <span aria-hidden="true">←</span> {back.label}
        </Link>
      )}
      <h1
        className={`rise flex items-center gap-4 font-bold leading-tight text-navy sm:gap-5 ${
          long ? "max-w-4xl text-3xl tracking-[-0.02em] sm:text-4xl" : "text-4xl tracking-[-0.025em] sm:text-5xl"
        }`}
      >
        {!long && (
          <span aria-hidden="true" className="flex shrink-0 -skew-x-[20deg] gap-1.5">
            <span className="h-9 w-2 bg-red sm:h-11" />
            <span className="h-9 w-2 bg-navy sm:h-11" />
          </span>
        )}
        {title}
      </h1>
      {lead && <p className="rise rise-late mt-3 max-w-2xl text-lg leading-relaxed text-ink/85">{lead}</p>}
    </header>
  );
}
