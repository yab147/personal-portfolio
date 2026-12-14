import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return <div className={cn("mx-auto w-full max-w-[1140px] px-5 sm:px-6", className)}>{children}</div>;
}
