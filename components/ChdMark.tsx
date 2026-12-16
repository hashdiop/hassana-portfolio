export default function ChdMark({ size = 22, color = 'var(--accent)' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 90 90" fill="none" aria-hidden="true">
      <polyline points="50,18 18,18 18,72 50,72" stroke={color} strokeWidth="8" strokeLinecap="butt" strokeLinejoin="miter" />
      <line x1="56" y1="18" x2="56" y2="72" stroke={color} strokeWidth="8" strokeLinecap="butt" />
      <path d="M63 18 Q81 18 81 45 Q81 72 63 72" stroke={color} strokeWidth="8" fill="none" strokeLinecap="butt" />
      <line x1="56" y1="45" x2="70" y2="45" stroke={color} strokeWidth="7" strokeLinecap="butt" />
      <rect x="69" y="61" width="12" height="10" fill={color} />
    </svg>
  )
}
