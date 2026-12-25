import type { Metadata } from "next";
import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import PageHead from "@/components/PageHead";
import type { LocaleParams } from "@/lib/seo";

export const metadata: Metadata = { robots: { index: false } }; // nothing to find here until the directory opens

export default function MembersPage({ params }: LocaleParams) {
  setRequestLocale(use(params).locale);
  const tNav = useTranslations("nav");
  const tp = useTranslations("placeholder");

  return (
    <div>
      <PageHead title={tNav("members")} />

      <div className="mx-auto max-w-308 px-4 pb-10 sm:pb-14">
        <div className="panel flex flex-col items-start gap-5 p-6 sm:p-9">
          <p className="text-lg text-ink/80">{tp("comingSoon")}</p>
          <Link
            href="/about/committee"
            className="inline-flex min-h-12 items-center rounded border-2 border-navy px-6 font-heading text-lg font-bold text-navy transition-colors hover:bg-navy hover:text-white"
          >
            {tNav("committee")}
          </Link>
        </div>
      </div>
    </div>
  );
}
