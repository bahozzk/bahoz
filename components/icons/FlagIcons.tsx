export function FlagIcon({
  code,
  className,
}: {
  code: 'en' | 'fr' | 'tr';
  className?: string;
}) {
  if (code === 'fr') {
    return (
      <svg
        className={className}
        viewBox="0 0 36 24"
        width="36"
        height="24"
        aria-hidden="true"
      >
        <rect width="12" height="24" x="0" fill="#002395" />
        <rect width="12" height="24" x="12" fill="#FFFFFF" />
        <rect width="12" height="24" x="24" fill="#ED2939" />
      </svg>
    );
  }

  if (code === 'tr') {
    return (
      <svg
        className={className}
        viewBox="0 0 36 24"
        width="36"
        height="24"
        aria-hidden="true"
      >
        <rect width="36" height="24" fill="#E30A17" />
        <circle cx="14" cy="12" r="6" fill="#FFFFFF" />
        <circle cx="15.5" cy="12" r="4.8" fill="#E30A17" />
        <polygon
          fill="#FFFFFF"
          points="21.5,12 23.2,12.5 22.2,11 23.2,9.5 21.5,10 20.5,8.5 20.5,10.5 18.8,11 20.5,11.5 20.5,13.5"
        />
      </svg>
    );
  }

  // UK Flag (EN)
  return (
    <svg
      className={className}
      viewBox="0 0 36 24"
      width="36"
      height="24"
      aria-hidden="true"
    >
      <clipPath id="uk-clip">
        <rect width="36" height="24" />
      </clipPath>
      <g clipPath="url(#uk-clip)">
        <rect width="36" height="24" fill="#012169" />
        <path d="M0,0 L36,24 M36,0 L0,24" stroke="#FFFFFF" strokeWidth="4.8" />
        <path d="M0,0 L36,24 M36,0 L0,24" stroke="#C8102E" strokeWidth="2.4" />
        <path d="M18,0 V24 M0,12 H36" stroke="#FFFFFF" strokeWidth="7.5" />
        <path d="M18,0 V24 M0,12 H36" stroke="#C8102E" strokeWidth="4.2" />
      </g>
    </svg>
  );
}
