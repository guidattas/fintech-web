# Feature: Extrato

## Propósito
Visualização do extrato bancário do estabelecimento (entradas/saídas).

## Backend consumido
- `GET /wallet/extract`

## Status
⚠️ Parcial — paginação e filtros podem precisar de refinamento.

## Gotchas
- Valores vêm em **centavos** da Paytime; formatar com `formatCurrency` do `lib/format.ts`.
- Tipos no extrato: `FEES`, `PIX`, `TED`, `BILLET`, `P2P` com modalidade `IN`/`OUT`.
