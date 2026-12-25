import Image from "next/image";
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
  /** Photo across the window, under the menu; list the page in `photoPages` too. */
  photo?: string;
};

/** Page opening: a large serif title, over a wide photo or on white. */
export default async function PageHead({ title, lead, back, long = false, photo }: Props) {
  const home = `${siteUrl}/${await getLocale()}`;
  if (photo) {
    return (
      <header className="relative isolate flex min-h-[min(60svh,36rem)] items-end overflow-clip bg-navy-dark text-white">
        <Image src={photo} alt="" fill preload sizes="100vw" className="head-photo -z-2 object-cover" />
        <div aria-hidden="true" className="photo-shade absolute inset-0 -z-1" />
        <div className="mx-auto w-full max-w-308 px-4 pb-8 pt-28 sm:pb-12">
          <h1 className="rise page-title">{title}</h1>
          {lead && <p className="rise rise-late mt-4 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">{lead}</p>}
        </div>
      </header>
    );
  }
  return (
    <header className="mx-auto max-w-308 px-4 pb-8 pt-8 sm:pb-10 sm:pt-12">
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
          className="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-blue underline decoration-blue/40 hover:decoration-blue"
        >
          <span aria-hidden="true">←</span> {back.label}
        </Link>
      )}
      <h1 className={`rise text-navy ${long ? "display max-w-4xl" : "page-title"}`}>{title}</h1>
      {lead && <p className="rise rise-late mt-4 max-w-2xl text-lg leading-relaxed text-ink/85">{lead}</p>}
    </header>
  );
}
