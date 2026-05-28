# Feature: Dashboard (Home)

## Propósito
Tela inicial do portal — cards de ação (Histórico, Extrato, Pagar, Link, PIX, Boletos), métricas de faturamento, gráfico de progressão de vendas, painel lateral com saldo e métodos de venda.

## Layout
- Sidebar amarela (`components/dashboard/sidebar.tsx`)
- Header com notificações + dropdown perfil (`header.tsx`)
- Conteúdo central: ActionCards + MetricCards + SalesChart
- FinancialSidebar (`financial-sidebar.tsx`) à direita

## Backend consumido
- `GET /wallet` (saldo)
- `GET /transactions` (futuro: métricas reais)

## Gotchas
- MetricCards hoje usam dados reais quando disponíveis; SalesChart usa dados simulados.
- Layout grid 3-col responsivo: sidebar | main | painel direito.

## Skills relacionadas
- `feature-modulo-novo` para adicionar cards/seções
