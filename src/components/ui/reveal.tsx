import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  as?: "div" | "li";
  className?: string;
}

export function Reveal({ children, as: Component = "div", className }: RevealProps) {
  return <Component className={cn("reveal", className)}>{children}</Component>;
}
