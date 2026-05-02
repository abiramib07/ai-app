/* ═══════════════════════════════════════════════════════════════
   db.js — Supabase sync layer for Weekly Momentum Tracker
   ───────────────────────────────────────────────────────────────
   HOW IT WORKS
   • Wraps localStorage transparently — app.js is unchanged
   • Every momentum-* write is fire-and-forget synced to Supabase
   • On page load the latest Supabase data is pulled into localStorage
   • Falls back to localStorage-only if Supabase is not configured
   ═══════════════════════════════════════════════════════════════ */

const DB = (() => {
  const KEY_PREFIX  = 'momentum-';
  const SB_URL_KEY  = 'momentum-sb-url';
  const SB_ANON_KEY = 'momentum-sb-key';
  const TABLE       = 'momentum_store';

  let client = null;   // Supabase client instance (null = not configured)
  let ready  = false;  // true after initial pull completes

  /* ── helpers ─────────────────────────────────────────────── */
  function isTrackingKey(key) {
    return typeof key === 'string' && key.startsWith(KEY_PREFIX)
        && key !== SB_URL_KEY && key !== SB_ANON_KEY;
  }

  function log(msg, ...args) {
    console.log(`[DB] ${msg}`, ...args);
  }

  /* ── init ────────────────────────────────────────────────── */
  function init(url, anonKey) {
    if (!url || !anonKey) return false;
    if (typeof window.supabase === 'undefined') {
      console.warn('[DB] Supabase SDK not loaded yet — retry after CDN loads');
      return false;
    }
    try {
      client = window.supabase.createClient(url, anonKey);
      log('Connected to', url);
      return true;
    } catch (e) {
      console.error('[DB] init error:', e.message);
      return false;
    }
  }

  /* ── pull all keys from Supabase into localStorage ────────── */
  async function pullAll() {
    if (!client) return;
    try {
      const { data, error } = await client
        .from(TABLE)
        .select('key, value');
      if (error) throw error;
      const _set = _origSetItem;  // use original to avoid re-pushing
      (data || []).forEach(row => {
        if (row.key && row.value !== null) {
          _set.call(localStorage, row.key, row.value);
        }
      });
      log(`Pulled ${(data || []).length} keys ✔`);
      ready = true;
    } catch (e) {
      console.warn('[DB] Pull failed:', e.message);
    }
  }

  /* ── push one key to Supabase (fire and forget) ───────────── */
  async function push(key, value) {
    if (!client) return;
    try {
      const { error } = await client
        .from(TABLE)
        .upsert(
          { key, value, updated_at: new Date().toISOString() },
          { onConflict: 'key' }
        );
      if (error) throw error;
    } catch (e) {
      console.warn(`[DB] Push "${key}" failed:`, e.message);
    }
  }

  /* ── delete one key from Supabase ─────────────────────────── */
  async function remove(key) {
    if (!client) return;
    try {
      await client.from(TABLE).delete().eq('key', key);
    } catch (e) {
      console.warn(`[DB] Delete "${key}" failed:`, e.message);
    }
  }

  /* ── intercept localStorage.setItem ──────────────────────── */
  const _origSetItem    = localStorage.setItem.bind(localStorage);
  const _origRemoveItem = localStorage.removeItem.bind(localStorage);

  localStorage.setItem = function(key, value) {
    _origSetItem(key, value);
    if (isTrackingKey(key)) push(key, value);
  };

  localStorage.removeItem = function(key) {
    _origRemoveItem(key);
    if (isTrackingKey(key)) remove(key);
  };

  /* ── load saved config and pull on startup ────────────────── */
  function loadSavedConfig() {
    const url     = _origSetItem && localStorage.getItem(SB_URL_KEY);
    const anonKey = localStorage.getItem(SB_ANON_KEY);
    if (url && anonKey) {
      // Wait for Supabase SDK if needed
      if (typeof window.supabase !== 'undefined') {
        if (init(url, anonKey)) pullAll().then(() => {
          if (typeof render === 'function') render();
        });
      } else {
        // SDK loads async — retry after it's ready
        window.addEventListener('load', () => {
          if (init(url, anonKey)) pullAll().then(() => {
            if (typeof render === 'function') render();
          });
        });
      }
    }
  }

  /* ── save config and reconnect ────────────────────────────── */
  function saveConfig(url, anonKey) {
    _origSetItem.call(localStorage, SB_URL_KEY, url.trim());
    _origSetItem.call(localStorage, SB_ANON_KEY, anonKey.trim());
    if (init(url.trim(), anonKey.trim())) {
      return pullAll();
    }
    return Promise.resolve();
  }

  /* ── export all momentum data as JSON ─────────────────────── */
  function exportJSON() {
    const out = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(KEY_PREFIX)) out[k] = localStorage.getItem(k);
    }
    const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `momentum-backup-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
  }

  /* ── import JSON backup ───────────────────────────────────── */
  function importJSON(jsonStr) {
    try {
      const obj = JSON.parse(jsonStr);
      Object.entries(obj).forEach(([k, v]) => {
        if (k.startsWith(KEY_PREFIX)) localStorage.setItem(k, v); // triggers push
      });
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ── connection status ────────────────────────────────────── */
  function status() {
    if (!client) return 'disconnected';
    return ready ? 'connected' : 'connecting';
  }

  /* ── public API ───────────────────────────────────────────── */
  loadSavedConfig();

  return { init, pullAll, push, remove, saveConfig, exportJSON, importJSON, status };
})();
