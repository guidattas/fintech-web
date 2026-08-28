'use client'

import { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

type Period = '7d' | '30d' | '90d' | 'ano'

const periods: { key: Period; label: string; days: number }[] = [
  { key: '7d', label: '7d', days: 7 },
  { key: '30d', label: '30d', days: 30 },
  { key: '90d', label: '90d', days: 90 },
  { key: 'ano', label: 'Ano', days: 365 },
]

function generate(days: number) {
  const arr: { date: string; value: number }[] = []
  const now = new Date()
  const step = Math.max(1, Math.floor(days / 30))
  for (let i = days; i >= 0; i -= step) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    arr.push({
      date: `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1)
        .toString()
        .padStart(2, '0')}`,
      value: Math.floor(600 + Math.random() * 2200 + Math.sin(i / 5) * 500),
    })
  }
  return arr
}

interface TooltipInner {
  active?: boolean
  payload?: Array<{ value: number; payload: { date: string } }>
}

function ChartTooltip({ active, payload }: TooltipInner) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="rounded-lg border border-yellow-300 bg-white px-3 py-2 shadow-lg">
      <div className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
        {payload[0].payload.date}
      </div>
      <div className="text-sm font-bold text-gray-900">
        R$ {payload[0].value.toLocaleString('pt-BR')}
      </div>
    </div>
  )
}

export function SalesChartCompact() {
  const [period, setPeriod] = useState<Period>('30d')
  const data = useMemo(
    () => generate(periods.find((p) => p.key === period)!.days),
    [period],
  )

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 lg:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-gray-900">Progressão de vendas</h3>
          <p className="text-xs text-gray-500 mt-0.5">
            {period === '7d'
              ? 'Últimos 7 dias'
              : period === '30d'
                ? 'Últimos 30 dias'
                : period === '90d'
                  ? 'Últimos 90 dias'
                  : 'Últimos 12 meses'}
          </p>
        </div>
        <div className="flex rounded-lg bg-gray-100 p-0.5 text-xs font-semibold">
          {periods.map((p) => (
            <button
              key={p.key}
              onClick={() => setPeriod(p.key)}
              className={`px-2.5 py-1.5 rounded-md transition-all ${
                period === p.key
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="salesArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F4B400" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#F4B400" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="2 4" stroke="#F0F0EE" vertical={false} />
          <XAxis
            dataKey="date"
            stroke="#9CA3AF"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#9CA3AF"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: '#F4B400', strokeDasharray: '3 3' }} />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#F4B400"
            strokeWidth={2.5}
            fill="url(#salesArea)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
