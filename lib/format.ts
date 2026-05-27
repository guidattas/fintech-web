export function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(iso))
}

export function transactionLabel(type: string) {
  const labels: Record<string, string> = {
    PIX_IN: 'PIX recebido',
    PIX_OUT: 'PIX enviado',
    CREDIT: 'Crédito',
    DEBIT: 'Débito',
    REFUND: 'Estorno',
    FEE: 'Taxa',
  }
  return labels[type] ?? type
}
