"use strict"

const bcrypt = require("bcryptjs")
const crypto = require("crypto")
const store  = require("./sessionStore")

// ── USERS ─────────────────────────────────────────────────────────────────
// Exactly 7 accounts. karim and halim are admins; the other 5 are regular
// users. isAdmin() is exposed so the app can use it later (e.g. to show an
// admin-only section) without needing another list anywhere else.
const ADMIN_USERNAMES = ["karim", "halim"]
const OTHER_USERNAMES = ["oussama", "ahmad", "nada", "fatyzahra", "user1"]
const ALL_USERNAMES   = ADMIN_USERNAMES.concat(OTHER_USERNAMES) // 7 total

// All 7 accounts share one password, provided via the APP_PASSWORD env var.
// ALWAYS set a strong, unique APP_PASSWORD in Vercel's Project Settings →
// Environment Variables before deploying. The fallback below exists only so
// the app doesn't crash if it's missing locally — it is NOT safe to deploy
// with the default left in place.
var PLAIN_PASSWORD = process.env.APP_PASSWORD
if (!PLAIN_PASSWORD) {
    console.warn("⚠️  APP_PASSWORD is not set — using an insecure built-in default. Set APP_PASSWORD before deploying.")
    PLAIN_PASSWORD = "ChangeMe-Insecure-Default!"
}
// Hashed once at startup — the plaintext password itself is never stored or
// compared directly, and never logged.
const PASSWORD_HASH = bcrypt.hashSync(PLAIN_PASSWORD, 10)

function normalize(username) {
    return String(username || "").trim().toLowerCase()
}
function isKnownUser(username) {
    return ALL_USERNAMES.indexOf(normalize(username)) !== -1
}
function isAdmin(username) {
    return ADMIN_USERNAMES.indexOf(normalize(username)) !== -1
}
function checkPassword(candidate) {
    return bcrypt.compareSync(String(candidate || ""), PASSWORD_HASH)
}

// ── SESSIONS ──────────────────────────────────────────────────────────────
// A session lasts this long since creation, enforced by the store's own TTL
// (not just a cookie expiry) — so an abandoned session (browser closed
// without logging out) eventually frees itself up for reuse on its own,
// rather than locking an account out forever. Override with SESSION_TTL_HOURS.
const SESSION_TTL_SECONDS = (parseInt(process.env.SESSION_TTL_HOURS, 10) || 12) * 3600

function sessionKey(sid)      { return "session:" + sid }
function activeKey(username)  { return "active-session:" + username }

// Creates a new session for `username` and returns its id — UNLESS that
// user already has an active session elsewhere, in which case this returns
// null and no session is created (the "one active session per account"
// rule from the spec).
async function createSession(username) {
    username = normalize(username)
    var existingSid = await store.get(activeKey(username))
    if (existingSid) return null
    var sid = crypto.randomBytes(24).toString("hex")
    await store.set(sessionKey(sid), { username: username, createdAt: Date.now() }, SESSION_TTL_SECONDS)
    await store.set(activeKey(username), sid, SESSION_TTL_SECONDS)
    return sid
}

// Returns { username, createdAt } if `sid` is a currently valid AND still
// the currently-active session for its user, otherwise null.
async function validateSession(sid) {
    if (!sid) return null
    var session = await store.get(sessionKey(sid))
    if (!session || !session.username) return null
    // Defensive cross-check: a session record could in theory outlive the
    // "who currently owns this username's slot" pointer (e.g. a manual KV
    // edit, or a future code path that overwrites it). Treating any mismatch
    // as invalid means a superseded session can never be used again, even
    // if its own TTL hasn't technically expired yet.
    var activeSid = await store.get(activeKey(session.username))
    if (activeSid !== sid) return null
    return session
}

// Releases `sid` so its user can log in again, elsewhere or here.
async function destroySession(sid) {
    if (!sid) return
    var session = await store.get(sessionKey(sid))
    await store.del(sessionKey(sid))
    if (session && session.username) {
        var activeSid = await store.get(activeKey(session.username))
        if (activeSid === sid) await store.del(activeKey(session.username))
    }
}

module.exports = {
    ALL_USERNAMES: ALL_USERNAMES,
    ADMIN_USERNAMES: ADMIN_USERNAMES,
    OTHER_USERNAMES: OTHER_USERNAMES,
    isKnownUser: isKnownUser,
    isAdmin: isAdmin,
    checkPassword: checkPassword,
    createSession: createSession,
    validateSession: validateSession,
    destroySession: destroySession,
    SESSION_TTL_SECONDS: SESSION_TTL_SECONDS
}
