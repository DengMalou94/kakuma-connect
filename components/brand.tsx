export function Brand() {
  return (
    <div className="flex items-center gap-2.5">
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="#0f4a44" />
        <circle cx="21" cy="11" r="4" fill="#e8a33d" />
        <path
          d="M4 21c3-3 5-3 8 0s5 3 8 0 5-3 8 0"
          stroke="#fff"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-lg font-semibold tracking-tight text-ink">
        Kakuma Connect
      </span>
    </div>
  );
}
