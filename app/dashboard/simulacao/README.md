# Feature: Simulação de Taxas

## Propósito
Calcular taxas e valor líquido para crédito (parcelas), débito e PIX **antes** de cobrar.

## Backend consumido
- `POST /transactions/simulate` { flag_id, modality, interest, amount }

## Gotchas
- `flag_id` (bandeira) é número de 1 a 8 (exceto 7) — validado por `@IsIn` no backend.
- Valores em **reais** no formulário; backend converte para centavos antes de chamar Paytime.
- Resposta tem `simulation.credit` (array de parcelas), `simulation.debit`, `simulation.pix`.
- Útil para mostrar ao lojista quanto ele vai receber líquido.
