import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import PageHead from "@/components/PageHead";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <div>
      <PageHead title={t("title")} lead={t("body")} />
      <div className="mx-auto max-w-308 px-4 pb-10 sm:pb-14">
        <Link href="/" className="inline-flex min-h-12 items-center rounded bg-navy px-7 font-bold text-white transition-colors hover:bg-red">
          {t("home")}
        </Link>
      </div>
    </div>
  );
}
