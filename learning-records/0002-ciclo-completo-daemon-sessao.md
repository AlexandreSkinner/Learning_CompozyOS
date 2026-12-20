# Completou o ciclo daemon → workspace → sessão → stop → daemon stop

Ligou o daemon, retomou uma sessão parada com um prompt (vendo na prática que stop não apaga), usou a Web UI e desligou na ordem segura (sessão antes do daemon). O básico da Lição 1 não precisa ser ensinado de novo, só revisado com espaçamento.

**Evidence:** screenshots da Web UI e do terminal (`session list --all` mostrando stopped, depois `daemon stop`).
**Implications:** pode seguir para agentes. Ficou uma pendência: a sessão do `general` rodou com "Sonnet 5 high", embora o config aponte claude-opus-5-5. Usar a Lição 2 para fixar `model:` e conferir.
