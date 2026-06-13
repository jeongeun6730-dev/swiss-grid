/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Poster } from '../types';

const DB_NAME = 'swiss_poster_archive_db';
const DB_VERSION = 1;
const STORE_NAME = 'posters';

/**
 * Initializes and retrieves the IndexedDB instance.
 */
export function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = (event) => {
      resolve((event.target as IDBOpenDBRequest).result);
    };

    request.onerror = (event) => {
      reject((event.target as IDBOpenDBRequest).error);
    };
  });
}

/**
 * Saves a poster to the database.
 */
export async function savePoster(poster: Poster): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put(poster);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Gets all user-uploaded posters from the database.
 */
export async function getUploadedPosters(): Promise<Poster[]> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();

    request.onsuccess = () => {
      // Sort uploaded posters by createdAt descending (newest first)
      const data = request.result as Poster[];
      data.sort((a, b) => b.createdAt - a.createdAt);
      resolve(data);
    };
    request.onerror = () => reject(request.error);
  });
}

/**
 * Deletes a poster from the database.
 */
export async function deletePoster(id: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}
