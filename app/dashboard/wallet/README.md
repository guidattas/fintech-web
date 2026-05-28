# Feature: Wallet (Saldo)

## Propósito
Visualização do saldo da carteira (saldo disponível, bloqueado, total).

## Backend consumido
- `GET /wallet`

## Gotchas
- Valores em **centavos** vindos da Paytime; formatar.
- Em sandbox, o saldo costuma ficar em zero por longos períodos — crédito liquida em 30 dias e não há endpoint Paytime para depositar saldo manualmente em dev.
