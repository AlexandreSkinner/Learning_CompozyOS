# Dúvida: sessões em paralelo compartilham contexto?

Ao ler a Lição 5, perguntou se as sessões com agentes diferentes compartilham o contexto. Resposta: cada sessão tem a própria conversa (processo do provider, histórico e tokens). Elas só se comunicam pelo que está em disco (arquivos, Git, AGENT.md/skills, CLAUDE.md) ou por uma ação explícita (fork, continue --agent, side, arquivo de handoff). O worktree isola os arquivos, não a conversa, que já era isolada antes dele. A confusão provavelmente veio de misturar "isolamento de arquivos" com "isolamento de contexto".

**Evidence:** pergunta espontânea, antes de executar a Lição 5.
**Implications:** na Lição 5, pedir que ele confirme na prática (perguntar ao agente B o que o A escreveu). Cobrar com espaçamento: "o que um agente sabe da outra sessão?". Isso prepara o terreno para subagentes/orquestração, onde o filho recebe só o prompt.
