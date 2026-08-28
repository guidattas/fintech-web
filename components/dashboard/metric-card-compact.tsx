'use client'

import { FiChevronUp, FiChevronDown } from 'react-icons/fi'

interface MetricCardCompactProps {
  label: string
  value: string
  unit?: string
  delta?: { value: string; direction: 'up' | 'down' | 'neutral' }
  action?: { label: string; onClick?: () => void }
  sparkline?: { points: number[]; color?: 'green' | 'yellow' | 'gray' }
  bars?: { widths: number[]; labels?: string }
  loading?: boolean
}

const sparkColors = {
  green: { stroke: '#10B981', fillFrom: 'rgba(16, 185, 129, 0.2)' },
  yellow: { stroke: '#F4B400', fillFrom: 'rgba(244, 180, 0, 0.25)' },
  gray: { stroke: '#9CA3AF', fillFrom: 'rgba(156, 163, 175, 0.15)' },
}

function Sparkline({
  points,
  color = 'yellow',
}: {
  points: number[]
  color?: 'green' | 'yellow' | 'gray'
}) {
  const c = sparkColors[color]
  const w = 200
  const h = 32
  if (points.length < 2) return null
  const min = Math.min(...points)
  const max = Math.max(...points)
  const range = max - min || 1
  const stepX = w / (points.length - 1)
  const coords = points.map((p, i) => {
    const x = i * stepX
    const y = h - ((p - min) / range) * (h - 4) - 2
    return `${x},${y}`
  })
  const line = `M${coords.join(' L')}`
  const area = `${line} L${w},${h} L0,${h} Z`
  const gradId = `spark-${color}`

  return (
    <svg
      width="100%"
      height="32"
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className="mt-2"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.stroke} stopOpacity={color === 'yellow' ? 0.25 : 0.2} />
          <stop offset="1" stopColor={c.stroke} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradId})`} />
      <path d={line} stroke={c.stroke} strokeWidth={1.8} fill="none" />
    </svg>
  )
}

export function MetricCardCompact({
  label,
  value,
  unit = 'R$',
  delta,
  action,
  sparkline,
  bars,
  loading = false,
}: MetricCardCompactProps) {
  const deltaStyles: Record<'up' | 'down' | 'neutral', { bg: string; text: string }> = {
    up: { bg: 'bg-emerald-50', text: 'text-emerald-600' },
    down: { bg: 'bg-red-50', text: 'text-red-600' },
    neutral: { bg: 'bg-gray-100', text: 'text-gray-600' },
  }

  const [intPart, decPart] = value.split(',')

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
          {label}
        </span>
        {delta && (
          <span
            className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
              deltaStyles[delta.direction].bg
            } ${deltaStyles[delta.direction].text}`}
          >
            {delta.direction === 'up' && <FiChevronUp size={10} strokeWidth={2.8} />}
            {delta.direction === 'down' && <FiChevronDown size={10} strokeWidth={2.8} />}
            {delta.value}
          </span>
        )}
        {action && !delta && (
          <button
            onClick={action.onClick}
            className="text-[11px] font-semibold text-yellow-700 hover:text-yellow-800 transition-colors"
          >
            {action.label} →
          </button>
        )}
      </div>

      {loading ? (
        <div className="h-7 w-32 animate-pulse rounded bg-gray-100" />
      ) : (
        <div className="flex items-baseline gap-1">
          <span className="text-xs font-medium text-gray-400">{unit}</span>
          <span className="text-2xl font-bold tracking-tight text-gray-900">
            {intPart}
            {decPart && <span className="font-medium text-gray-400">,{decPart}</span>}
          </span>
        </div>
      )}

      {sparkline && <Sparkline points={sparkline.points} color={sparkline.color} />}

      {bars && (
        <div className="mt-3 flex items-center gap-1">
          {bars.widths.map((w, i) => (
            <div
              key={i}
              className="h-1.5 rounded-full"
              style={{
                flex: w,
                backgroundColor:
                  i === 0 ? '#F4B400' : i === 1 ? '#FCC84D' : '#FEF3E2',
              }}
            />
          ))}
          {bars.labels && (
            <span className="ml-1.5 text-[10px] text-gray-400">{bars.labels}</span>
          )}
        </div>
      )}
    </div>
  )
}
