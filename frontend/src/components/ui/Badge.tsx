import { cn } from "@/lib/utils";
import React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "neutral" | "success" | "error";
}

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
    ({ className, variant = "neutral", ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    "inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                    {
                        "bg-gray-100 text-gray-800": variant === "neutral",
                        "bg-[var(--color-feedback-success)]/10 text-[var(--color-feedback-success)]": variant === "success",
                        "bg-[var(--color-feedback-error)]/10 text-[var(--color-feedback-error)]": variant === "error",
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Badge.displayName = "Badge";
