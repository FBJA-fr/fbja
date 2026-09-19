import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { newsItems, type Locale } from "@/lib/sampleData";
import PageHead from "@/components/PageHead";

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const item = newsItems.find((n) => n.slug === slug);
  if (!item) notFound();

  const t = await getTranslations({ locale, namespace: "nav" });
  const th = await getTranslations({ locale, namespace: "home" });
  const loc = locale as Locale;
  const others = newsItems.filter((n) => n.slug !== slug);
  const date = new Date(item.date).toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric" });

  return (
    <div>
      <PageHead title={item.title[loc]} lead={date} back={{ href: "/news", label: t("news") }} long />

      <div className="mx-auto grid max-w-6xl gap-5 px-4 pb-16 sm:pb-20 lg:grid-cols-3 lg:items-start">
        <article className="laminate-flat overflow-hidden lg:col-span-2">
          <div className="relative aspect-video w-full overflow-hidden bg-navy/10">
            <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
          </div>
          <div className="max-w-prose space-y-5 p-6 text-lg leading-relaxed text-ink/85 sm:p-9">
            {(item.body ? item.body[loc] : item.excerpt[loc]).split("\n\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </article>

        <aside className="laminate-flat p-6">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl text-navy">{t("news")}</h2>
          <ul className="mt-3 divide-y divide-navy/15">
            {others.map((n) => (
              <li key={n.slug}>
                <Link href={`/news/${n.slug}`} className="group block py-4">
                  <span className="block text-sm font-semibold tabular-nums text-red">
                    {new Date(n.date).toLocaleDateString(loc, { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                  <span className="mt-1 block font-heading text-xl font-semibold leading-snug text-navy group-hover:underline">
                    {n.title[loc]}
                  </span>
                  <span className="mt-1 block text-sm text-ink/70">{th("readMore")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
