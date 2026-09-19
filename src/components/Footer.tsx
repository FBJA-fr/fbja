import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { navItems } from "@/lib/nav";

export default function Footer() {
  const t = useTranslations("nav");
  const tf = useTranslations("footer");
  const tOrg = useTranslations("org");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-navy-dark text-white">
      <span className="bridge-stripe" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image src="/images/fbja-logo.png" alt="" width={220} height={76} className="h-12 w-auto" />
          <p className="mt-4 font-heading text-xl font-semibold">{tOrg("nameFull")}</p>
          <p className="mt-3 text-white/75">{tf("address")}</p>
          <a href={`mailto:${tf("email")}`} className="mt-1 inline-block text-white/75 underline hover:text-white">
            {tf("email")}
          </a>
        </div>

        <nav aria-label={tOrg("nameShort")}>
          <ul className="grid grid-cols-2 gap-x-6">
            {navItems
              .filter((item) => item.key !== "home")
              .map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="flex min-h-9 items-center text-white/75 hover:text-white hover:underline"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <div className="space-y-1 text-white/75 tabular-nums">
          <p>{tf("siret")}</p>
          <p>{tf("rna")}</p>
        </div>
      </div>

      <div className="border-t border-white/15 py-4 text-center text-sm text-white/65">
        © {year} {tOrg("nameShort")} — {tf("rights")}
      </div>
    </footer>
  );
}
