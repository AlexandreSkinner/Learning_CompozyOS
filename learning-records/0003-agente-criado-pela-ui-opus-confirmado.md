# Criou o revisor pela Web UI e confirmou o Opus no card

Criou o agente `revisor` pela aba Agents ("New agent"). A UI gravou o arquivo em `<projeto>/.compozy/profiles/default/agents/revisor/AGENT.md`, e não em `.compozy/agents/` como a Lição 2 dizia. O `agent info` mostra `Layer: project_profile`. O card da sessão mostrou "Opus 5.5 high", o que resolve a pendência do "Sonnet 5" da Lição 1: o `model:` do agente vale. A revisão saiu útil (achou o fallback silencioso para o modo 'I' em `get_parametro`). Durante a revisão, ele achou necessário mandar "não altere nada" no meio do turno.

**Evidence:** screenshots: AGENT.md na árvore de arquivos, sessão "Revisão de corretude…" com Opus 5.5 high, card na aba Agents, tela Instructions (tom, "Things it must never do", Starting instructions).
**Implications:** a UI de agentes é a via preferida dele, então ensinar pela UI e usar a CLI só para conferir. Ainda não informou o placar da Lição 2 nem o teste de recusar uma aprovação (passo 5). Perguntar.
