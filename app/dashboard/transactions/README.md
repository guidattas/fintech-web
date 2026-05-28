# Feature: Transações (Histórico)

## Propósito
Listagem de transações do estabelecimento (vendas, recebimentos).

## Backend consumido
- `GET /transactions` (proxy local) ou `GET /paytime/transactions` (live)

## Gotchas
- Hoje lê da tabela local `Transaction`. Plano: migrar para live + cache (ver `arquitetura_dados.md`).
- Status: PAID, PENDING, REFUSED, REFUNDED, etc. — mapear para badges visuais.
