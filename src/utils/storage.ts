import Taro from '@tarojs/taro';

const STORAGE_KEY = 'spokesman_helper_data';

export const saveToStorage = (data: unknown): void => {
  try {
    Taro.setStorageSync(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('[Storage] save error:', e);
  }
};

export const loadFromStorage = <T>(fallback: T): T => {
  try {
    const raw = Taro.getStorageSync(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as T;
    }
  } catch (e) {
    console.error('[Storage] load error:', e);
  }
  return fallback;
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
};
