import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import PageHead from "@/components/PageHead";
import MembersDirectory from "@/components/MembersDirectory";
import { ArrowRightIcon } from "@/components/icons";

export default function CommitteePage() {
  const t = useTranslations("nav");
  const ta = useTranslations("about");

  return (
    <div>
      <PageHead title={t("committee")} lead={ta("intro")} />

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:pb-20">
        <MembersDirectory />

        <div className="mt-12 flex">
          <Link
            href="/contact"
            className="caps group inline-flex min-h-12 items-center gap-2 rounded-md bg-red px-7 font-heading text-lg font-bold text-white transition-colors hover:bg-navy"
          >
            {ta("ctaContactTitle")}
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
