import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import TeamRow from "@/components/TeamRow";
import { ArrowRightIcon } from "@/components/icons";

export default function CommitteePage() {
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
