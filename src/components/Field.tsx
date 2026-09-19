type Props = {
  label: string;
  name: string;
  type?: "text" | "email";
  multiline?: boolean;
  rows?: number;
  required?: boolean;
  className?: string;
};

const control =
  "mt-1.5 w-full rounded-md border border-navy/40 bg-white px-4 text-base text-ink transition-colors hover:border-navy focus-visible:border-navy";

/** Labelled form control: the label stays visible, unlike a placeholder. */
export default function Field({ label, name, type = "text", multiline = false, rows = 5, required = false, className = "" }: Props) {
  const id = `f-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-semibold text-navy">
        {label}
      </label>
      {multiline ? (
        <textarea id={id} name={name} rows={rows} required={required} className={`${control} py-3`} />
      ) : (
        <input id={id} name={name} type={type} required={required} className={`${control} min-h-12`} />
      )}
    </div>
  );
}
