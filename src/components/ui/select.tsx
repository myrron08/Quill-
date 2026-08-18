import { cn } from "@/lib/utils";

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-11 w-full appearance-none rounded-2xl border border-line bg-white/70 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 viewBox=%220 0 12 8%22><path fill=%22%236b6458%22 d=%22M1 1l5 5 5-5%22/></svg>')] bg-position-[right_1rem_center] bg-no-repeat px-4 pr-10 text-sm text-ink outline-none transition focus:border-sage focus:ring-4 focus:ring-sage/10",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
