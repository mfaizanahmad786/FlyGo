export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display inline-flex items-start font-extrabold leading-none tracking-tight text-black ${className}`}>
      FLYGO
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="ml-[0.04em] mt-[0.06em] h-[0.42em] w-[0.42em] shrink-0"
      >
        <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="4.5" />
        <text
          x="20"
          y="28.5"
          textAnchor="middle"
          fontSize="24"
          fontWeight="800"
          fill="currentColor"
          fontFamily="Arial, sans-serif"
        >
          R
        </text>
      </svg>
    </span>
  );
}
