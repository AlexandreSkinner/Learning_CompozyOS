# `session stop` guarda a sessão; o `session list` padrão é que a esconde

Errou a Q3 da Lição 1 (o que acontece após `compozy session stop`). Logo depois, o `compozy session list` veio vazio, apesar de `Total Sessions: 1`. A sessão `first-run` (stopped) só apareceu com `--all`, porque a listagem padrão não mostra sessões paradas. Isso reforça o modelo errado de que "stop apaga". Corrigido assim: stop = processo do provider encerrado + histórico guardado + retomável com um prompt novo. Para tirar da lista: archive. Para apagar de verdade: remove.

**Evidence:** Q3 errada; o daemon e o workspace funcionaram (o workspace já estava registrado como `Indices_Financeiros` desde 21:11Z).
**Implications:** fazer retrieval de stop/archive/remove na Lição 2 (espaçamento) e mostrar `--all` sempre que listar sessões.
