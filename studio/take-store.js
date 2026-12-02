// Audio stays on this device. The account's practice events determine which takes it can open.
const transient = new Map();
let opening;
function database() {
  if (!opening)
    opening = new Promise((resolve, reject) => {
      const request = indexedDB.open('offbeat-recordings', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('takes', { keyPath: 'id' });
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => {
          db.close();
          opening = undefined;
        };
        resolve(db);
      };
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('Recording storage is busy.'));
    }).catch((error) => {
      opening = undefined;
      throw error;
    });
  return opening;
}
async function run(mode, operation) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('takes', mode),
      req = operation(tx.objectStore('takes'));
    tx.oncomplete = () => resolve(req.result);
    tx.onerror = () => reject(tx.error || req.error);
    tx.onabort = () => reject(tx.error || new Error('Recording storage was interrupted.'));
  });
}
export async function saveTake(row) {
  try {
    await run('readwrite', (s) => s.put(row));
    transient.delete(row.id);
    return true;
  } catch {
    transient.set(row.id, row);
    return false;
  }
}
export async function takeIds() {
  let ids = [];
  try {
    ids = await run('readonly', (s) => s.getAllKeys());
  } catch {}
  return new Set([...ids, ...transient.keys()]);
}
export async function readTake(id) {
  if (transient.has(id)) return transient.get(id);
  return run('readonly', (s) => s.get(id));
}
export async function removeTake(id) {
  if (!transient.has(id)) await run('readwrite', (s) => s.delete(id));
  else {
    try {
      await run('readwrite', (s) => s.delete(id));
    } catch {}
  }
  transient.delete(id);
}
export async function writeReflection(id, text) {
  if (transient.has(id)) {
    transient.get(id).reflection = text;
    return;
  }
  const db = await database();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('takes', 'readwrite'),
      s = tx.objectStore('takes'),
      r = s.get(id);
    r.onsuccess = () => {
      if (r.result) s.put({ ...r.result, reflection: text });
      else tx.abort();
    };
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(new Error('This take is no longer stored.'));
  });
}
