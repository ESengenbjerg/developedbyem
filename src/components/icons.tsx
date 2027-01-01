import type { ReactNode } from 'react'

// react-feather lacks these, so they are drawn in the same style (24px grid, 2px stroke).
function FeatherStyleIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

export function GraduationCap() {
  return (
    <FeatherStyleIcon>
      <path d="M22 10 12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
      <path d="M22 10v6" />
    </FeatherStyleIcon>
  )
}

export function Flask() {
  return (
    <FeatherStyleIcon>
      <path d="M9 3h6" />
      <path d="M10 3v6l-5.6 9.8A1.5 1.5 0 0 0 5.7 21h12.6a1.5 1.5 0 0 0 1.3-2.2L14 9V3" />
      <path d="M7 15h10" />
      <circle cx="10.5" cy="18" r="0.5" />
      <circle cx="14" cy="17.5" r="0.5" />
    </FeatherStyleIcon>
  )
}
