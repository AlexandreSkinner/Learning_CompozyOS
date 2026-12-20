#!/usr/bin/env bash
# Envia um webhook assinado para um gatilho (trigger) do CompozyOS.
#
# Uso:
#   export COMPOZY_WEBHOOK_SECRET='o mesmo segredo usado no --webhook-secret-value'
#   bash assets/dispara-webhook.sh <trigger-id> '<corpo JSON>'
#
# Variáveis opcionais, para os experimentos da Lição 9:
#   DELIVERY_ID=...   repete um Delivery-ID (testa o bloqueio de replay)
#   TS=...            força o timestamp, em segundos Unix (testa a janela de 5 min)
#   PORT=2123         porta da API do daemon
#
# Assinatura (docs: https://compozy.com/docs/automation/webhooks/):
#   X-Compozy-Webhook-Signature = "sha256=" + HMAC-SHA256(segredo, "<timestamp>.<corpo>")
set -euo pipefail

trigger_id="${1:?informe o ID do gatilho (trg-...)}"
body="${2:?informe o corpo JSON entre aspas simples}"
secret="${COMPOZY_WEBHOOK_SECRET:?exporte COMPOZY_WEBHOOK_SECRET antes}"
port="${PORT:-2123}"

# Monta a URL a partir do próprio gatilho: /api/webhooks/workspaces/<ws>/<slug>--<wbh_id>
path=$(compozy automation triggers get "$trigger_id" -o json | python3 -I -c '
import json, sys
t = json.load(sys.stdin)
t = t.get("trigger", t)
if t.get("event") != "webhook":
    sys.exit("esse gatilho não é de webhook (event=%s)" % t.get("event"))
ref = t["endpoint_slug"] + "--" + t["webhook_id"]
if t.get("scope") == "workspace":
    print("/api/webhooks/workspaces/%s/%s" % (t["workspace_id"], ref))
else:
    print("/api/webhooks/global/%s" % ref)
')

ts="${TS:-$(date -u +%s)}"
delivery="${DELIVERY_ID:-manual-$ts-$RANDOM}"
sig="sha256=$(printf '%s.%s' "$ts" "$body" | openssl dgst -sha256 -hmac "$secret" -hex | awk '{print $2}')"

echo "POST http://localhost:$port$path"
echo "Delivery-ID: $delivery"
curl -sS -w '\nHTTP %{http_code}\n' -X POST "http://localhost:$port$path" \
  -H 'Content-Type: application/json' \
  -H "X-Compozy-Webhook-Timestamp: $ts" \
  -H "X-Compozy-Webhook-Signature: $sig" \
  -H "X-Compozy-Webhook-Delivery-ID: $delivery" \
  --data "$body"
