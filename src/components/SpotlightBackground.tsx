import type { ReactNode } from 'react'

export function SpotlightBackground({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-[#0B0F14] text-[#9CA3AF]">
      <div className="bg-dot-grid pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
      <div className="spotlight-overlay pointer-events-none fixed inset-0 z-10 transition-opacity duration-300" aria-hidden="true" />
      <div className="relative z-20">{children}</div>
    </div>
  )
}
