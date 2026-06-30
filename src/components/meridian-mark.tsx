import { cn } from "@/lib/utils";

/**
 * The Meridian mark: a globe crossed by its meridian line, with the sun
 * sitting at the top of the arc — the moment of culmination.
 */
export function MeridianMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("size-7", className)}
    >
      <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.25" />
      <ellipse
        cx="16"
        cy="16"
        rx="4.6"
        ry="11"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <line
        x1="16"
        y1="5"
        x2="16"
        y2="27"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <circle cx="16" cy="5" r="2.4" fill="var(--color-solar)" />
      <circle cx="16" cy="5" r="4.4" fill="var(--color-solar)" opacity="0.25" />
    </svg>
  );
}
