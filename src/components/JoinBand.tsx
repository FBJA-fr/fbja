import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

/** Closing photo across the whole window with the invitation to join. */
export default function JoinBand() {
  const t = useTranslations("home");
  return (
    <section className="relative isolate flex min-h-[min(58svh,32rem)] items-end overflow-clip bg-navy-dark text-white">
      <Image src="/images/wide-sound-desk.jpg" alt="" fill sizes="100vw" className="settle -z-2 object-cover" />
      <div aria-hidden="true" className="photo-shade absolute inset-0 -z-1" />
      <div className="mx-auto w-full max-w-308 px-4 pb-10 pt-24 sm:pb-14">
        <h2 className="display">{t("joinTitle")}</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">{t("joinBody")}</p>
        <Link
          href="/membership"
          className="mt-8 inline-flex min-h-13 items-center rounded bg-red px-8 text-lg font-bold text-white transition-colors hover:bg-white hover:text-navy focus-visible:outline-white!"
        >
          {t("cta")}
        </Link>
      </div>
    </section>
  );
}
