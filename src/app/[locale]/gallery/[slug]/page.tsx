import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import type { Locale } from "@/lib/sampleData";
import { getGallery } from "@/lib/content";
import PageHead from "@/components/PageHead";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

// Built on the first visit, then kept until something is published.
export const generateStaticParams = () => [];

const getAlbum = async (slug: string) => (await getGallery()).find((a) => a.slug === slug);

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const album = await getAlbum(slug);
  if (!album) return {};
  const loc = locale as Locale;
  const t = await getTranslations({ locale, namespace: "seo" });
  return pageMetadata(locale, `/gallery/${slug}`, {
    title: album.title[loc],
    description: [album.title[loc], album.details[loc], t("gallery.title")].filter(Boolean).join(". "),
    image: album.images[0],
  });
}

export default async function AlbumPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const album = await getAlbum(slug);
  if (!album) notFound();
  const { images } = album;
  const title = album.title[locale as Locale];
  const t = await getTranslations({ locale, namespace: "nav" });

  return (
    <div>
      <PageHead title={title} lead={album.details[locale as Locale]} back={{ href: "/gallery", label: t("gallery") }} long />

      {/* One wide photo, then two beside each other, and again; a last one alone is wide too */}
      <ul className="mx-auto grid max-w-308 gap-6 px-4 pb-10 sm:grid-cols-2 sm:pb-14">
        {images.map((image, i) => {
          const wide = i % 3 === 0 || (i % 3 === 1 && i === images.length - 1);
          return (
            <li key={image} className={`reveal relative overflow-hidden ${wide ? "aspect-3/2 sm:col-span-2 sm:aspect-video" : "aspect-3/2"}`}>
              <Image
                src={image}
                alt={`${title} (${i + 1}/${images.length})`}
                fill
                loading={i === 0 ? "eager" : "lazy"}
                sizes={wide ? "(min-width: 1232px) 1200px, 100vw" : "(min-width: 1232px) 588px, (min-width: 640px) 50vw, 100vw"}
                className="object-cover"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
