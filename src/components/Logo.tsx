type LogoProps = {
  className?: string;
  variant?: "dark" | "light";
};

/** Marca «T» invertida + wordmark, con la misma serif que los títulos. */
export function Logo({ className = "", variant = "dark" }: LogoProps) {
  return (
    <svg
      className={`logo logo--${variant} ${className}`.trim()}
      viewBox="0 0 200 44"
      role="img"
      aria-label="Tecnovaris"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 4.5v19.5A4.5 4.5 0 0 1 11.5 28.5H8" />
        <path d="M9 12.5h14" />
      </g>
      <text className="logo__word" x="46" y="33.5">
        tecnovaris
      </text>
    </svg>
  );
}
