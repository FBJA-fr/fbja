import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { navGroups, navLinks } from "@/lib/nav";

export default function Footer() {
  const t = useTranslations("nav");
  const tf = useTranslations("footer");
  const tOrg = useTranslations("org");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-white">
      <div className="mx-auto grid max-w-308 gap-10 px-4 py-12 md:grid-cols-[1.2fr_2fr]">
        <div>
          <Image src="/images/fbja-logo.png" alt="" width={220} height={79} className="h-12 w-auto" />
          <p className="mt-4 font-heading text-xl font-semibold">{tOrg("nameFull")}</p>
          <p className="mt-2 text-white/75">
            {tOrg("taglineLine1")}
            <span className="block">{tOrg("taglineLine2")}</span>
          </p>
          <p className="mt-4 text-white/75">{tf("address")}</p>
          <a href={`mailto:${tf("email")}`} className="mt-1 inline-block text-white/75 underline hover:text-white">
            {tf("email")}
          </a>
          <p className="mt-3 flex flex-wrap gap-x-6 font-semibold">
            {navLinks.map((l) => (
              <Link key={l.key} href={l.href} className="flex min-h-11 items-center underline">
                {t(l.key)}
              </Link>
            ))}
            <Link href="/membership" className="flex min-h-11 items-center underline">{t("membership")}</Link>
          </p>
        </div>

        <nav aria-label={tOrg("nameShort")} className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6">
          {navGroups.map((g) => (
            <div key={g.key}>
              <h2 className="text-lg font-bold">{t(g.key)}</h2>
              <ul className="mt-2">
                {g.links.map((l) => (
                  <li key={l.key}>
                    <Link
                      href={l.href}
                      className="flex min-h-10 items-center text-white/75 hover:text-white hover:underline"
                    >
                      {t(l.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-white/15 text-sm text-white/70">
        <div className="mx-auto flex max-w-308 flex-wrap justify-between gap-x-6 gap-y-1 py-4 pl-4 pr-24 min-[1400px]:pr-4">
          <p>
            © {year} {tOrg("nameShort")} — {tf("rights")}
          </p>
          <p>
            <span className="whitespace-nowrap">{tf("siret")}</span> · <span className="whitespace-nowrap">{tf("rna")}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
