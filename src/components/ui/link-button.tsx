import Link from "next/link";
import { cn } from "@/lib/utils";

type LinkButtonProps = React.ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
};

export function LinkButton({
  className,
  variant = "primary",
  size = "md",
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={cn(
        "focus-ring inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 active:scale-[0.97]",
        size === "md" ? "px-5 py-2.5 text-sm" : "px-3.5 py-1.5 text-xs",
        variant === "primary" && "bg-fg text-bg hover:opacity-85",
        variant === "secondary" && "border border-line text-fg hover:border-brass hover:text-brass",
        variant === "ghost" && "text-fg-muted hover:text-fg",
        className
      )}
      {...props}
    />
  );
}

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-fg-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
