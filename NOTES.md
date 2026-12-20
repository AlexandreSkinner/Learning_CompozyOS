# Notes

- Ensinar em português (pt-BR).
- Prefere Web UI primeiro; CLI como apoio (daemon e registro de workspace hoje exigem CLI).
- Objetivos: codar/revisar, automatizar rotinas, vários agentes em paralelo.
- Ambiente (2026-12-06): compozy 0.8.3 em ~/.local/bin; ~/.compozy/config.toml com provider padrão `claude` (modelo claude-opus-5-5), `[permissions] mode = "approve-all"`; só existe o agente global `general`.
- As docs não descrevem a Web UI tela a tela: não inventar rótulos de botões. Pedir ao usuário que relate o que vê e registrar aqui.
- `compozy workspace add` grava `<projeto>/.compozy/workspace.toml` dentro do repo; decidir se vai pro .gitignore.
- Workspace do projeto já registrado com o nome `Indices_Financeiros` (ws_32972a0a9a43b8fe), não `indices` como na Lição 1.
- `compozy session list` sem flags esconde sessões stopped; usar `--all` (e `--include-archived`, `--all-workspaces`).

## Web UI observada (screenshot do usuário, 2026-12-06, v0.8.3)
- Barra do topo: seletor **All projects** ▾ | menus **Session · Go · Window · Help** | ícones à direita (layout, notificações, ⌘ palette).
- Abas: sessão aberta (ex.: `first-run`) · **Agents** · **Files** · **Tasks** · **Automations** · **Settings** · **+**.
- Painel de sessões: breadcrumb `Indices_Financeiros • first-run`, alternância **List / Kanban**, filtro "Filter sessions…", grupo por projeto com contador e **+** (nova sessão no projeto).
- Sidebar esquerda de ícones: sessões (chat), terminal `>_`, agentes (robô), árvore/worktrees, tasks, loops (↻), automations (⚡), arquivo, busca.
- Em cada mensagem: **Fork from here**, **Edit message**; resumo do turno "Worked for 8s · Read 2 files".
- Card da sessão mostra o modelo: **"Sonnet 5 high"**, embora o config.toml tenha `models.default = "claude-opus-5-5"`. Investigar na Lição 2 (campo `model` do AGENT.md).
- Aba **Agents** existe na UI: as docs não dizem se dá para criar/editar agentes por ela. Testar na Lição 2.

## Onde paramos (2026-12-06, dom 19:52)
- Lição 1 concluída (LR 0001, 0002). Lição 2 criada mas NÃO iniciada; o daemon está desligado.
- Ao retomar: começar pelo aquecimento da Lição 2 (retrieval espaçado de stop/archive/remove) e pedir placar, modelo no card, aprovação na UI e o que a aba Agents faz.

## Sessão 2026-12-07 (dom 22:20)
- As aulas agora rodam DENTRO do CompozyOS: workspace `Treinamento` (ws_5476fa657847c7f9) = esta pasta; sessão do agente `general`. Daemon já ligado.
- `compozy agent list` mostra agentes embutidos da categoria CompozyOS: `code_implementer`, `orchestrator` (permissions auto), `reviewer`, `spec_conductor`. Existe um `reviewer` embutido: o nosso `revisor` é o específico do projeto.
- A sessão `first-run` não aparece mais em `session list --all --all-workspaces` (removida?). Perguntar.
- Lição 2 ainda não iniciada: `.compozy/agents/` não existe no Indices_Financeiros.

## Sessão 2026-12-08 (ter)
- CLI agora é **0.8.4**.
- Agente criado pela UI fica em `<projeto>/.compozy/profiles/default/agents/<nome>/AGENT.md` (Layer project_profile). A UI reordena o frontmatter.
- Tela Agents → agente → **Instructions**: editor ("Tell X what you want…"), **How it should sound** (Direct/Friendly/Formal/Your own), **Things it must never do** (sugestões: Merge anything on its own, Delete files, Message people outside the team), exemplos (Keep issues moving, Review pull requests, Write a weekly update), **Advanced**, **Starting instructions** (= corpo do AGENT.md). O editor de cima apareceu vazio mesmo com o corpo preenchido: não sei se é bug ou outro campo.
- Aba Agents mostra **On-demand** (Code implementer, General, Reviewer, Revisor de Código, Spec conductor) e uma seção acima com um agente "Waiting to be added to a project" (provavelmente o orchestrator, always_on?).
- Fusos: `defaults.timezone` e `automation.timezone` = America/Sao_Paulo. Nenhum automation job existia em 2026-12-08.
- Skills pessoais aparecem com origem `agents` (~/.agents/skills). Fonte `claude` desligada.
- Docs NÃO dizem o que acontece com aprovações numa execução de automação sem ninguém olhando. A Lição 4 pede para observar.
- Lições 3 (agente × skill) e 4 (job agendado do revisor) criadas, não iniciadas.
- Próxima após a 4: paralelismo/worktrees (último item da missão). Ainda não pesquisado.

