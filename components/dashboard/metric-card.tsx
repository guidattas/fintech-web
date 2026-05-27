'use client'

import { MOVIBANK_COLORS } from '@/lib/movibank-colors'

interface MetricCardProps {
  label: string
  value: string
  unit?: string
  badge?: { text: string; color: 'up' | 'down' | 'neutral' }
  subtitle?: string
  loading?: boolean
}

export function MetricCard({
  label,
  value,
  unit = '',
  badge,
  subtitle,
  loading = false,
}: MetricCardProps) {
  const badgeStyles = {
    up: {
      bg: MOVIBANK_COLORS.status.success,
      bgLight: 'rgba(52, 211, 153, 0.1)',
    },
    down: {
      bg: MOVIBANK_COLORS.status.error,
      bgLight: 'rgba(239, 68, 68, 0.1)',
    },
    neutral: {
      bg: MOVIBANK_COLORS.text.tertiary,
      bgLight: 'rgba(160, 160, 160, 0.1)',
    },
  }

  const badgeColor = badge ? badgeStyles[badge.color] : null

  return (
    <div
      className="group relative overflow-hidden rounded-xl border p-7 backdrop-blur-sm transition-all duration-300 hover:shadow-lg"
      style={{
        backgroundColor: MOVIBANK_COLORS.bg.white,
        borderColor: MOVIBANK_COLORS.border.light,
        boxShadow: MOVIBANK_COLORS.shadows.md,
      }}
    >
      {/* Background gradient effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: MOVIBANK_COLORS.gradients.yellowFade,
          pointerEvents: 'none',
        }}
      />

      {/* Top gradient border effect */}
      <div
        className="absolute top-0 left-0 h-1 w-full"
        style={{
          background: `linear-gradient(90deg, ${MOVIBANK_COLORS.primary.yellow}00, ${MOVIBANK_COLORS.primary.yellow}, ${MOVIBANK_COLORS.primary.yellow}00)`,
        }}
      />

      <div className="relative z-10">
        <div className="mb-6 flex items-center justify-between">
          <p
            className="text-xs font-semibold uppercase tracking-wider transition-colors duration-300 group-hover:text-yellow-600"
            style={{ color: MOVIBANK_COLORS.text.tertiary }}
          >
            {label}
          </p>
          {badge && badgeColor && (
            <span
              className="text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-300 group-hover:shadow-md"
              style={{
                backgroundColor: badgeColor.bgLight,
                color: badgeColor.bg,
              }}
            >
              {badge.text}
            </span>
          )}
        </div>

        {loading ? (
          <div className="space-y-3">
            <div className="h-10 w-32 animate-pulse rounded-lg bg-gradient-to-r from-gray-200 to-gray-100" />
            <div className="h-5 w-40 animate-pulse rounded-lg bg-gray-100" />
          </div>
        ) : (
          <>
            <p
              className="text-4xl font-bold mb-1 transition-transform duration-300 group-hover:scale-105"
              style={{ color: MOVIBANK_COLORS.text.primary }}
            >
              {value}
              {unit && (
                <span
                  className="text-lg ml-1"
                  style={{ color: MOVIBANK_COLORS.text.secondary }}
                >
                  {unit}
                </span>
              )}
            </p>
            {subtitle && (
              <p
                className="text-sm transition-colors duration-300"
                style={{ color: MOVIBANK_COLORS.text.tertiary }}
              >
                {subtitle}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  )
}
