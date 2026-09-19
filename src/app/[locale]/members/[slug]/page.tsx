import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { committee } from "@/lib/committee";
import PageHead from "@/components/PageHead";

function initials(name: string) {
  return name
    .replace("MD:", "")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default async function MemberDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const member = committee.find((m) => m.slug === slug);
  if (!member) notFound();

  const tNav = await getTranslations({ locale, namespace: "nav" });

  return (
    <div>
      <PageHead title={member.name} lead={member.role} back={{ href: "/about/committee", label: tNav("committee") }} long />

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:pb-20">
        <div className="laminate-flat grid gap-8 p-6 sm:grid-cols-[14rem_1fr] sm:p-9">
          <div className="id-frame w-full max-w-56">
            <div className="relative aspect-3/4 overflow-hidden bg-navy/10">
              {member.photo ? (
                <Image src={member.photo} alt={member.name} fill sizes="224px" className="object-cover object-top" />
              ) : (
                <span className="flex h-full items-center justify-center font-heading text-5xl font-bold text-navy/70">
                  {initials(member.name)}
                </span>
              )}
            </div>
          </div>
          <dl className="space-y-5">
            {member.outlet && (
              <div>
                <dt className="sr-only">Outlet</dt>
                <dd className="font-heading text-2xl font-semibold text-navy">{member.outlet}</dd>
              </div>
            )}
            {member.extra?.map((e) => (
              <div key={e}>
                <dd className="text-lg text-ink/80">{e}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
