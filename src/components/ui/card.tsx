import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-line/80 bg-white/70 shadow-[0_20px_50px_-28px_rgba(22,20,18,0.35)]",
        className,
      )}
      {...props}
    />
  );
}
