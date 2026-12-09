
"use strict"

// ── SESSION STORE ────────────────────────────────────────────────────────────
// A tiny async key/value store used to hold session state, with two backends:
//
//  1. Upstash Redis / Vercel KV, over its REST API — picked automatically
//     whenever UPSTASH_REDIS_REST_URL/_TOKEN (or the legacy KV_REST_API_URL/
//     _TOKEN) env vars are present.
//
//     This is the backend you want in production on Vercel: serverless
//     functions don't reliably share memory across instances (or even
//     across invocations of the *same* function after it's recycled), so an
//     in-memory store alone can't be trusted to correctly block a second
//     login once the app is handling real traffic.
//
//  2. An in-memory Map — used automatically when neither of the above is
//     configured. This is fine for local development (`npm start`) and for
//     a traditional always-on Node server, and will even work most of the
//     time on Vercel for light traffic. But it's only BEST-EFFORT there:
//     it depends on every request landing on the same warm instance, which
//     Vercel does not guarantee. For a real deployment, add a Redis
//     database from the Vercel Marketplace (Storage tab → search "Upstash"
//     or "Redis") and connect it to this project — this file then picks it
//     up automatically, with zero code changes needed.

var REST_URL   = process.env.UPSTASH_REDIS_REST_URL   || process.env.KV_REST_API_URL
var REST_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN
var hasRestKv  = !!(REST_URL && REST_TOKEN)

if (!hasRestKv) {
    console.warn(
        "⚠️  No UPSTASH_REDIS_REST_URL/_TOKEN (or KV_REST_API_URL/_TOKEN) found — " +
        "falling back to an in-memory session store. Fine for local dev, but on " +
        "Vercel's serverless platform this only gives best-effort single-session " +
        "enforcement. Add a Redis database from the Vercel Marketplace for " +
        "guaranteed correctness in production."
    )
}

// ---- Backend 1: Upstash / Vercel KV REST API -------------------------------
async function kvCommand(parts) {
    var url = REST_URL + "/" + parts.map(encodeURIComponent).join("/")
    var res = await fetch(url, { method: "POST", headers: { Authorization: "Bearer " + REST_TOKEN } })
    if (!res.ok) throw new Error("KV request failed: " + res.status)
    var data = await res.json()
    return data.result
}
async function restGet(key) {
    var raw = await kvCommand(["get", key])
    if (raw === null || raw === undefined) return null
    try { return JSON.parse(raw) } catch (e) { return null }
}
async function restSet(key, value, ttlSeconds) {
    var parts = ["set", key, JSON.stringify(value)]
    if (ttlSeconds) parts.push("EX", String(ttlSeconds))
    await kvCommand(parts)
}
async function restDel(key) {
    await kvCommand(["del", key])
}

// ---- Backend 2: in-memory Map (per-process, best-effort) -------------------
var memStore = new Map() // key -> { value, expiresAt: ms-epoch | null }

function memGet(key) {
    var entry = memStore.get(key)
    if (!entry) return null
    if (entry.expiresAt !== null && Date.now() > entry.expiresAt) {
        memStore.delete(key)
        return null
    }
    return entry.value
}
function memSet(key, value, ttlSeconds) {
    memStore.set(key, { value: value, expiresAt: ttlSeconds ? Date.now() + ttlSeconds * 1000 : null })
}
function memDel(key) {
    memStore.delete(key)
}

// ---- Public async interface (same shape regardless of backend) ------------
async function get(key)               { return hasRestKv ? restGet(key)             : memGet(key) }
async function set(key, value, ttl)   { return hasRestKv ? restSet(key, value, ttl)  : memSet(key, value, ttl) }
async function del(key)               { return hasRestKv ? restDel(key)             : memDel(key) }

module.exports = { get: get, set: set, del: del, hasRestKv: hasRestKv }
