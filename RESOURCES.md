# CompozyOS Resources

## Knowledge

- [Docs oficiais — índice](https://compozy.com/docs/)
  Ponto de partida, sem versão indicada (lido em 2026-12-06, CLI local 0.8.3). Use para: visão geral e navegação.
- [Quick Start](https://compozy.com/docs/getting-started/quick-start/)
  Daemon, workspace, primeira sessão e como parar. Use para: o ciclo básico.
- [Web UI](https://compozy.com/docs/getting-started/web-ui/)
  Endereço (localhost:2123), troca de porta. Página curta: **não** descreve as telas passo a passo.
- [Workspaces](https://compozy.com/docs/workspaces/) e [Resolver](https://compozy.com/docs/workspaces/resolver/)
  O que é um workspace, onde fica registrado, arquivar/remover. Use para: registrar projetos.
- [User scope](https://compozy.com/docs/user-scope/)
  Trabalho que não pertence a nenhum projeto.
- [Sessions lifecycle](https://compozy.com/docs/sessions/lifecycle/)
  Estados da sessão, parar, arquivar, retomar. Use para: entender stop vs. archive.
- [Your first agent](https://compozy.com/docs/getting-started/first-agent/)
  Tutorial de AGENT.md. Use para: a lição de criar agente.
- [Agent definitions](https://compozy.com/docs/agents/definitions/)
  Todos os campos do frontmatter e a ordem de descoberta (workspace → raízes extras → global).
- [Providers](https://compozy.com/docs/agents/providers/)
  Claude, Codex, Gemini etc.; autenticação `native_cli`/`bound_secret`.
- [CLI reference](https://compozy.com/docs/cli/)
  Referência dos comandos. Complementar com `compozy <cmd> --help` local.
- [Skills Overview](https://compozy.com/docs/skills/) · [SKILL.md](https://compozy.com/docs/skills/skill-md/) · [Sources](https://compozy.com/docs/skills/sources/)
  O que é skill, catálogo sob demanda, precedência, fontes `agents`/`claude`. Use para: agente × skill.
- [Automation](https://compozy.com/docs/automation/) · [Webhooks](https://compozy.com/docs/automation/webhooks/) · [React when a session fails](https://compozy.com/docs/automation/react-when-a-session-fails/) · [Suggestions](https://compozy.com/docs/automation/suggestions/) · [Schedules](https://compozy.com/docs/automation/schedules/) · [Events](https://compozy.com/docs/automation/events/) · [Tutorial: agente toda manhã](https://compozy.com/docs/automation/run-an-agent-every-morning/)
  Jobs (agendados) × triggers (eventos), cron, fuso, catch-up, retries, status. Obs.: `/docs/automations/` (plural) dá 404.
  Webhooks, events, react-when-a-session-fails e suggestions lidas em 2026-12-15 (Lição 9). Na CLI 0.8.8 a flag é `--webhook-secret-value`.
- [Profiles](https://compozy.com/docs/profiles/) · [File locations](https://compozy.com/docs/configuration/file-locations/)
  Profiles e caminhos `profiles/<p>/agents|skills`.
  Lidas de novo em 2026-12-15 (com Agent definitions) para o anexo "onde ficam os agentes". Agentes de extensão são candidatos globais. `[agents.overrides.<nome>]` muda permissions/model sem copiar o AGENT.md. As docs não deixam clara a posição dos agentes de profile na precedência.
- [Loops](https://compozy.com/docs/loops/)
  Definições "goal → verify → stop". Uma automação pode disparar um loop.
- [Código-fonte no GitHub](https://github.com/compozy/compozy)
  Use para: issues, changelog e comportamento não documentado.

## Wisdom (Communities)

- [GitHub — compozy/compozy (issues/discussions)](https://github.com/compozy/compozy)
  Único canal encontrado até agora. Use para: dúvidas de comportamento e bugs.

## Gaps
- Guia passo a passo da Web UI (rótulos, telas) não existe nas docs — aprender explorando e registrar em NOTES.md.
- Notas específicas de WSL2 não encontradas.
- Não lidas ainda: worktrees/paralelismo, webhooks, suggestions.
- Comportamento de aprovações durante uma automação sem ninguém olhando: não documentado.
- Nenhuma comunidade (Discord/fórum) encontrada.
- [Worktrees](https://compozy.com/docs/worktrees/) · [Create and adopt](https://compozy.com/docs/worktrees/create-and-adopt/) · [Navigation](https://compozy.com/docs/worktrees/navigation/) · [Assisted exit](https://compozy.com/docs/worktrees/assisted-exit/) · [Removal and recovery](https://compozy.com/docs/worktrees/removal-and-recovery/) · [Configuration](https://compozy.com/docs/worktrees/configuration/)
  Lidas em 2026-12-12 (CLI 0.8.7). Use para: agentes em paralelo (Lição 5). Não lidas: concepts, loop-environments, agent-surface. Nenhuma página fala do Kanban da UI.
- [Sessions](https://compozy.com/docs/sessions/) · [Lifecycle](https://compozy.com/docs/sessions/lifecycle/) · [Subagents](https://compozy.com/docs/sessions/subagents/) · [Safe spawn](https://compozy.com/docs/sessions/safe-spawn/)
  Lidas em 2026-12-12. Use para: estados (4: starting/active/stopping/stopped), badges, archive/remove, origens (user/system/coordinator/spawned; fork/continue), pai/filho. Não lidas: permissions, resume, orchestration.
- [Loops](https://compozy.com/docs/loops/) · [Goals](https://compozy.com/docs/loops/goals/) · [Goal node](https://compozy.com/docs/loops/goal-node/) · [Guardrails](https://compozy.com/docs/loops/guardrails/) · [DSL](https://compozy.com/docs/loops/dsl-reference/) · [Authoring](https://compozy.com/docs/loops/authoring/) · [Running](https://compozy.com/docs/loops/running/) · [Human requests](https://compozy.com/docs/loops/human-requests/)
  Lidas em 2026-12-12. Use para: Lição 7. Não lidas: loop-environments (worktrees), visual-editor, catalog, ratchet, failure-handling. Os padrões de `[goals]` (max turns) não foram encontrados.
- [Orchestration](https://compozy.com/docs/sessions/orchestration/) · [Subagents](https://compozy.com/docs/sessions/subagents/) · [Isolated subagents](https://compozy.com/docs/sessions/isolated-subagents/) · [Deliver small work](https://compozy.com/docs/examples/deliver-small-work/) · [Deliver a spec](https://compozy.com/docs/examples/deliver-a-spec/)
  Lidas em 2026-12-12. Use para: Lição 8. A página /docs/tasks/ dá 404: Tasks foram removidas na v0.9.0 (a CLI confirma). A extensão `swarm` está ativa, mas não tem página nas docs.
- Mapa das docs (levantado em 2026-12-15; são 864 páginas e as sidebars aparecem incompletas). Ainda não cobertas:
  [Heartbeat](https://compozy.com/docs/agents/heartbeat/) (instâncias always-on: check-ins, pausa, orçamento diário) · [Soul](https://compozy.com/docs/agents/soul/) (persona SOUL.md) · [Capabilities](https://compozy.com/docs/agents/capabilities/) · [Model catalog](https://compozy.com/docs/agents/model-catalog/) · [Provider usage](https://compozy.com/docs/agents/provider-usage/) ·
  [React when a session fails](https://compozy.com/docs/automation/react-when-a-session-fails/) · [Webhooks](https://compozy.com/docs/automation/webhooks/) · [Suggestions](https://compozy.com/docs/automation/suggestions/) ·
  [Hooks](https://compozy.com/docs/hooks/) · [MCP](https://compozy.com/docs/mcp/) · [Tools](https://compozy.com/docs/tools/) · [Extensions](https://compozy.com/docs/extensions/) · [Secrets](https://compozy.com/docs/extensions/secrets/) · [Marketplace](https://compozy.com/docs/marketplace/) ·
  [config.toml](https://compozy.com/docs/configuration/config-toml/) (merge: global → `<workspace>/.compozy/config.toml`; `[attention]` = notificações) · [Vault](https://compozy.com/docs/configuration/vault/) · [Terminal](https://compozy.com/docs/terminal/) · [Files](https://compozy.com/docs/files/) · [Use cases](https://compozy.com/docs/use-cases/).
  A memória de agente foi removida (ver [Migration](https://compozy.com/docs/migration/)).
