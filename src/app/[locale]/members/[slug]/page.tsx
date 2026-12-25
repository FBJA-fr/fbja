import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { committee, initials, roleKeys, type CommitteeMember } from "@/lib/committee";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import type { Locale } from "@/lib/sampleData";
import { organization, pageMetadata, siteUrl, summary } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const generateStaticParams = () => committee.map(({ slug }) => ({ slug }));

async function roleOf(member: CommitteeMember, locale: string) {
  const t = await getTranslations({ locale, namespace: "home.roles" });
  return roleKeys[member.role] ? t(roleKeys[member.role]) : member.role;
}

const bioOf = ({ bio }: CommitteeMember, locale: string) => bio?.[locale as Locale] || bio?.en || "";

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const member = committee.find((m) => m.slug === slug);
  if (!member) return {};
  const role = await roleOf(member, locale);
  return pageMetadata(locale, `/members/${slug}`, {
    title: member.name,
    description: summary([member.name, role, bioOf(member, locale)].filter(Boolean).join(". ")),
    image: member.photo,
  });
}

export default async function MemberDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const member = committee.find((m) => m.slug === slug);
  if (!member) notFound();

  const role = await roleOf(member, locale);
  const bio = bioOf(member, locale);
  const tNav = await getTranslations({ locale, namespace: "nav" });

  return (
    <div>
      <JsonLd
        data={{
          "@type": "Person",
          name: member.name,
          jobTitle: role,
          url: `${siteUrl}/${locale}/members/${slug}`,
          ...(member.photo && { image: `${siteUrl}${member.photo}` }),
          memberOf: organization,
        }}
      />
      <PageHead title={member.name} lead={role} back={{ href: "/about/committee", label: tNav("committee") }} long />

      <div className="mx-auto max-w-308 px-4 pb-10 sm:pb-14">
        <div className="grid gap-10 border-t border-navy/20 pt-10 sm:grid-cols-[minmax(0,22rem)_1fr] md:gap-10 lg:gap-16">
          <div className="w-full max-w-88">
            <div className="relative aspect-3/4 overflow-hidden bg-navy/10">
              {member.photo ? (
                <Image src={member.photo} alt={member.name} fill sizes="352px" className="object-cover object-top" />
              ) : (
                <span className="flex h-full items-center justify-center font-heading text-5xl font-bold text-navy/70">
                  {initials(member.name)}
                </span>
              )}
            </div>
          </div>
          <div className="space-y-6">
            <dl className="space-y-5">
              {member.outlet && (
                <div>
                  <dt className="sr-only">Outlet</dt>
                  <dd className="font-heading text-3xl leading-tight text-navy">{member.outlet}</dd>
                </div>
              )}
              {member.extra?.map((e) => (
                <div key={e}>
                  <dd className="text-lg text-ink/80">{e}</dd>
                </div>
              ))}
            </dl>
            {bio && (
              <div className="max-w-prose space-y-4 text-lg leading-relaxed text-ink/85">
                {bio.split("\n\n").map((p, i) => <p key={i}>{p}</p>)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
