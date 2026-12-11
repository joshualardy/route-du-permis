// Synchronisation optionnelle avec Supabase. Inactive tant que config.js ne contient pas l'URL et la clé publique.
// Chaque utilisateur ne peut lire et écrire que sa propre ligne : la règle est appliquée côté serveur (RLS).
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

let client = null, loading = null;
export const enabled = () => !!(SUPABASE_URL && SUPABASE_ANON_KEY);

function loadLib() {
  if (self.supabase) return Promise.resolve();
  if (loading) return loading;
  loading = new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = "assets/vendor/supabase-2.120.0.js"; s.onload = res; s.onerror = () => rej(new Error("lib"));
    document.head.appendChild(s);
  });
  return loading;
}

export async function getClient() {
  if (!enabled()) return null;
  if (client) return client;
  await loadLib();
  client = self.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, storageKey: "rdp-auth" }
  });
  return client;
}

export async function session() {
  const c = await getClient(); if (!c) return null;
  try { const { data } = await c.auth.getSession(); return data.session; } catch (e) { return null; }
}

export async function signIn(email, password) {
  const c = await getClient();
  const { error } = await c.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signUp(email, password) {
  const c = await getClient();
  const { data, error } = await c.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } });
  if (error) throw error;
  return !data.session; // true : confirmation par e-mail nécessaire
}

export async function signOut() { const c = await getClient(); if (c) await c.auth.signOut(); }

// Lit la progression du serveur (ou null s'il n'y en a pas encore).
export async function pull() {
  const c = await getClient(); const s = await session(); if (!c || !s) return null;
  const { data, error } = await c.from("progress").select("data, updated_at").eq("user_id", s.user.id).maybeSingle();
  if (error) throw error;
  return data ? data.data : null;
}

export async function push(state) {
  const c = await getClient(); const s = await session(); if (!c || !s) return false;
  const data = { ...state, dirty: false };
  const { error } = await c.from("progress").upsert({ user_id: s.user.id, data, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
  if (error) throw error;
  return true;
}
