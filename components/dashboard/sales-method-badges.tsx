'use client'

interface SalesMethod {
  name: string
  status: 'HABILITADO' | 'DESABILITADO'
}

const methods: SalesMethod[] = [
  { name: 'VENDA PRESENCIAL', status: 'HABILITADO' },
  { name: 'VENDA ONLINE', status: 'HABILITADO' },
  { name: 'TAP ON PHONE', status: 'HABILITADO' },
]

export function SalesMethodBadges() {
  return (
    <div className="space-y-2">
      {methods.map((method) => (
        <div key={method.name} className="flex items-center justify-between py-2">
          <p className="text-sm text-gray-600">{method.name}</p>
          <span className="inline-block rounded bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
            {method.status}
          </span>
        </div>
      ))}
    </div>
  )
}