## Sessão 2026-12-12 (sex)
- Perguntou "qual a próxima lição?". Ainda não existe `.compozy/skills/` no Indices_Financeiros, então a Lição 3 não foi feita. Abri a Lição 3 e pedi o aquecimento dela.
- Continuam pendentes da Lição 2: o placar e o teste de recusar uma aprovação.
- Criei `index.html` (página introdutória + índice). A cada lição nova: adicionar um `.card` em `.cards` (categoria `.cat daemon|agente|skill|automacao|paralelo|ref`, status `.status feita|proxima|pronta|planejada`, `.card.next` na próxima). Usuário pediu layout em grade de cards (estilo dark de referência), mas com as cores claras originais. As lições e as colas têm link de volta para o índice.

## Sessão 2026-12-12 (sáb), Lição 5
- CLI agora é **0.8.7**.
- Usuário pediu para pular para a Lição 5 (worktrees), com as Lições 3 e 4 ainda por fazer. No índice, 3 e 4 ficaram como "Pendente" e a 5 como "Agora".
- Indices_Financeiros: branch padrão `master`, remoto no GitHub, raiz limpa. O `.gitignore` ignora `.compozy` **inteiro** (linha 130), então o AGENT.md do revisor e as skills NÃO entram no checkout de um worktree. As docs dizem que os agentes vêm do workspace. Confirmar na prática se o revisor aparece numa sessão de worktree.
- Não há `copy_list` configurado, então o `.env` (Oracle) não vai para os worktrees. Isso importa quando um agente for rodar o projeto num worktree. Bom tema para a lição de entrega/configuração.
- A Lição 5 pede: onde fica o "New worktree…" na UI, a branch que a UI cria, a aposta e o erro do passo 6 e o que aparece no Kanban.
- O usuário sugeriu uma lição só sobre sessão (relação com agentes, automação etc.) e pediu o "ciclo de vida da session". Criei a Lição 6 (conceito-base), marcada como "Agora" no índice, com a recomendação de fazê-la antes da parte prática da 5. Ela usa a sessão desta aula (sess-449faa365f725afe) e faz fork da revisão sess-9ac6c6bc8932eff2.
- Ele aprende bem com perguntas de "modelo mental" (agente×skill, contexto por sessão). Vale manter lições conceituais curtas entre as práticas.
- Lição 7 (Loop/Goal) criada a pedido. A prática: /goal no worktree `goal-cobertura` para levar `src/transformers/date_converter.py` de 95% (linhas 118 e 133) a 100%. O comando-juiz foi testado e falha hoje, como esperado. O YAML da lição foi validado com `compozy loop validate`, e `start` precisa de `- kind: cli`, não de `- cli`.
- Armadilhas do projeto: o `pytest.ini` tem addopts com `--cov=src` (use `-o addopts=""`); o `venv/` fica fora dos worktrees.
- Próxima lição natural de Loops: prender um Loop a um worktree (docs: /docs/worktrees/loop-environments/, ainda não lida) e agendá-lo.
- Ordem sugerida agora: 6 → 5 → 7 (3 e 4 seguem pendentes).
- Ele prefere criar Loops pedindo ao general (LR 0006). Ensinar a revisar o YAML gerado antes do run.
- **Diagramas: sempre em Mermaid** (o usuário achou os ASCII feios). Componente `assets/diagram.js` + `assets/vendor/mermaid.min.js` (v11.17.2, local, funciona offline). Use `<figure class="fig"><pre class="mermaid">` com `<` escapado + `<figcaption>`, e as classes `ok`, `bad`, `accent`, `muted`, `q`, `ficha` (classDef no fim do diagrama). Evite losangos `{}` para perguntas longas: use `("…"):::q`. Confira cada diagrama com o Chrome headless (`--virtual-time-budget=8000`). O `.diagram` antigo fica só para texto monoespaçado.
- Lição 8 (orquestração) criada a pedido. A CLI reporta 0.8.7, mas já removeu Tasks ("removed in v0.9.0"). NÃO ensinar Tasks. Extensões ativas: forge-github (sem GITHUB_TOKEN), open-design, spec-cycle, swarm. Agentes prontos: orchestrator (always_on, permissions auto), code_implementer, reviewer e spec_conductor (on_demand, herdam approve-all).
- Candidatas a próximas lições: orchestrator always-on com work log; spec_conductor; Loop per_run agendado; swarm (sem docs: explorar com o usuário).

