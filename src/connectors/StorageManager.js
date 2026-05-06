import { useState } from 'react';

class StorageManager {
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

    return [value, setPersisted, updatePersisted];
  }
}

export class SettingsStorageManager extends StorageManager {
  constructor() {
    super('crypto-demo-settings-v1.0');
  }
}