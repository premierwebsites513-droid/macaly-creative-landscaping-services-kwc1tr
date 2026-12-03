import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
}

export function LeafIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20c0-7 5-12 16-12 0 8-4.5 13-11 13-2.4 0-5-1-5-1Z" />
      <path d="M9 15c1.8-3.2 4.4-5.4 8-6.6" />
    </svg>
  )
}

export function SunIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
    </svg>
  )
}

export function SnowIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2v20M4 6l16 12M20 6 4 18" />
      <path d="M12 6l-2 2M12 6l2 2M12 18l-2-2M12 18l2-2" />
    </svg>
  )
}

export function FallIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21V9" />
      <path d="M12 9c0-4 2-6 6-6 0 4-2 6-6 6Z" />
      <path d="M12 13c0-3.5-1.8-5.5-5.5-5.5 0 3.7 1.8 5.5 5.5 5.5Z" />
    </svg>
  )
}

export function RakeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 20 17 8" />
      <path d="M14 5l5 5-2 2-5-5 2-2Z" />
      <path d="M14 5l-2-2M19 10l2 2" />
      <path d="M3 18l3 3" />
    </svg>
  )
}

export function SodIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 18h18" />
      <path d="M4 18V9h7v9M13 18V9h7v9" />
      <path d="M6 6c1-1.4 2.2-1.4 3 0M14 6c1-1.4 2.2-1.4 3 0" />
    </svg>
  )
}

export function PatioIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 20h18M5 20V8l7-4 7 4v12" />
      <path d="M9 20v-6h6v6" />
    </svg>
  )
}

export function ConcreteIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 19h18" />
      <path d="M6 19v-4h5v4M13 19v-4h5v4" />
      <path d="M4 11h16M8 7h8" />
    </svg>
  )
}

export function MachineIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 18h12v-5H6l-3 2v3Z" />
      <path d="M15 13V7h3l3 6v5h-3" />
      <circle cx="7" cy="19" r="1.6" />
      <circle cx="17" cy="19" r="1.6" />
      <path d="M9 8V5h4" />
    </svg>
  )
}

export function ToolsIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M14.5 3.5a4 4 0 0 0 5.2 5.2L9.8 18.6a2.2 2.2 0 0 1-3.1-3.1L16.6 5.6" />
      <path d="M5 21l4-4" />
      <path d="M3 6l3-3 3 3-3 3-3-3Z" />
    </svg>
  )
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 13l5 2v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 5.2 2 2 0 0 1 5 3Z" />
    </svg>
  )
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  )
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.5l3.5 2" />
    </svg>
  )
}

export function ArrowIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  )
}

export function StarIcon(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" stroke="none" viewBox="0 0 24 24" aria-hidden {...props}>
      <path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9L12 3.6Z" />
    </svg>
  )
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function MarkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
      <path
        d="M16 3c0 7.2-5.8 13-13 13 0 7.2 5.8 13 13 13s13-5.8 13-13c-7.2 0-13-5.8-13-13Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M16 29V12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
