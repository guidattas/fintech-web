# Feature: TED OUT

## Propósito
Envio de TED — fluxo two-step (prepare → execute com PIN).

## Backend consumido
- `POST /ted-out/prepare`
- `POST /ted-out/execute`
- `GET /ted-out`

## Gotchas
- Mesma situação de bloqueio em sandbox que PIX OUT (provisão Paytime).
- **Execute é irreversível.**
- Requer dados bancários completos do recebedor (bank_code, routing_number, account_number, etc.) — ver tipos em `lib/types.ts`.
