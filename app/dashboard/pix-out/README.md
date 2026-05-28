# Feature: PIX OUT (Enviar)

## Propósito
Envio de PIX (saída) — fluxo two-step: validar chave + confirmar com PIN.

## Backend consumido
- `POST /pix-out/init` — valida chave, identifica recebedor
- `POST /pix-out/confirm` — efetiva débito (irreversível)
- `GET /pix-out` — histórico

## Gotchas
- ⚠️ **Bloqueado em sandbox Paytime** (erro `BNK000172` "Sem permissão"). Funcionalidade fica disponível na UI mas falha no backend. Provisão Paytime.
- **Confirm é irreversível** — UI deve exigir confirmação clara antes.
- Operação financeira → idempotência é obrigatória no backend (TODO, ver `producao_gaps.md`).
