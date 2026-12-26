// `color` is the house outline: navy on the white header, white on the dark footer.
export function Logo({ color = "#fff" }) {
  return (
    <svg width="44" height="40" viewBox="0 0 44 40" aria-hidden="true">
      <path d="M4 20 22 5l18 15" fill="none" stroke={color} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M9 18v17h26V18" fill="none" stroke={color} strokeWidth="3" />
      <rect x="18" y="20" width="8" height="8" fill="#ffc61a" />
      <path d="M2 34c10 6 28 6 40-4" fill="none" stroke="#2fa84f" strokeWidth="3" strokeLinecap="round" />
      <path d="M35 6c5 0 7 3 7 7-5 0-8-2-7-7z" fill="#2fa84f" />
    </svg>
  );
}

export function PhoneIcon({ size = 28, color = "#ffc61a" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
    </svg>
  );
}

export function MailIcon({ size = 16, color = "#ffc61a" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function PinIcon({ size = 16, color = "#ffc61a" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
    </svg>
  );
}
