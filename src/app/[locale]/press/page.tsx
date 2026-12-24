import { useTranslations } from "next-intl";
import PageHead from "@/components/PageHead";
import PressBoard from "@/components/PressBoard";

export default function PressPage() {
  const t = useTranslations("nav");
  const tp = useTranslations("press");

  return (
    <div>
      <PageHead title={t("press")} lead={tp("intro")} />

      <div className="mx-auto max-w-308 px-4 pb-10 sm:pb-14">
        <PressBoard />
      </div>
    </div>
  );
}
