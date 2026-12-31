# MFE Editorial Worker

O Worker publica os endpoints usados pelo canal de atualidade do Me Faça Entender:

- `GET /health` — estado do serviço.
- `GET /feed?url=...` — proxy RSS com lista de domínios autorizados (`feeds.bbci.co.uk` e `news.google.com`), CORS restrito aos domínios oficiais do MFE e cache curto.
- `POST /translate-headlines` — tradução de manchetes para português europeu.
- `POST /explain` — geração de explicações editoriais originais com transparência sobre os limites do material de referência.

## Binding necessário

- Cloudflare Workers AI binding: `AI`
- Modelo: `@cf/qwen/qwen3.8-27b`

O Worker não reproduz reportagens completas protegidas. Usa os feeds como material de referência e gera texto editorial original. As fontes permanecem identificadas.

## Publicação

O código-fonte deste directório corresponde ao Worker `mfe-editorial` publicado em Cloudflare. Ao alterar o código, publicar com o binding AI preservado e confirmar o domínio `mfe-editorial.derielhamiltonsousafelix.workers.dev`.
