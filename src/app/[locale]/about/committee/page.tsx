import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import TeamRow from "@/components/TeamRow";
import { ArrowRightIcon } from "@/components/icons";
import { metadataFor, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("committee");

export default function CommitteePage({ params }: LocaleParams) {
  setRequestLocale(use(params).locale);
  const ta = useTranslations("about");

  return (
    <div>
      <div>
        <TeamRow />
        <div className="mx-auto max-w-308 px-4 py-8 sm:py-10">
          <div className="flex">
            <Link
              href="/contact"
              className="group inline-flex min-h-12 items-center gap-2 rounded bg-red px-7 font-heading text-lg font-bold text-white transition-colors hover:bg-navy"
            >
              {ta("ctaContactTitle")}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
