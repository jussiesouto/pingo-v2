# Pingo v2

<img src="apps/web/public/icon-192.png" width="96" alt="Pingo">

Edição open source do Pingo baseada no [Rakazo](https://github.com/elie222/rakazo). O Pingo reúne agentes de IA, conversas e computadores de trabalho. Esta edição aplica a identidade visual do Pingo à base do Rakazo.

## Executar o código do fork

Com Node e pnpm nas versões indicadas em `package.json`, rode na raiz do repositório:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra o endereço local indicado no terminal. Para testar no Electron, mantenha esse servidor em execução e abra outro terminal na raiz:

```sh
RAKAZO_WEB_URL=http://127.0.0.1:5173 pnpm --filter @rakazo/desktop dev
```

A [documentação da base](./README.rakazo.md) descreve os pré-requisitos, a configuração dos modelos e as plataformas. Os serviços, imagens de instalação e downloads citados nela pertencem ao projeto Rakazo.

## Licença

O código da base é distribuído sob a [Apache License 2.0](./LICENSE). Os [avisos de atribuição](./NOTICE) acompanham esta distribuição.
