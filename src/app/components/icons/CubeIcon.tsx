export default function CubeIcon({ className }: { className?: string }) {
  return (
    <svg
      width="76"
      height="66"
      viewBox="0 0 76 66"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="loading-icon-title"
      className={className}
    >
      <title id="loading-icon-title">Loading Icon</title>
      <g stroke="currentColor" strokeWidth="1">
        <path d="M38 1L75 22V44L38 65L1 44V22L38 1Z" />
        <path d="M1 22L38 43" />
        <path d="M38 65V43" />
        <path d="M75 22L38 43" />
        <path d="M22 13.5L38 22L22 30.5" />
        <path d="M54 13.5L38 22L54 30.5" />
        <path d="M22 30.5L38 39L22 47.5" />
        <path d="M54 30.5L38 39L54 47.5" />
        <path d="M38 22L54 13.5" />
        <path d="M38 22L22 13.5" />
        <path d="M38 39V55" />
      </g>
    </svg>
  );
}
