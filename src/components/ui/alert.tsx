import { cn } from "@/lib/utils";

type AlertProps = React.HTMLAttributes<HTMLDivElement> & {
  tone?: "error" | "success" | "info";
};

const tones = {
  error: "border-red-200 bg-red-50 text-red-800",
  success: "border-emerald-200 bg-emerald-50 text-emerald-900",
  info: "border-line bg-paper-2 text-ink/80",
};

export function Alert({ className, tone = "info", ...props }: AlertProps) {
  return (
    <div
      role="alert"
      className={cn("rounded-2xl border px-4 py-3 text-sm", tones[tone], className)}
      {...props}
    />
  );
}
