interface WarungIconProps {
  className?: string;
  size?: number;
}

export function WarungIcon({ className, size = 36 }: WarungIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Warung roof */}
      <path
        d="M2 9L12 2L22 9V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V9Z"
        fill="currentColor"
        opacity="0.9"
      />
      {/* Door */}
      <rect x="9" y="12" width="6" height="9" rx="1" fill="white" opacity="0.8" />
      {/* Window left */}
      <rect x="4.5" y="10" width="3.5" height="3" rx="0.75" fill="white" opacity="0.6" />
      {/* Window right */}
      <rect x="16" y="10" width="3.5" height="3" rx="0.75" fill="white" opacity="0.6" />
      {/* Smoke from chimney */}
      <circle cx="17" cy="4" r="1.2" fill="currentColor" opacity="0.3" />
      <circle cx="18.5" cy="2.5" r="0.8" fill="currentColor" opacity="0.2" />
      {/* Sign */}
      <text
        x="12"
        y="9.5"
        textAnchor="middle"
        fontSize="3"
        fontWeight="bold"
        fill="white"
        opacity="0.9"
      >
        WP
      </text>
    </svg>
  );
}