const MAX_ATTEMPTS = 30;
const RECEIPT = /^[A-Za-z0-9._-]{1,128}$/u;

function webhookUrl(value) {
  const url = new URL(value);
  if (url.origin !== "https://sales.gotriadmkt.com" ||
      !/^\/api\/crm\/leads\/webhook\.[A-Za-z0-9_.-]+\/site$/u.test(url.pathname) ||
      url.username || url.password || url.search || url.hash) {
    throw new Error("safra-crm: endereço privado inválido");
  }
  return url;
}

function pending(row, status, receipt = row.receipt, delay = null) {
  return {
    state: row.attempt < MAX_ATTEMPTS ? "pending" : "review",
    receipt,
    status,
    delay: delay ?? Math.min(86400, 60 * 2 ** Math.min(row.attempt - 1, 10)),
  };
}

function terminal(state, status) {
  return { state, status, delay: 0, receipt: null };
}

export async function sendSafraCrmItem(url, row, fetcher = fetch) {
  return exchangeSafraCrmItem(url, row, fetcher, Boolean(row.receipt || row.attempt > 1));
}

async function exchangeSafraCrmItem(url, row, fetcher, checking) {
  if (!row.payload && !row.receipt && row.attempt === 1) return terminal("review", null);
  const statusUrl = new URL(url);
  if (row.receipt) statusUrl.searchParams.set("receipt", row.receipt);
  else if (checking) statusUrl.searchParams.set("event_id", row.event_id);
  let response;
  try {
    response = await fetcher(statusUrl, {
      method: checking ? "GET" : "POST",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
      ...(checking ? {} : {
        headers: { "content-type": "application/json" },
        body: JSON.stringify(row.payload),
      }),
    });
  } catch {
    return pending(row, null);
  }

  const status = response.status;
  const body = await response.json().catch(() => ({}));
  if (checking && status === 404) {
    if (!row.payload) return terminal("review", status);
    if (row.receipt) return pending(row, status, null, 60);
    return exchangeSafraCrmItem(url, row, fetcher, false);
  }
  if (status === 429 || status >= 500) {
    const retryAfter = Number(response.headers.get("retry-after"));
    return pending(row, status, row.receipt, retryAfter > 0 ? Math.min(86400, Math.ceil(retryAfter)) : null);
  }
  if (status === 409 && body.code === "connection_paused") return pending(row, status, row.receipt, 300);
  if (status === 202 && typeof body.receipt === "string" && RECEIPT.test(body.receipt)) {
    return pending(row, status, body.receipt, 60);
  }
  if (status === 200 && checking) {
    if (body.status === "succeeded" && body.result?.http_status >= 200 && body.result.http_status < 300) {
      return terminal("sent", body.result.http_status);
    }
    if (body.status === "processing" || body.status === "queued") return pending(row, status, row.receipt, 60);
  }
  if (status === 200 && !checking && body.ok === true) return terminal("sent", status);
  return terminal("review", status);
}

export async function drainSafraCrm(env, fetcher = fetch) {
  if (env.SAFRA_CRM_ENABLED !== "true") return;
  const webhook = webhookUrl(env.SAFRA_CRM_WEBHOOK_URL);
  const base = new URL(env.SUPABASE_URL);
  if (base.origin !== "https://bvrvdlhpralmzizobsvu.supabase.co" || !env.SUPABASE_CHAVE_SECRETA) {
    throw new Error("safra-crm: banco da Safra não configurado");
  }
  async function rpc(name, parameters) {
    const key = env.SUPABASE_CHAVE_SECRETA;
    const response = await fetcher(new URL(`/rest/v1/rpc/${name}`, base), {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
      headers: {
        "content-type": "application/json", apikey: key,
        ...(key.split(".").length === 3 ? { authorization: `Bearer ${key}` } : {}),
      },
      body: JSON.stringify(parameters),
    });
    if (!response.ok) throw new Error(`safra-crm: ${name} HTTP ${response.status}`);
    return response.json();
  }

  // Claim immediately before sending so an item does not wait behind network calls.
  for (let index = 0; index < 10; index++) {
    const [row] = await rpc("safra_crm_claim", {});
    if (!row) break;
    const result = await sendSafraCrmItem(webhook, row, fetcher);
    await rpc("safra_crm_finish", {
      p_event: row.event_id, p_lease: row.lease_id, p_state: result.state,
      p_delay: result.delay, p_receipt: result.receipt, p_http: result.status,
    });
  }
}
