import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({ children, className, interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[0.875rem] border border-line-subtle bg-surface-white p-5 sm:p-6 clinic-card-shadow",
        interactive && "transition-transform duration-150 hover:-translate-y-0.5",
        className
      )}
    >
      {children}
    </div>
  );
}