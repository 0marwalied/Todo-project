import { useId } from "react";
import { cn } from "@/lib/utils";

// The app icon (copied from app/icon.svg, inline so CSS can animate it) with
// its check mark drawing itself on a loop. Decorative: callers label the state.
const AppLoader = ({ className }: { className?: string }) => {
  // Unique per instance so two spinners on screen never share a gradient id.
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("size-5 shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0.75" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor="#4f5bd5" />
          <stop offset="1" stopColor="#ec5a92" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="32" fill={`url(#${gradientId})`} />
      {/* pathLength=1 lets the keyframes use 0..1 offsets whatever the path size. */}
      <path
        d="M19 33l9 9 17-18"
        pathLength={1}
        strokeDasharray={1}
        fill="none"
        stroke="#fff"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-draw-check motion-reduce:animate-none"
      />
    </svg>
  );
};

export default AppLoader;
