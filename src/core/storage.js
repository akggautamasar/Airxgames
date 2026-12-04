(function () {
  const DB_NAME = 'airbrain_local_db';
  const STORE_NAME = 'airbrain_state';
  const LS_KEY = 'airbrain_platform_v1';

  class AirStorage {
    constructor() {
      this.db = null;
    }

    async openIDB() {
      if (typeof indexedDB === 'undefined') return null;
      if (this.db) return this.db;
      return new Promise((resolve) => {
        try {
          const req = indexedDB.open(DB_NAME, 1);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
          };
          req.onsuccess = (e) => { this.db = e.target.result; resolve(this.db); };
          req.onerror = () => resolve(null);
        } catch (_) { resolve(null); }
      });
    }

    async save(data) {
      const payload = JSON.stringify(data);
      try {
        if (typeof localStorage !== 'undefined') localStorage.setItem(LS_KEY, payload);
      } catch (_) {}
      try {
        const db = await this.openIDB();
        if (db) {
          await new Promise((resolve) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).put(payload, 'root');
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
          });
        }
      } catch (_) {}
    }

    async load() {
      try {
        const db = await this.openIDB();
        if (db) {
          const val = await new Promise((resolve) => {
            const tx = db.transaction(STORE_NAME, 'readonly');
            const req = tx.objectStore(STORE_NAME).get('root');
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => resolve(null);
          });
          if (val) return JSON.parse(val);
        }
      } catch (_) {}
      try {
        if (typeof localStorage !== 'undefined') {
          const raw = localStorage.getItem(LS_KEY);
          if (raw) return JSON.parse(raw);
        }
      } catch (_) {}
      return null;
    }

    async clearAll() {
      try { if (typeof localStorage !== 'undefined') localStorage.removeItem(LS_KEY); } catch (_) {}
      try {
        const db = await this.openIDB();
        if (db) {
          await new Promise((resolve) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).clear();
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
          });
        }
      } catch (_) {}
    }
  }

  const storage = new AirStorage();
  if (typeof module !== 'undefined' && module.exports) module.exports = { AirStorage, storage };
  if (typeof window !== 'undefined') { window.AirBrain = window.AirBrain || {}; window.AirBrain.AirStorage = AirStorage; window.AirBrain.storage = storage; }
})();
