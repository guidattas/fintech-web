# Feature: Estabelecimentos (Web)

## Propósito
Listagem (e seleção) de estabelecimentos vinculados ao usuário/credenciadora logada.

## Backend consumido
- `GET /establishments` (proxy local) ou `GET /paytime/establishments` (live)

## Gotchas
- Para representantes com **um único** estabelecimento, não é necessária — selecionar automaticamente. Para `ACQUIRER` (DATTAS) com **vários**, é onde escolhe contexto.
