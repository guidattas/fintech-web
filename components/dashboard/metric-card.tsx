'use client'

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
  const badgeColors = {
    up: 'bg-green-100 text-green-700',
    down: 'bg-red-100 text-red-700',
    neutral: 'bg-gray-100 text-gray-700',
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs font-medium uppercase text-gray-500">{label}</p>
        {badge && (
          <span className={`text-xs font-medium px-2 py-1 rounded ${badgeColors[badge.color]}`}>
            {badge.text}
          </span>
        )}
      </div>

      {loading ? (
        <div className="space-y-2">
          <div className="h-8 w-24 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-32 animate-pulse rounded bg-gray-100" />
        </div>
      ) : (
        <>
          <p className="text-3xl font-bold text-gray-900">
            {value}
            {unit && <span className="text-lg">{unit}</span>}
          </p>
          {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
        </>
      )}
    </div>
  )
}
