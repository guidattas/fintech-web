# Feature: Login (Web)

## Propósito
Tela de login do representante no portal cliente Movibank (web).

## Página
- `page.tsx` — formulário email+senha com paleta Movibank

## Fluxo
1. POST `/auth/login-representante` (com fallback `/auth/login`).
2. Token salvo em `localStorage`.
3. Redirect `/dashboard`.

## Gotchas
- Estilizado com paleta Movibank (`lib/movibank-colors.ts`) — não usar Radix UI aqui.
- Senha exige validação local hoje (bcrypt no backend). Migrar para `/oauth` portal Paytime quando for.