## Sessão 2026-12-15 (ter)
- A pedido, criei o anexo `reference/onde-ficam-os-agentes.html` (mapa dos AGENT.md: global `general`; extensões spec-cycle/open-design/swarm; os `revisor` de projeto no Indices_Financeiros e no Nota_Fiscal) e linkei no índice e no agent-md.html.
- Agora também existe o `revisor` no **Nota_Fiscal** (on_demand, Opus 5.5 high, approve-reads, focado nos riscos fiscais). O `.gitignore` do Nota_Fiscal também ignora `.compozy/` (linha 49).
- O daemon estava desligado nesta sessão.
- Perguntou "tem ainda algum tópico do compozy para aprender?". Respondi com: o que falta da missão (Lição 4, automação, que é critério de sucesso; Lição 3; pendências da 2) e os tópicos novos agrupados (automação por evento/webhook, forge-github + PR, orchestrator always-on + heartbeat, hooks/MCP, config por workspace). Recomendei a Lição 4. Aguardando a escolha dele.
- Escolheu "ir direto para os tópicos novos". Criei a **Lição 9** (gatilho de webhook no Indices_Financeiros → revisor) e `reference/gatilhos.html`, além do componente `assets/dispara-webhook.sh` (assina e envia; aceita DELIVERY_ID, TS e PORT).
- Testei de verdade na CLI **0.8.8** (gatilhos temporários no Treinamento, já apagados): a flag é `--webhook-secret-value` (as docs dizem `--webhook-secret`); `{{ .Data.indice }}` funciona; 401 `signature invalid` / `outside freshness window`; 409 `trigger disabled` / `delivery already processed`; o curl ESPERA o run terminar (≈10 s com o general). Esse é o gabarito da aposta do passo 4. A sessão nasce com o nome do gatilho e para sozinha ao final. Sobrou a sessão de teste `sess-876dddacfd7490b9` (teste-professor) no Treinamento.
- Os IDs de workspace mudaram: Indices_Financeiros = `ws_cce1e1c2de9a693d`, Nota Fiscal = `ws_7cb4a989a818c5a2` (default agent `code_implementer`), Treinamento = `ws_5476fa657847c7f9`.
- `jq` não está instalado: use `python3 -I -c` para ler JSON.
- Próximo passo combinado da Lição 9: o coletor (Windows, C:\TM_EXECUTAVEL) chamar o webhook ao falhar. Nada disso foi testado: Windows → WSL `localhost:2123`. Mudança de código em branch `feature/`.
- Ordem dos tópicos novos depois da 9: forge-github + PR → orchestrator always-on + heartbeat → spec_conductor → config por workspace → hooks/MCP.

## Sessão 2026-12-16 (qua)
- CLI agora é **0.8.9**.
- Não entendeu o comentário "identidade (o caminho não conta)" no esqueleto do SKILL.md. Reescrevi como "é o nome da skill (o nome da pasta é ignorado)" e pus no `reference/skill-md.html` uma seção com um teste real: com a pasta `pasta-qualquer/` e `name: nome-de-verdade`, `skill view nome-de-verdade` funciona e `skill view pasta-qualquer` dá `skill not found`. Duas pastas na mesma camada com o mesmo `name` viram uma skill só, sem aviso (`where`: ALSO none). As skills de teste foram apagadas.
- Lição: evitar jargão curto em comentários de código ("identidade", "caminho não conta"). Escrever a frase inteira.
- Para o `skill list/view/info` deste workspace, rode sem `--workspace "$PWD"` (com ele, a skill não apareceu).

## Sessão 2026-12-19 (sáb)
- CLI agora é **0.8.12**. A flag `--webhook-secret-value` continua igual (a Lição 9 segue válida). Não existe `compozy daemon status`: para saber se o daemon está de pé, use `curl localhost:2123`.
- O curso virou repositório no GitHub (`Learning_CompozyOS`, remoto SSH). Foram criados o README e o `.gitignore` (com `.compozy/`), e a pasta aninhada `CompozyOS/` foi apagada.
- Perguntou de novo "qual a próxima lição?". É a 9. Começou a Lição 9 e acertou o aquecimento (A1, B1).
- Pré-requisitos conferidos: `revisor` em `Indices_Financeiros/.compozy/profiles/default/agents/revisor/AGENT.md` (Opus 5.5, approve-reads); `logs/` com log de 2026-12-19. A branch atual do Indices_Financeiros é `docs/remove-chrome-selenium-documentacao`.
- **Onde paramos:** ele vai seguir a Lição 9 a partir do passo 1 (daemon, segredo, `triggers create`) DENTRO do CompozyOS (sessão no workspace Treinamento), para não alternar entre IDEs. Pedir: o `trg-…`, onde o gatilho aparece na Web UI (On events?) e a aposta do passo 4 (gabarito: o curl espera o run terminar). Depois, os três códigos do passo 6 (409, 401, 401) e se a aprovação travou sem ninguém olhando.
