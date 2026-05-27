'use client'

import { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  defs,
  linearGradient,
  stop,
} from 'recharts'
import { MOVIBANK_COLORS } from '@/lib/movibank-colors'

const generateChartData = (days: number) => {
  const data = []
  for (let i = 0; i < days; i++) {
    const date = new Date()
    date.setDate(date.getDate() - (days - i))
    data.push({
      date: `${date.getDate()}/${date.getMonth() + 1}`,
      value: Math.floor(Math.random() * 1000) + 100,
    })
  }
  return data
}

interface TooltipProps {
  active?: boolean
  payload?: Array<{ value: number }>
  label?: string
}

const CustomTooltip = (props: TooltipProps) => {
  const { active, payload, label } = props
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-lg border border-gray-200 p-3 shadow-lg"
        style={{
          backgroundColor: MOVIBANK_COLORS.bg.white,
          borderColor: MOVIBANK_COLORS.primary.yellow,
          boxShadow: MOVIBANK_COLORS.shadows.lg,
        }}
      >
        <p
          className="text-xs font-semibold"
          style={{ color: MOVIBANK_COLORS.primary.yellow }}
        >
          {label}
        </p>
        <p
          className="text-sm font-bold"
          style={{ color: MOVIBANK_COLORS.text.primary }}
        >
          R$ {payload[0].value.toLocaleString('pt-BR')}
        </p>
      </div>
    )
  }
  return null
}

export function SalesChart() {
  const [period, setPeriod] = useState<7 | 30 | 90>(7)
  const data = generateChartData(period)

  const isActive = (days: number) => period === days

  return (
    <div
      className="group relative overflow-hidden rounded-xl border p-7 transition-all duration-300"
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

      <div className="relative z-10">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h3
            className="text-xl font-bold"
            style={{ color: MOVIBANK_COLORS.text.primary }}
          >
            Progressão de vendas
          </h3>
          <div className="flex gap-2">
            {[7, 30, 90].map((days) => (
              <button
                key={days}
                onClick={() => setPeriod(days as 7 | 30 | 90)}
                className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-300 ${
                  isActive(days) ? 'shadow-lg scale-105' : 'hover:shadow-md'
                }`}
                style={
                  isActive(days)
                    ? {
                        backgroundColor: MOVIBANK_COLORS.primary.yellow,
                        color: MOVIBANK_COLORS.text.primary,
                      }
                    : {
                        backgroundColor: MOVIBANK_COLORS.bg.light,
                        color: MOVIBANK_COLORS.text.tertiary,
                      }
                }
              >
                {days === 7 ? 'Último 7 dias' : `${days} dias`}
              </button>
            ))}
          </div>
        </div>

        <ResponsiveContainer width="100%" height={340}>
          <LineChart data={data} margin={{ top: 15, right: 30, left: -10, bottom: 15 }}>
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={MOVIBANK_COLORS.primary.yellow} stopOpacity={0.2} />
                <stop offset="95%" stopColor={MOVIBANK_COLORS.primary.yellow} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={MOVIBANK_COLORS.border.light}
              opacity={0.3}
            />
            <XAxis
              dataKey="date"
              stroke={MOVIBANK_COLORS.text.tertiary}
              style={{
                fontSize: '12px',
                fontWeight: 500,
              }}
            />
            <YAxis
              stroke={MOVIBANK_COLORS.text.tertiary}
              style={{
                fontSize: '12px',
                fontWeight: 500,
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="value"
              stroke={MOVIBANK_COLORS.primary.yellow}
              strokeWidth={3}
              dot={{
                fill: MOVIBANK_COLORS.primary.yellow,
                r: 5,
                opacity: 0.8,
              }}
              activeDot={{
                r: 8,
                opacity: 1,
              }}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
