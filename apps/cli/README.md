# Pingo CLI

Chat with your [Pingo](https://github.com/jussiesouto/pingo-v2) bots and delegate tasks from a terminal or script.

## Install

From the repository root, install the workspace dependencies first. The CLI requires Node.js 24 or later.

```sh
pnpm --filter @pingo/cli build
npm install --global ./apps/cli/dist
```

## Connect to Pingo

In Pingo, open **Settings → API keys** and create a key. Run `pingo login`
and enter your Pingo server URL and API key when prompted.

```sh
pingo login
pingo bots
```

## Chat and delegate tasks

Use a bot's exact name or the ID shown by `pingo bots`. The examples use a bot
named `Research`.

```sh
pingo chat Research "Summarize this week's release notes"
pingo task create Research "Compare these three vendors and report back"
pingo task get TASK_ID
pingo task wait TASK_ID
pingo task send TASK_ID "Include pricing in the comparison"
```

Replace `TASK_ID` with the ID printed by `pingo task create`. Add `--wait` to
`task create` or `task send` to wait in the same command. Add `--json` to bot,
chat, or task commands for machine-readable output. For scripts, set
`PINGO_URL` and `PINGO_API_KEY` to override the saved login.

Run `pingo --help` for command options. See the
[Pingo API documentation](https://github.com/jussiesouto/pingo-v2/blob/main/docs/bot-api.md)
for more on authentication, tasks, and callbacks.
