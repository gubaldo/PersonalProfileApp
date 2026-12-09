import AsyncStorage from '@react-native-async-storage/async-storage';

export interface StorageService {
  getString(key: string): Promise<string | null>;
  setString(key: string, value: string): Promise<void>;
  getJSON<T>(key: string): Promise<T | null>;
  setJSON<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
  multiRemove(keys: string[]): Promise<void>;
}

async function getString(key: string): Promise<string | null> {
  return AsyncStorage.getItem(key);
}

async function setString(key: string, value: string): Promise<void> {
  await AsyncStorage.setItem(key, value);
}

async function getJSON<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(key);
  if (raw == null) return null;

  try {
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn(`Could not parse the stored value for "${key}"`, error);
    return null;
  }
}

async function setJSON<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

async function remove(key: string): Promise<void> {
  await AsyncStorage.removeItem(key);
}

async function multiRemove(keys: string[]): Promise<void> {
  await AsyncStorage.multiRemove(keys);
}

export const storage: StorageService = {
  getString,
  setString,
  getJSON,
  setJSON,
  remove,
  multiRemove,
};
