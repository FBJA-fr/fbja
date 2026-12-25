import { use } from "react";
import { useTranslations } from "next-intl";
import { getLocale, setRequestLocale } from "next-intl/server";
import EventBoard from "@/components/EventBoard";
import JoinBand from "@/components/JoinBand";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { getEvents } from "@/lib/content";
import { metadataFor, organization, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("events");

export default function EventsPage({ params }: LocaleParams) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("nav");

  return (
    <div>
      <PageHead title={t("events")} photo="/images/wide-stage-mic.jpg" />

      <div className="mx-auto max-w-308 px-4 py-10 sm:py-12">
        <EventBoard />
        <EventData />
      </div>

      <JoinBand />
    </div>
  );
}

/** The coming events, for search engines; not the samples, which have no id. */
async function EventData() {
  const locale = (await getLocale()) as "fr" | "en" | "bn";
  const today = new Date().toISOString().slice(0, 10);
  return (await getEvents())
    .filter((e) => e.id && e.location && e.startDate >= today)
    .map((e) => (
      <JsonLd
        key={e.id}
        data={{
          "@type": "Event",
          name: e.title[locale],
          startDate: e.startDate,
          location: { "@type": "Place", name: e.location, address: e.location },
          organizer: organization,
        }}
      />
    ));
}
