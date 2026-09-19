import { useTranslations } from "next-intl";
import Image from "next/image";
import { partners } from "@/lib/sampleData";
import PageHead from "@/components/PageHead";
import SampleNote from "@/components/SampleNote";

const partnerLogos: Record<string, string> = {
  RFI: "/images/partner-rfi.svg",
  "France 24": "/images/partner-france24.svg",
  "France Médias Monde": "/images/partner-fmm.svg",
};

export default function PartnersPage() {
  const t = useTranslations("nav");

  return (
    <div>
      <PageHead title={t("partners")} />

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:pb-20">
        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3">
          {partners.map((p) => (
            <li key={p.name} className="laminate-flat flex h-32 flex-col items-center justify-center gap-2 px-4 text-center">
              {partnerLogos[p.name] && (
                <span className="relative h-10 w-32">
                  <Image src={partnerLogos[p.name]} alt="" fill sizes="128px" className="object-contain" />
                </span>
              )}
              <span className="font-heading text-lg font-semibold text-navy">{p.name}</span>
            </li>
          ))}
        </ul>
        <SampleNote />
      </div>
    </div>
  );
}
