# Mission: CompozyOS

## Why
Usar o CompozyOS (rodando no WSL2/Ubuntu 24.04) como painel de controle dos agentes de IA nos projetos reais (Indices_Financeiros, Nota_Fiscal, etc.): agentes que codam e revisam, rotinas automatizadas e vários agentes trabalhando em paralelo, sem ficar preso a um terminal.

## Success looks like
- Iniciar e parar o daemon e abrir a Web UI sem consultar nada
- Registrar uma pasta de projeto (ex.: ~/projeto/Indices_Financeiros) como workspace e abrir sessões nela
- Criar um agente próprio do projeto (ex.: revisor de código) com provider, modelo e permissões adequados
- Configurar uma automação (agendada ou por gatilho) para uma rotina de um projeto
- Rodar várias sessões/agentes em paralelo (worktrees) e acompanhar tudo pela Web UI

## Constraints
- Prefere a **Web UI** como interface principal; a CLI fica como apoio
- Provider padrão: Claude Code (`claude`); permissões globais hoje em `approve-all`
- Projetos reais com regras de git (branches, Conventional Commits em português)

## Out of scope
- Compozy Cloud / acesso remoto entre computadores (por enquanto)
- Desenvolver extensões próprias do CompozyOS
