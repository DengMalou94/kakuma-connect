
export function Brand() {
  return (
    <div className="flex items-center gap-2.5">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="8" fill="#142B45" />
        <circle cx="21" cy="11" r="4" fill="#E8A33D" />
        <path
          d="M4 21c3-3 5-3 8 0s5 3 8 0 5-3 8 0"
          stroke="#55C7B6"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-lg font-bold tracking-tight text-[#142B45]">
        Kakuma Connect
      </span>
    </div>
  );
}
