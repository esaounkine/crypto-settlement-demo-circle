import { useState } from 'react';

export class StorageService {
  constructor(storageKey) {
    this.storageKey = storageKey;
  }

  /**
   * Get the stored key
   * @returns {any|*[]}
   */
  get() {
    const item = localStorage.getItem(this.storageKey);
    return item && JSON.parse(item);
  }

  /**
   * Set the stored key to the given item
   * @param item
   */
  set(item) {
    localStorage.setItem(this.storageKey, JSON.stringify(item));
  }

  /**
   * Completely remove the stored item
   */
  clear() {
    localStorage.removeItem(this.storageKey);
  }

  /**
   * React hook that returns [value, setValue] like useState,
   * but automatically persists to localStorage on every update.
   * @returns {[any, function]}
   */
  useState() {
    const [value, setValue] = useState(() => this.get() ?? {});

    const setPersisted = (next) => {
      setValue(() => {
        this.set(next);
        return next;
      });
    };

    const updatePersisted = (partial) => {
      setValue(prev => {
        const next = { ...prev, ...partial };
        this.set(next);
        return next;
      });
    };

    return [value, updatePersisted, setPersisted];
  }
}

export class SettingsStorageManager extends StorageService {
  constructor(tenantId) {
    super(`crypto-demo-${tenantId}-settings-v1.0`);
  }
}

export class TenantRoleSelectionStorageManager extends StorageService {
  constructor() {
    super('crypto-demo-tenant-v1.1');
  }
}

export class APICacheStorageManager extends StorageService {
  constructor(tenantId) {
    super(`crypto-demo-${tenantId}-api-cache-v1.0`);
  }
}

export class LedgerStorageManager extends StorageService {
  constructor() {
    super(`crypto-demo-ledger-v1.0`);
  }
}

export class ViewStateStorageManager extends StorageService {
  constructor(viewId) {
    super(`crypto-demo-${viewId}-view-v1.0`);
  }
}
