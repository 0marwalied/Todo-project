// Full-page loader: the app icon (copied from app/icon.svg, inline so CSS can
// animate the check mark) with its check drawing itself on a loop.
const AppLoader = () => {
  return (
    <div role="status" className="flex flex-col items-center gap-3">
      <svg viewBox="0 0 64 64" className="size-16" aria-hidden="true">
        <defs>
          <linearGradient id="app-loader-gradient" x1="0.75" y1="0" x2="0.25" y2="1">
            <stop offset="0" stopColor="#4f5bd5" />
            <stop offset="1" stopColor="#ec5a92" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="32" fill="url(#app-loader-gradient)" />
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
      <span className="sr-only">Loading…</span>
    </div>
  );
};

export default AppLoader;
