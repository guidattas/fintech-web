'use client'

import { ReactNode } from 'react'

interface QuickAction {
  icon: ReactNode
  label: string
  onClick?: () => void
  highlighted?: boolean
}

interface QuickActionsProps {
  title?: string
  actions: QuickAction[]
  onCustomize?: () => void
}

export function QuickActions({
  title = 'Ações rápidas',
  actions,
  onCustomize,
}: QuickActionsProps) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[13px] font-bold uppercase tracking-wider text-gray-900">
          {title}
        </h2>
        {onCustomize && (
          <button
            onClick={onCustomize}
            className="text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors"
          >
            Personalizar
          </button>
        )}
      </div>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2.5">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={action.onClick}
            className={`flex flex-col items-center gap-2.5 rounded-2xl border p-4 pb-3.5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
              action.highlighted
                ? 'border-yellow-400 bg-gradient-to-b from-yellow-50 to-white'
                : 'border-gray-200 bg-white hover:border-yellow-300'
            }`}
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${
                action.highlighted
                  ? 'bg-yellow-400 text-gray-900'
                  : 'bg-yellow-50 text-yellow-700'
              }`}
            >
              {action.icon}
            </span>
            <span
              className={`text-xs leading-tight ${
                action.highlighted
                  ? 'font-bold text-gray-900'
                  : 'font-semibold text-gray-900'
              }`}
            >
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
