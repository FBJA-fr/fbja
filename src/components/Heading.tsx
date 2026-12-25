import { Link } from "@/i18n/navigation";
import { ArrowRightIcon } from "@/components/icons";

/** Section title in the serif, with an optional "view all" at the end of the line. `light`: on navy or a photo. */
export default function Heading({ title, href, label, light }: { title: string; href?: string; label?: string; light?: boolean }) {
  return (
    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 sm:mb-8">
      <h2 className={`display ${light ? "text-white" : "text-navy"}`}>{title}</h2>
      {href && (
        <Link href={href} className={`group inline-flex min-h-11 items-center gap-1.5 font-semibold hover:underline ${light ? "text-white focus-visible:outline-white!" : "text-blue"}`}>
          {label}
          <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
