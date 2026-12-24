import { Link } from "@/i18n/navigation";
import { ArrowRightIcon } from "@/components/icons";

/** Section title: the letterhead's two slanted bars, the title, and a hairline running to "view all". */
export default function Heading({ title, href, label }: { title: string; href?: string; label?: string }) {
  return (
    <div className="title-row mb-6 flex items-center gap-4 sm:mb-8 sm:gap-5">
      <span aria-hidden="true" className="bars flex shrink-0 gap-1">
        <span className="h-7 w-1.5 -skew-x-[20deg] bg-red sm:h-8" />
        <span className="h-7 w-1.5 -skew-x-[20deg] bg-navy sm:h-8" />
      </span>
      <h2 className="text-2xl font-bold leading-tight tracking-[-0.02em] text-navy sm:text-4xl sm:leading-tight">{title}</h2>
      <span aria-hidden="true" className="draw h-px min-w-0 flex-1 bg-navy/15" />
      {href && (
        <Link
          href={href}
          className="group inline-flex min-h-11 items-center gap-1.5 text-right text-sm font-semibold text-blue hover:underline sm:text-base"
        >
          {label}
          <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
