import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import PageHead from "@/components/PageHead";

export default function MembersPage() {
  const tNav = useTranslations("nav");
  const tp = useTranslations("placeholder");

  return (
    <div>
      <PageHead title={tNav("members")} />

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:pb-20">
        <div className="laminate-flat flex flex-col items-start gap-5 p-6 sm:p-9">
          <p className="text-lg text-ink/80">{tp("comingSoon")}</p>
          <Link
            href="/about/committee"
            className="caps inline-flex min-h-12 items-center rounded-md border-2 border-navy px-6 font-heading text-lg font-bold text-navy transition-colors hover:bg-navy hover:text-white"
          >
            {tNav("committee")}
          </Link>
        </div>
      </div>
    </div>
  );
}
