import { cn } from "@/lib/utils";

export function GlassCard({
    children,
    className,
    variant = "default",
    ...props
}) {
    return (
        <div
            className={cn(
                "rounded-xl transition-all duration-300",
                variant === "default" && "glass-card p-4",
                variant === "panel" && "glass-panel p-5",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
