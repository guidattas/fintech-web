'use client'

import { ReactNode } from 'react'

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
      className="flex flex-col items-center gap-3 rounded-lg border border-gray-200 bg-white p-6 text-center transition-all hover:border-yellow-400 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <div className="flex h-12 w-12 items-center justify-center text-2xl text-yellow-500">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-gray-900">{title}</h4>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </button>
  )
}
