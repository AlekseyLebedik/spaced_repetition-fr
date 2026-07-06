import type { FloatingPanelProps } from "../model/types";
import { cn } from "@/shared/lib/css";

export function FloatingPanel({
  title,
  subtitle,
  children,
  className,
  contentClassName,
  titleClassName,
  labelClassName,
  backgroundClassName = "bg-transparent",
}: FloatingPanelProps) {
  return (
    <section className={cn("relative mt-4 pt-3", className)}>
      <div
        className={cn(
          "absolute left-3 top-3 z-10 -translate-y-1/2 px-2",
          backgroundClassName,
          labelClassName,
        )}
      >
        <div className="flex flex-col">
          <span
            className={cn(
              "text-[20px] leading-none text-zinc-700",
              "font-['Allura',cursive]",
              titleClassName,
            )}
          >
            {title}
          </span>

          {subtitle && (
            <span className="mt-0.5 text-[10px] uppercase tracking-[0.24em] text-zinc-400">
              {subtitle}
            </span>
          )}
        </div>
      </div>

      <div
        className={cn(
          "w-full rounded-sm bg-white p-2 shadow-sm",
          contentClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
