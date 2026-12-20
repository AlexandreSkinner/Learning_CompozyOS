# Perguntou se dá para criar um Loop por prompt ao `general`

Depois da Lição 7, quis saber se um Loop pode ser criado conversando com o agente, em vez de escrever o YAML. Dá: o `compozy__loop_create` aceita a definição direto, e o fluxo seguro é validar → dry-run → publicar → parar, com o `run` dado por ele. A pergunta também revelou `params.environment.mode` (`per_run`, `worktree`), que resolve o problema "Loop editaria a master" levantado na Lição 7. Validei localmente um Loop com `mode: per_run`.

**Evidence:** pergunta espontânea; `compozy__loop_create` (tool_info) e `compozy loop validate`.
**Implications:** ele prefere delegar a autoria ao agente (UI/conversa, em vez de escrever arquivos à mão), coerente com a preferência pela Web UI. A próxima lição de Loops pode ser "pedir ao general um Loop per_run e agendá-lo", unindo as Lições 4, 5 e 7. Lembrar de ensinar a revisar o YAML que o agente gerou antes de rodar.
