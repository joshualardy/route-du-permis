// Stockage local durable : IndexedDB, avec repli sur localStorage si IndexedDB est indisponible.
const DB = "route-du-permis", OS = "kv", KEY = "state";
let dbp = null;

function open() {
  if (dbp) return dbp;
  dbp = new Promise((res, rej) => {
    if (!("indexedDB" in self)) return rej(new Error("no idb"));
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(OS);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  return dbp;
}

export async function load() {
  try {
    const db = await open();
    const v = await new Promise((res, rej) => {
      const t = db.transaction(OS).objectStore(OS).get(KEY);
      t.onsuccess = () => res(t.result); t.onerror = () => rej(t.error);
    });
    if (v) return v;
  } catch (e) {}
  try { const s = localStorage.getItem(DB); if (s) return JSON.parse(s); } catch (e) {}
  return null;
}

export async function save(state) {
  const copy = JSON.parse(JSON.stringify(state));
  try {
    const db = await open();
    await new Promise((res, rej) => {
      const tx = db.transaction(OS, "readwrite");
      tx.objectStore(OS).put(copy, KEY);
      tx.oncomplete = res; tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error);
    });
    return true;
  } catch (e) {
    try { localStorage.setItem(DB, JSON.stringify(copy)); return true; } catch (e2) { return false; }
  }
}

// Demande au navigateur de ne pas effacer les données en cas de manque de place.
export async function persist() {
  try { if (navigator.storage && navigator.storage.persist) return await navigator.storage.persist(); } catch (e) {}
  return false;
}
