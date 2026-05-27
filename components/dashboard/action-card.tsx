'use client'

import { ReactNode } from 'react'
import { MOVIBANK_COLORS } from '@/lib/movibank-colors'

interface ActionCardProps {
  icon: ReactNode
  title: string
  description: string
  onClick: () => void
  disabled?: boolean
}

export function ActionCard({
  icon,
  title,
  description,
  onClick,
  disabled = false,
}: ActionCardProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="group relative flex flex-col items-center gap-4 rounded-xl border p-7 text-center transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
      style={{
        backgroundColor: MOVIBANK_COLORS.bg.white,
        borderColor: MOVIBANK_COLORS.border.light,
        boxShadow: MOVIBANK_COLORS.shadows.md,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = MOVIBANK_COLORS.primary.yellow
        e.currentTarget.style.boxShadow = MOVIBANK_COLORS.shadows.hover
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = MOVIBANK_COLORS.border.light
        e.currentTarget.style.boxShadow = MOVIBANK_COLORS.shadows.md
      }}
    >
      {/* Background gradient effect on hover */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: MOVIBANK_COLORS.gradients.yellowFade,
          pointerEvents: 'none',
        }}
      />

      {/* Icon container with enhanced styling */}
      <div
        className="relative flex h-16 w-16 items-center justify-center rounded-lg text-3xl transition-all duration-300 group-hover:scale-110"
        style={{
          backgroundColor: MOVIBANK_COLORS.primary.yellowLighter,
          color: MOVIBANK_COLORS.primary.yellow,
        }}
      >
        {icon}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-1">
        <h4
          className="font-semibold text-base transition-colors duration-300 group-hover:text-yellow-600"
          style={{ color: MOVIBANK_COLORS.text.primary }}
        >
          {title}
        </h4>
        <p
          className="text-xs transition-colors duration-300"
          style={{ color: MOVIBANK_COLORS.text.tertiary }}
        >
          {description}
        </p>
      </div>

      {/* Bottom accent line on hover */}
      <div
        className="absolute bottom-0 left-0 h-1 w-0 rounded-b-lg transition-all duration-300 group-hover:w-full"
        style={{ backgroundColor: MOVIBANK_COLORS.primary.yellow }}
      />
    </button>
  )
}
