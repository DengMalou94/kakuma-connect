export function Field({
  label,
  id,
  ...props
}: { label: string; id: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        {...props}
        className="h-11 w-full rounded-md border border-line bg-white px-3 text-[15px] text-ink outline-none transition-colors focus:border-lake focus:ring-2 focus:ring-lake/20"
      />
    </div>
  );
}

export function Notice({
  tone,
  children,
}: {
  tone: "error" | "info";
  children: React.ReactNode;
}) {
  const styles =
    tone === "error"
      ? "border-red-300 bg-red-50 text-red-900"
      : "border-lake/30 bg-surface text-lake-dark";
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-md border px-3 py-2.5 text-sm ${styles}`}
    >
      {children}
    </p>
  );
}

export const primaryButton =
  "h-11 w-full rounded-md bg-lake px-4 font-medium text-white transition-colors hover:bg-lake-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lake";
