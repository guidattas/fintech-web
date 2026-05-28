# Web (Portal Cliente Movibank) — Convenção módulo-por-feature

Cada feature é um **módulo** com pasta própria em `app/dashboard/<feature>/` e README descrevendo propósito + backend consumido.

> Este é o portal **próprio** Movibank (não o white-label da Paytime). Estamos
> reconstruindo features do portal Paytime aqui, com nosso design e UX.
> Ver memória: `portal_cliente_arquitetura.md`.

## Features atuais

| Feature | Rota | Status | README |
|---|---|---|---|
| Login | `app/login/` | ✅ Implementado | [app/login/README.md](./app/login/README.md) |
| Dashboard (cards/métricas) | `app/dashboard/` | ✅ Implementado | [app/dashboard/README.md](./app/dashboard/README.md) |
| Estabelecimentos | `app/dashboard/establishments/` | ✅ | [app/dashboard/establishments/README.md](./app/dashboard/establishments/README.md) |
| Extrato | `app/dashboard/extrato/` | ⚠️ Parcial | [app/dashboard/extrato/README.md](./app/dashboard/extrato/README.md) |
| PIX (receber) | `app/dashboard/pix/` | ✅ | [app/dashboard/pix/README.md](./app/dashboard/pix/README.md) |
| PIX OUT (enviar) | `app/dashboard/pix-out/` | ⚠️ Bloqueado em sandbox | [app/dashboard/pix-out/README.md](./app/dashboard/pix-out/README.md) |
| TED OUT | `app/dashboard/ted-out/` | ⚠️ Mesmo bloqueio | [app/dashboard/ted-out/README.md](./app/dashboard/ted-out/README.md) |
| Transferências (consolidado) | `app/dashboard/transferencias/` | ✅ | [app/dashboard/transferencias/README.md](./app/dashboard/transferencias/README.md) |
| Simulação de taxas | `app/dashboard/simulacao/` | ✅ | [app/dashboard/simulacao/README.md](./app/dashboard/simulacao/README.md) |
| Transações (histórico) | `app/dashboard/transactions/` | ✅ | [app/dashboard/transactions/README.md](./app/dashboard/transactions/README.md) |
| Wallet | `app/dashboard/wallet/` | ✅ | [app/dashboard/wallet/README.md](./app/dashboard/wallet/README.md) |
| Settings | `app/dashboard/settings/` | ⚠️ Stub | — |

## Design
- Paleta Movibank: `lib/movibank-colors.ts` (primary yellow `#F4B400`, backgrounds escuros)
- Layout: `components/dashboard/` (Sidebar amarela, header com profile dropdown, FinancialSidebar à direita)

## Auth
- Token em `localStorage` (`web:access-token`)
- AuthGate (em `components/`) protege rotas
- `authApi.login` tenta `/auth/login-representante` primeiro, fallback `/auth/login`

## Como criar feature nova
Skill **`feature-modulo-novo`** — pergunta se vai no admin/web/mobile, se precisa de DB local, e scaffolda.

## Skills relacionadas
- `feature-modulo-novo`, `paytime-integracao-endpoint`, `paytime-portal-endpoint`
