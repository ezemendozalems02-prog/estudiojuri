export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 12"
      className={`h-3 w-7 shrink-0 transition-transform duration-500 ease-out-soft group-hover:translate-x-1.5 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <path d="M0 6h26M21 1l5 5-5 5" />
    </svg>
  );
}
