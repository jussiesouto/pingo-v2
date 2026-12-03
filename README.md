# Pingo Open Source

<img src="apps/web/public/icon-192.png" width="96" alt="Pingo">

O Pingo Open Source permite criar agentes de IA com memória, rotinas e um computador de trabalho. Você pode conversar com eles no navegador, no desktop ou no celular e conectar o provedor de modelos da sua escolha.

[Baixar para o computador](#baixar-para-o-computador) · [Instalar na VPS com Docker](#instalar-na-vps-com-docker) · [Ver o Pingo em uso](#o-pingo-em-uso)

## Baixar para o computador

| Sistema | Instalador da prévia 0.16.0 | Como instalar |
| --- | --- | --- |
| Windows 10 ou 11 (64 bits, x64) | [Baixar para Windows (.exe)](https://github.com/jussiesouto/pingo-v2/releases/download/v0.16.0/Pingo-v2-Setup-0.16.0.exe) | Abra o instalador. Esta prévia ainda não tem assinatura de editor. |
| Mac (Apple Silicon ou Intel) | [Baixar para Mac (.dmg)](https://github.com/jussiesouto/pingo-v2/releases/download/v0.16.0/Pingo-Open-Source-0.16.0-mac-universal.dmg) | Abra o arquivo e arraste o Pingo para **Aplicativos**. |

Ao abrir o Pingo, escolha **Este computador** para rodar o servidor localmente ou **Instância existente** para conectar sua VPS. As [versões publicadas no GitHub](https://github.com/jussiesouto/pingo-v2/releases) incluem as notas de lançamento e as somas de verificação.

## Instalar na VPS com Docker

Na VPS Linux com Docker Engine 26 ou superior, o plugin Docker Compose, `curl` e OpenSSL, execute com um usuário que possa usar o Docker. O instalador baixa as imagens, gera as chaves da instalação e inicia os serviços.

```bash
mkdir -p pingo && cd pingo &&
curl -fL https://github.com/jussiesouto/pingo-v2/releases/download/v0.16.0/install-pingo-open-source-vps.sh -o install-images.sh &&
bash install-images.sh
```

Por padrão, o Pingo escuta na porta 5173 da própria VPS. Para abrir no navegador do seu computador, execute o comando abaixo **no computador**, substituindo `usuario@IP_DA_VPS` pelo seu acesso SSH. Mantenha a conexão aberta e acesse [http://127.0.0.1:5173](http://127.0.0.1:5173). Para usar um domínio com HTTPS, siga o [guia de hospedagem](./docs/self-host.md#published-images-no-checkout).

```bash
ssh -N -L 5173:127.0.0.1:5173 usuario@IP_DA_VPS
```

## O Pingo em uso

Na conversa abaixo, Brisa transforma um pedido em uma pauta de reunião.

![Conversa de exemplo na área de trabalho do Pingo](./docs/screenshots/readme/conversa-pt.png)

A rotina **Pauta da manhã** agenda esse trabalho para as 9h nos dias úteis.

![Editor de rotinas do Pingo com uma tarefa agendada para os dias úteis](./docs/screenshots/readme/routines.png)

<details>
<summary>Ver a tela de primeiro acesso no computador</summary>

<img src="./docs/screenshots/readme/desktop-pt.png" width="640" alt="Boas-vindas ao Pingo com as opções Este computador e Instância existente">

</details>

## Executar a partir do código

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

Comece pelo [primeiro agente](./docs/getting-started.md), veja como configurar [modelos](./docs/models.md) e como os [agentes trabalham em grupo](./docs/groups.md). O [guia em inglês](./README.en.md) contém as instruções de desenvolvimento.

## Licença

Esta distribuição inclui a [licença Apache 2.0](./LICENSE) e os [avisos de autoria e de terceiros](./NOTICE).
