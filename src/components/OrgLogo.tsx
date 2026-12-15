/**
 * The sample organization's logo: a paper lantern on a teal tile. Drawn for
 * the demo; a real organization uploads its own logo.
 */
export function OrgLogo({ size = 36, title }: { size?: number; title?: string }) {
  return (
    <svg
      className="org-logo"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <rect width="48" height="48" rx="13" fill="#769fa3" />
      <path d="M24 6v4" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <rect x="18" y="10" width="12" height="3.5" rx="1.2" fill="#fff" />
      <ellipse cx="24" cy="23.5" rx="11" ry="10" fill="#c08686" />
      <path
        d="M24 13.5c-4 2.6-4 17.4 0 20M24 13.5c4 2.6 4 17.4 0 20M15.4 18h17.2M15.4 29h17.2"
        fill="none"
        stroke="#f4e7e5"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <rect x="18" y="33.2" width="12" height="3.5" rx="1.2" fill="#fff" />
      <path d="M24 36.7v5.3M21.5 38.5v3M26.5 38.5v3" stroke="#e3c27c" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
