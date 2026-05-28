# Feature: PIX (Receber)

## Propósito
Criar cobrança PIX (gera QR Code para o pagador) — PIX IN.

## Backend consumido
- `POST /pix/create` { amount, description, provider }

## Gotchas
- `provider` aceita `auto | fake | paytime` — em dev sem Paytime, `fake` gera cobrança simulada.
- Resposta inclui `qr_code_text` / `copy_paste` / `emv` — usar o primeiro disponível.
- Para envio (PIX OUT), ver feature `pix-out`.
