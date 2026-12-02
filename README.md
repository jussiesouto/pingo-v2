# Pingo v2

<img src="apps/web/public/icon-192.png" width="96" alt="Pingo">

O Pingo Open Source permite criar agentes de IA com memória, rotinas e um computador de trabalho. Você pode conversar com eles no navegador, no desktop ou no celular e conectar o provedor de modelos da sua escolha.

## Executar localmente

Instale Node.js 24.15 ou superior na linha 24, ou Node.js 26 ou superior. Use a versão do pnpm indicada em `package.json`. O ambiente de desenvolvimento usa Docker ou um PostgreSQL local.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra o endereço mostrado no terminal. Para usar o Electron com esse mesmo servidor, execute em outro terminal, ajustando a porta se necessário.

```sh
PINGO_WEB_URL=http://127.0.0.1:5173 pnpm --filter @pingo/desktop dev
```

## Documentação

Comece pelo [primeiro agente](./docs/getting-started.md), veja como configurar [modelos](./docs/models.md) e como os [agentes trabalham em grupo](./docs/groups.md). Para instalar a edição open source em um servidor, consulte o [guia de hospedagem](./docs/self-host.md). O [guia em inglês](./README.en.md) contém as instruções de desenvolvimento.

## Licença

Esta distribuição inclui a [licença Apache 2.0](./LICENSE) e os [avisos de autoria e de terceiros](./NOTICE).
