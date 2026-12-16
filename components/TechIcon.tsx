import Image from 'next/image'
import { TECH_ICONS } from '@/lib/tech'

export default function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  const src = TECH_ICONS[name]
  if (!src) return <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }} />
  return <Image src={src} alt="" width={size} height={size} unoptimized style={{ flexShrink: 0, objectFit: 'contain' }} />
}
