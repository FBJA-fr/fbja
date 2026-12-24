import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPressItems } from "@/lib/content";
import type { Locale } from "@/lib/sampleData";

/** Press releases as a quiet ruled list beside the press desk's contact details. On the homepage (`linked`) the latest two link to the press room. */
export default async function PressBoard({ linked = false }: { linked?: boolean }) {
  const t = await getTranslations("home");
  const tf = await getTranslations("footer");
  const locale = (await getLocale()) as Locale;
  const pressItems = await getPressItems();
  const Title = linked ? "h3" : "h2";

  return (
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
      <ul className="divide-y divide-navy/15 self-start">
        {(linked ? pressItems.slice(0, 2) : pressItems).map((p) => {
          const item = (
            <>
              <span className="block text-sm font-semibold text-blue">
                {new Date(p.date).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" })}
              </span>
              <Title className="mt-1 text-xl font-bold leading-snug text-navy group-hover:underline">{p.title[locale]}</Title>
            </>
          );
          return (
            <li key={p.title.en}>
              {linked ? (
                <Link href="/press" className="group block py-4">
                  {item}
                </Link>
              ) : p.href ? (
                <a href={p.href} className="group block py-4">
                  {item}
                </a>
              ) : (
                <div className="py-4">{item}</div>
              )}
            </li>
          );
        })}
      </ul>
      <div className="panel p-6 text-navy sm:p-7">
        <Title className="text-xl font-bold">{t("pressDeskTitle")}</Title>
        <p className="mb-4 mt-2 text-ink/80">{t("pressDeskBody")}</p>
        <a
          href={`mailto:${tf("email")}`}
          className="wrap-break-word font-heading text-xl font-bold underline decoration-current/50 underline-offset-4 hover:decoration-current"
        >
          {tf("email")}
        </a>
        {!linked && <p className="mt-2 text-ink/80">{tf("address")}</p>}
      </div>
    </div>
  );
}
