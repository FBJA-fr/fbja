import { useTranslations } from "next-intl";
import HeroSlides from "@/components/HeroSlides";

/** Homepage opening: photos across the whole window, under the menu, with the association's name at the bottom. */
export default function HomeHero({ slides }: { slides: string[] }) {
  const t = useTranslations("home");

  return (
    <section className="relative flex min-h-[min(100svh,66rem)] flex-col justify-end overflow-clip bg-navy-dark pt-28 text-white">
      {/* First in the DOM so the text reads before the slideshow controls. */}
      <div className="relative z-4 mx-auto w-full max-w-308 px-4 pb-6 md:pb-20">
        <h1 className="rise hero-title max-w-[64rem]">{t("heroTitle")}</h1>
        <p className="rise rise-late mt-5 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">{t("heroSubtitle")}</p>
      </div>
      <HeroSlides slides={slides} />
    </section>
  );
}
