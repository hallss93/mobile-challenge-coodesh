import AsyncStorage from '@react-native-async-storage/async-storage';

export const asyncStorageAdapter = {
  async get<T>(key: string): Promise<T | null> {
    try {
      const serialized = await AsyncStorage.getItem(key);
      if (!serialized) {
        return null;
      }
      return JSON.parse(serialized) as T;
    } catch (error) {
      console.warn('Erro lendo AsyncStorage', key, error);
      return null;
    }
  },

  async set<T>(key: string, value: T): Promise<void> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn('Erro escrevendo AsyncStorage', key, error);
    }
  },

  async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.warn('Erro removendo AsyncStorage', key, error);
    }
  },
};
