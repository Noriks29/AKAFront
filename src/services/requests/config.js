import { initApi } from '@services/interceptor';

class ConfigService {
  constructor() {
    this.appConfig = null; // Хранилище для конфига приложения
    this.api = null
  }
  async loadAppConfig() {
    try {
      const response = await fetch('/config.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const config = await response.json();
      this.appConfig = config;
      
      initApi(this)
      
      console.log('✅ Конфиг успешно загружен:', config);
      return true;
    } catch (error) {
      console.error('❌ Ошибка загрузки конфига:', error);
      throw new Error(`Ошибка загрузки конфига. Конфиг не загружен: ${error}`);
    }
  }

  getConfig() {
    if (!this.appConfig) {
        throw new Error(`Ошибка получения конфига`);
    }
    return this.appConfig;
  }

  get(key) {
    const config = this.getConfig();
    const keys = key.split('.');
    let value = config;
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        throw new Error(`Ошибка получения параметра конфига`);
      }
    }
    return value;
  }
  /*
  getApiUrl() {
    return this.get('api.baseUrl');
  }*/

  async reloadConfig() {
    this.appConfig = null;
    return this.loadAppConfig();
  }
}

export const configService = new ConfigService();