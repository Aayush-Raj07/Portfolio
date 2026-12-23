type BrandMarkProps = {
  size?: number;
  className?: string;
};

/** Custom "AR" monogram: geometric A and R on a lime-accented tile. */
export function BrandMark({ size = 38, className = '' }: BrandMarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="11.5"
        fill="#0c120a"
        stroke="rgba(200, 245, 96, 0.4)"
        strokeWidth="1.5"
      />
      <path
        d="M8.6 28.6 14.3 11.4h1.9l5.7 17.2M10.9 22.6h9.1"
        stroke="#c8f560"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.2 28.6V11.4h3.5c2.9 0 4.8 1.7 4.8 4.2s-1.9 4.2-4.8 4.2h-3.5"
        stroke="#c8f560"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M26.9 19.8 31.6 28.6" stroke="#c8f560" strokeWidth="2.3" strokeLinecap="round" />
      <circle cx="32.3" cy="8.8" r="1.6" fill="#c8f560" />
    </svg>
  );
}
