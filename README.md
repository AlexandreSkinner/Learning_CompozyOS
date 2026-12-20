# CompozyOS — Curso prático

Material de estudo, em português (pt-BR), para aprender a usar o
[CompozyOS](https://compozy.com/docs/) como **painel de controle de agentes de IA**
nos projetos reais (ex.: `Indices_Financeiros`, `Nota_Fiscal`).

O curso é feito de lições curtas em HTML, colas de referência e registros do que foi
aprendido. As aulas rodam **dentro do próprio CompozyOS**: esta pasta está registrada
como o workspace `Treinamento`.

## Objetivo

Usar o CompozyOS (no WSL2/Ubuntu 24.04) para ter agentes que codam e revisam, rotinas
automatizadas e vários agentes em paralelo, sem ficar preso a um terminal. A Web UI é a
interface principal; a CLI fica como apoio.

O curso está concluído quando for possível:

- iniciar e parar o daemon e abrir a Web UI sem consultar nada;
- registrar uma pasta de projeto como workspace e abrir sessões nela;
- criar um agente próprio do projeto (ex.: revisor de código) com provider, modelo e
  permissões adequados;
- configurar uma automação (agendada ou por gatilho) para uma rotina de um projeto;
- rodar várias sessões e agentes em paralelo (worktrees) e acompanhar tudo pela Web UI.

Ficam de fora, por enquanto: Compozy Cloud, acesso remoto e o desenvolvimento de
extensões próprias. A missão completa está em [`MISSION.md`](MISSION.md).

## Como usar

Não há build nem dependências: tudo é HTML estático e funciona offline (o Mermaid está
em `assets/vendor/`).

1. Abra o [`index.html`](index.html) no navegador. Ele tem a introdução e os cards de
   todas as lições e colas, com o status de cada uma.
2. Siga a lição marcada como próxima. Cada lição tem aquecimento, passos práticos,
   apostas ("o que você acha que vai acontecer?") e um quiz.
3. Para praticar, ligue o daemon e abra a Web UI:

   ```bash
   compozy daemon start          # Web UI em http://localhost:2123
   compozy session list --all    # sem --all, as sessões paradas não aparecem
   compozy daemon stop           # pare as sessões antes de desligar o daemon
   ```

## Estrutura de pastas

```
.
├── README.md             # este arquivo
├── MISSION.md            # por que o curso existe, critérios de sucesso, restrições
├── NOTES.md              # diário do curso: ambiente, versões da CLI, achados, onde paramos
├── RESOURCES.md          # docs oficiais lidas, com data, para que servem e lacunas
├── index.html            # página inicial: introdução e índice em cards
├── lessons/              # lições práticas, numeradas
├── reference/            # colas e anexos de consulta rápida
├── learning-records/     # registros de aprendizado (erros, dúvidas, marcos)
├── assets/               # CSS, componentes JS e scripts usados pelas páginas
│   ├── style.css
│   ├── quiz.js
│   ├── diagram.js
│   ├── dispara-webhook.sh
│   └── vendor/mermaid.min.js
├── .gitignore            # ignora a pasta .compozy/
└── .compozy/             # registro local do workspace do CompozyOS (fora do Git)
```

### `lessons/`

Uma página por lição, no formato `NNNN-titulo-em-kebab-case.html`.

| # | Lição | Tema |
|---|-------|------|
| 1 | [Ligar, abrir um projeto e parar](lessons/0001-ligar-abrir-parar.html) | daemon, workspace, sessão |
| 2 | [Criar um agente revisor](lessons/0002-agente-revisor.html) | AGENT.md, modelo, permissões |
| 3 | [Agente ou skill?](lessons/0003-agente-ou-skill.html) | quem age × como se faz |
| 4 | [Revisão agendada](lessons/0004-revisao-agendada.html) | automação por cron |
| 5 | [Vários agentes em paralelo](lessons/0005-agentes-em-paralelo.html) | worktrees |
| 6 | [Sessão: o ciclo de vida](lessons/0006-sessao-ciclo-de-vida.html) | stop, archive, remove, fork |
| 7 | [Loop: trabalhar até ficar verde](lessons/0007-loop-goal.html) | Loops e `/goal` |
| 8 | [Orquestração](lessons/0008-orquestracao.html) | um agente divide, distribui e confere |
| 9 | [Gatilho por webhook](lessons/0009-gatilho-webhook.html) | automação por evento |

O status atual de cada lição (feita, pendente, próxima) fica nos cards do `index.html`.

### `reference/`

Material de consulta, para usar durante e depois das lições:

| Página | Conteúdo |
|--------|----------|
| [comandos.html](reference/comandos.html) | cola dos comandos da CLI |
| [agent-md.html](reference/agent-md.html) | anatomia do AGENT.md |
| [onde-ficam-os-agentes.html](reference/onde-ficam-os-agentes.html) | mapa das camadas onde os agentes são definidos |
| [skill-md.html](reference/skill-md.html) | anatomia do SKILL.md |
| [agente-vs-skill.html](reference/agente-vs-skill.html) | quando usar agente e quando usar skill |
| [sessao.html](reference/sessao.html) | estados e origens de uma sessão |
| [contexto-sessoes.html](reference/contexto-sessoes.html) | o que as sessões compartilham (e o que não) |
| [worktrees.html](reference/worktrees.html) | cola de worktrees |
| [loops.html](reference/loops.html) | cola de Loops e Goals |
| [orquestracao.html](reference/orquestracao.html) | cola de orquestração |
| [gatilhos.html](reference/gatilhos.html) | cola de gatilhos e webhooks |

### `learning-records/`

Um arquivo Markdown por acontecimento relevante do aprendizado (`NNNN-resumo.md`): um
erro no quiz, uma dúvida espontânea, um marco concluído. Cada registro diz o que
aconteceu, qual era o modelo mental e como foi corrigido, e termina com a **Evidence**.
Eles orientam a revisão espaçada no aquecimento das lições seguintes.

### `assets/`

| Arquivo | Para que serve |
|---------|----------------|
| `style.css` | estilo comum de todas as páginas |
| `quiz.js` | quiz reutilizável: embaralha as opções, explica a resposta e mostra o placar |
| `diagram.js` | inicializa o Mermaid com a paleta do curso e as classes `ok`, `bad`, `accent`, `muted`, `q`, `ficha` |
| `vendor/mermaid.min.js` | Mermaid v11, local, para os diagramas funcionarem offline |
| `dispara-webhook.sh` | envia um webhook assinado (HMAC-SHA256) para um gatilho do CompozyOS (Lição 9) |

Uso do script de webhook:

```bash
export COMPOZY_WEBHOOK_SECRET='o mesmo segredo usado no --webhook-secret-value'
bash assets/dispara-webhook.sh <trigger-id> '{"indice":"IGP-M"}'
# opcionais: DELIVERY_ID=... (testa replay), TS=... (testa a janela de 5 min), PORT=2123
```

### `.compozy/`

Contém o `workspace.toml`, criado pelo `compozy workspace add`, que registra esta pasta
como workspace (`Treinamento`). Agentes e skills de projeto, quando existirem, também
ficam aqui (ex.: `.compozy/profiles/default/agents/<nome>/AGENT.md`).

A pasta está no `.gitignore`: ela guarda IDs e caminhos desta máquina e não é
versionada. Em outro computador, registre o workspace de novo com
`compozy workspace add`.

## Convenções para novos materiais

- **Idioma:** tudo em português (pt-BR). Escreva frases inteiras e evite jargão curto,
  inclusive em comentários de código.
- **Nova lição:** crie `lessons/NNNN-titulo.html` com link de volta para o índice e
  adicione um `.card` em `.cards` no `index.html`, com a categoria
  (`.cat daemon|agente|skill|automacao|paralelo|ref`) e o status
  (`.status feita|proxima|pronta|planejada`). A próxima lição recebe `.card.next`.
- **Diagramas:** sempre em Mermaid, nunca em ASCII. Use
  `<figure class="fig"><pre class="mermaid">…</pre><figcaption>…</figcaption></figure>`,
  com `<` escapado, e carregue `vendor/mermaid.min.js` e `diagram.js`. Confira a
  renderização antes de publicar (ex.: Chrome headless com `--virtual-time-budget=8000`).
- **Web UI:** as docs não descrevem a interface tela a tela. Não invente rótulos de
  botões: registre em `NOTES.md` o que for observado de verdade.
- **Fontes:** toda doc consultada vai para `RESOURCES.md`, com a data da leitura e a
  versão da CLI; o que as docs não cobrem vai para a seção *Gaps*.
- **Git:** Conventional Commits em português, branches `feature/`, `fix/`, `docs/` etc.
  e integração na branch principal via Pull Request.

## Ambiente

- WSL2 com Ubuntu 24.04.
- CLI `compozy` em `~/.local/bin` (a versão muda com frequência; a última anotada fica
  em `NOTES.md`).
- Configuração global em `~/.compozy/config.toml`: provider padrão `claude`,
  fuso `America/Sao_Paulo`, permissões `approve-all`.
- Web UI em `http://localhost:2123`.

## Links úteis

- [Docs oficiais do CompozyOS](https://compozy.com/docs/)
- [Referência da CLI](https://compozy.com/docs/cli/)
- [Código-fonte e issues](https://github.com/compozy/compozy)
