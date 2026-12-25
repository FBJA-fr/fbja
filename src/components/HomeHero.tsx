import { useTranslations } from "next-intl";
import HeroSlides from "@/components/HeroSlides";

export default function HomeHero({ slides }: { slides: string[] }) {
  const t = useTranslations("home");

  return (
    <section className="relative flex flex-col overflow-hidden bg-navy-dark text-white">
      {/* First in the DOM so the text reads before the slideshow controls. */}
      <div className="pointer-events-none relative z-4 mx-auto flex w-full max-w-308 flex-col justify-end px-4 py-8 lg:min-h-[clamp(30rem,100svh-7.5rem,max(38rem,46vw))] lg:py-16">
        <h1 className="rise hero-title font-bold tracking-[-0.025em] lg:max-w-[46rem]">{t("heroTitle")}</h1>
        <p className="rise rise-late mt-5 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">{t("heroSubtitle")}</p>
      </div>
      <HeroSlides slides={slides} />
    </section>
  );
}
