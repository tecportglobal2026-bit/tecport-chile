export function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 ml-1 block font-heading text-base font-bold text-primary">
        {label}:
      </span>
      {children}
    </label>
  );
}

export const inputClass =
  "w-full rounded-[12px] border border-light bg-white px-4 py-3 font-sans text-base text-primary placeholder:text-secondary/50 focus:border-accent focus:outline-none";

export const areaClass =
  "w-full rounded-[12px] border border-light bg-white px-4 py-3 font-sans text-base text-primary placeholder:text-secondary/50 focus:border-accent focus:outline-none";

export function submitButtonClass(ready: boolean, sending: boolean) {
  return `inline-flex items-center gap-2 rounded-xl px-8 py-5 text-sm font-bold uppercase tracking-widest transition-all duration-300 ${
    ready && !sending
      ? "cursor-pointer bg-accent text-white shadow-xl shadow-accent/30 hover:bg-[#b04d1e]"
      : "cursor-not-allowed bg-light text-secondary"
  }`;
}

export const cancelButtonClass =
  "inline-flex items-center rounded-xl border border-primary/15 bg-white px-8 py-5 text-sm font-bold uppercase tracking-widest text-primary hover:border-accent hover:text-accent";
