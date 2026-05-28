# Feature: Transferências (consolidado)

## Propósito
Tela consolidada com histórico de transferências (PIX OUT + TED OUT) e atalhos para criar novas.

## Backend consumido
- `GET /wallet/transfers` (consolidado)
- Botões para `pix-out` e `ted-out`

## Gotchas
- Esta é uma tela de **agregação** — não duplicar lógica de pix-out/ted-out, apenas listar/agregar.
- Atalhos "PIX OUT" e "TED OUT" no header levam às features correspondentes.
