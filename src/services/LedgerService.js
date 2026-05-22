import { LedgerStorageManager } from './StorageService.js';

export class LedgerService {
  constructor() {
    this.storage = new LedgerStorageManager();
  }

  insert(entry) {
    const currentLedger = this.getAll();

    const updatedLedger = [...currentLedger, entry];

    this.storage.set(updatedLedger);
  }

  getAll() {
    return this.storage.get() ?? [];
  }

  update(id, updates) {
    const currentLedger = this.storage.get();

    const updatedLedger = currentLedger.map(entry => {
      if (entry.id === id) {
        return { ...entry, ...updates };
      }
      return entry;
    });

    this.storage.set(updatedLedger);
  }
}