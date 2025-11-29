import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function Logo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("text-primary", className)}
      {...props}
    >
      <path d="M4 8.5l8-4.5 8 4.5" />
      <path d="M4 15.5l8 4.5 8-4.5" />
      <path d="M12 4v16" />
      <path d="M4 8.5v7" />
      <path d="M20 8.5v7" />
    </svg>
  );
}
