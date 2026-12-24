/** Career saves in IndexedDB, with localStorage as a fallback. */
import type { Career } from './career';
const DB = 'freeway-kings', ST = 'saves', KEY = 'career';
const open = () => new Promise<IDBDatabase>((ok, no) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function tx<T>(m: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> { const db = await open(); return new Promise((ok, no) => { const t = db.transaction(ST, m), r = f(t.objectStore(ST)); t.oncomplete = () => { db.close(); ok(r.result); }; t.onerror = () => no(t.error); }); }
export const encode = (c: Career) => JSON.stringify(c);
export function decode(s: string | null | undefined): Career | null { try { const c = JSON.parse(s ?? '') as Career; return c && c.v === 1 && Array.isArray(c.cars) && typeof c.cash === 'number' ? c : null; } catch { return null; } }
export async function saveCareer(c: Career): Promise<boolean> { const s = encode(c); try { await tx('readwrite', o => o.put(s, KEY)); return true; } catch { try { localStorage.setItem(DB, s); return true; } catch { return false; } } }
export async function loadCareer(): Promise<Career | null> { let a: Career | null = null; try { a = decode(await tx('readonly', o => o.get(KEY)) as string); } catch { /* fall through */ } if (a) return a; try { return decode(localStorage.getItem(DB)); } catch { return null; } }
export async function wipeCareer() { try { await tx('readwrite', o => o.delete(KEY)); } catch { /* */ } try { localStorage.removeItem(DB); } catch { /* */ } }
