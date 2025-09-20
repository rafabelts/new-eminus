export class Storage {
  public async getFromStorage(key: string) {
    try {
      const syncData = await chrome.storage.sync.get(key);
      if (syncData[key]) return syncData;

      return await chrome.storage.local.get(key);
    } catch {
      return await chrome.storage.local.get(key);
    }
  }

  public async setToStorage<T>(data: { [key: string]: T }) {
    try {
      await chrome.storage.sync.set(data);
    } catch {
      await chrome.storage.local.set(data);
    }
  }
}
