import { useId } from "react";
import { cn } from "@/lib/utils";

// The app icon's shape (from app/icon.svg) with its check mark drawing itself
// on a loop. Monochrome so it follows the theme: the circle is the current
// text color and the check is cut out of it, showing whatever is behind. On
// the page that's black-on-white / white-on-black; in a button it matches the
// button. Decorative: callers label the loading state.
const AppLoader = ({ className }: { className?: string }) => {
  // Unique per instance so two loaders on screen never share a mask id.
  const maskId = useId();

  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("size-5 shrink-0", className)}
      aria-hidden="true"
    >
      <mask id={maskId}>
        <rect width="64" height="64" fill="#fff" />
        {/* pathLength=1 lets the keyframes use 0..1 offsets whatever the path size. */}
        <path
          d="M19 33l9 9 17-18"
          pathLength={1}
          strokeDasharray={1}
          fill="none"
          stroke="#000"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-draw-check motion-reduce:animate-none"
        />
      </mask>
      <circle
        cx="32"
        cy="32"
        r="32"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
};

export default AppLoader;
