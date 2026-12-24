import { useTranslations } from "next-intl";
import EventBoard from "@/components/EventBoard";
import PageHead from "@/components/PageHead";

export default function EventsPage() {
  const t = useTranslations("nav");

  return (
    <div>
      <PageHead title={t("events")} />

      <div className="mx-auto max-w-308 px-4 pb-10 sm:pb-14">
        <EventBoard />
      </div>
    </div>
  );
}
