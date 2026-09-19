import { useTranslations } from "next-intl";

/** Honest label for pages still showing sample items instead of published content. */
export default function SampleNote() {
  const t = useTranslations("home");
  return <p className="mt-6 text-sm text-ink/70">{t("sampleNote")}</p>;
}
