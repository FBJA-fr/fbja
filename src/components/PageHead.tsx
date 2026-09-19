import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

type Props = {
  title: string;
  lead?: string;
  back?: { href: string; label: string };
  /** Sentence-length titles (articles, statements) drop the forced caps. */
  long?: boolean;
  children?: ReactNode;
};

/** Page header set as the top of a card: navy band, bridge stripe, optional guilloche body. */
export default function PageHead({ title, lead, back, long = false, children }: Props) {
  return (
    <section className="pb-8 pt-8 sm:pb-10 sm:pt-12">
      <div className="mx-auto max-w-6xl px-4">
        <header className="card-in laminate laminate-hero overflow-hidden">
          <div className="bg-navy px-5 py-6 text-white sm:px-8 sm:py-8">
            {back && (
              <Link
                href={back.href}
                className="mb-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-white/85 underline decoration-white/40 hover:text-white hover:decoration-white"
              >
                <span aria-hidden="true">←</span> {back.label}
              </Link>
            )}
            <h1
              className={
                long
                  ? "font-heading text-3xl font-bold leading-tight sm:text-5xl"
                  : "caps font-heading text-4xl font-extrabold leading-none sm:text-6xl"
              }
            >
              {title}
            </h1>
          </div>
          <span className="bridge-stripe" aria-hidden="true" />
          {(lead || children) && (
            <div className="guilloche px-5 py-6 sm:px-8 sm:py-8">
              {lead && <p className="max-w-2xl text-lg leading-relaxed text-ink/80">{lead}</p>}
              {children}
            </div>
          )}
        </header>
      </div>
    </section>
  );
}
