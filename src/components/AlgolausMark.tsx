interface AlgolausMarkProps {
  size?: number;
  className?: string;
}

export function AlgolausMark({ size = 32, className = '' }: AlgolausMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="14" fill="#0F1216" />
      <rect x="1" y="1" width="62" height="62" rx="13" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
      <path d="M32 13L49 49H40.5L32 30.2L23.5 49H15L32 13Z" fill="#F5F6F8" />
      <path d="M24.5 39.5H39.5L37 44.5H27L24.5 39.5Z" fill="#38BDF8" />
      <circle cx="32" cy="13" r="2.5" fill="#38BDF8" />
    </svg>
  );
}
