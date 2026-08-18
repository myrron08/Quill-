import { cn } from "@/lib/utils";

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full resize-y rounded-2xl border border-line bg-white/70 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-sage focus:ring-4 focus:ring-sage/10",
        className,
      )}
      {...props}
    />
  );
}
