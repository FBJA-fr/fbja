import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import PageHead from "@/components/PageHead";
import PressBoard from "@/components/PressBoard";
import { metadataFor, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("press");

export default function PressPage({ params }: LocaleParams) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("nav");
  const tp = useTranslations("press");

  return (
    <div>
      <PageHead title={t("press")} lead={tp("intro")} photo="/images/wide-microphone.jpg" />

      <div className="mx-auto max-w-308 px-4 py-10 sm:py-12">
        <PressBoard />
      </div>
    </div>
  );
}
