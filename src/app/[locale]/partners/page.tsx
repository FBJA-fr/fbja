import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { partners } from "@/lib/sampleData";
import { Tile, Tiles } from "@/components/Tile";
import PageHead from "@/components/PageHead";
import { metadataFor, type LocaleParams } from "@/lib/seo";

export const generateMetadata = metadataFor("partners");

const partnerLogos: Record<string, string> = {
  RFI: "/images/partner-rfi.svg",
  "France 24": "/images/partner-france24.svg",
  "France Médias Monde": "/images/partner-fmm.svg",
};

const acronym = (name: string) =>
  name.includes(" ") ? name.split(" ").map((w) => w[0].toUpperCase()).join("") : name;

export default function PartnersPage({ params }: LocaleParams) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("nav");

  return (
    <div>
      <PageHead title={t("partners")} />

      <Tiles cols={3}>
        {partners.map((p) => (
          <Tile key={p.name} title={p.name} glyph={partnerLogos[p.name] ? undefined : acronym(p.name)}>
            {partnerLogos[p.name] && (
              <span className="relative mx-auto mb-8 mt-auto block h-24 w-56 max-w-[70%] lg:mt-16 lg:h-32">
                <Image src={partnerLogos[p.name]} alt="" fill sizes="224px" className="object-contain" />
              </span>
            )}
          </Tile>
        ))}
      </Tiles>
    </div>
  );
}
