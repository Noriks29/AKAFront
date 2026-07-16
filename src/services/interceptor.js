
import axios from 'axios';
import { localStorageService } from './store/localStorage.service';
import { toastService } from './plugins/toast';
import router from '@router/router';

// Создаем пустой экземпляр без baseURL
const api = axios.create({
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Флаг инициализации
let isInitialized = false;

// Функция инициализации API с конфигом
export const initApi = (configService) => {
  if (isInitialized) return api;
  api.defaults.baseURL = configService.get('api.baseUrl');
  api.defaults.timeout = configService.get('api.timeout');
  api.interceptors.request.clear();
  api.interceptors.response.clear();
  
  api.interceptors.request.use(
    (config) => {
      const token = localStorageService.get('access_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      if (configService.get('api.debug', false)) {
        console.log(`[API Request] ${config.method.toUpperCase()} ${config.url}`, config);
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  api.interceptors.response.use(
    (response) => {
      if (configService.get('api.debug', false)) {
        console.log(`[API Response] ${response.config.method.toUpperCase()} ${response.config.url}`, response.data);
      }
      return response;
    },
    async (error) => {
      const originalRequest = error.config;
      
      // Обработка 401 - Не авторизован
      if ((error.response?.status === 401 && !originalRequest._retry) || error.response?.status === 403) {
        originalRequest._retry = true;
        router.push('/login');
        try {
          const refreshToken = localStorageService.get('refresh_token');
          if (refreshToken) {
            // Используем api или axios для запроса обновления
            const response = await axios.post(
              `${api.defaults.baseURL}/auth/refresh`,
              { refresh_token: refreshToken },
              { headers: { 'Content-Type': 'application/json' } }
            );

            if (response.data.access_token) {
              localStorageService.setToken(response.data.access_token);
              originalRequest.headers.Authorization = `Bearer ${response.data.access_token}`;
              return api(originalRequest);
            }
          }
           // throw new Error("Не готов перезапрос");
            
        } catch (refreshError) {
          localStorageService.clear();
          delete api.defaults.headers.common['Authorization'];
          router.push('/');
          toastService.warn('Сессия истекла. Пожалуйста, войдите снова');
          return Promise.reject(refreshError);
        }
      }

      // Обработка 404 - Не найдено
      if (error.response?.status === 404) {
        toastService.error('Ресурс не найден');
      }

      // Обработка 422 - Ошибка валидации
      if (error.response?.status === 422) {
        const errors = error.response.data.errors;
        const firstError = Object.values(errors)[0]?.[0];
        if (firstError) {
          toastService.error(firstError);
        }
      }

      // Обработка 429 - Слишком много запросов
      if (error.response?.status === 429) {
        toastService.warn('Слишком много запросов. Пожалуйста, подождите');
      }

      // Обработка 500 - Внутренняя ошибка сервера
      if (error.response?.status === 500) {
        toastService.error('Внутренняя ошибка сервера');
        console.error('Server error:', error.response.data);
      }

      // Обработка сетевых ошибок
      if (!error.response) {
        toastService.error('Ошибка соединения с сервером');
      }

      // Логирование ошибок в dev режиме
      if (configService.get('api.debug', false)) {
        console.error('[API Error]', {
          status: error.response?.status,
          data: error.response?.data,
          config: error.config
        });
      }

      return Promise.reject(error);
    }
  );

  isInitialized = true;
  console.log('✅ API инициализирован с baseURL:', api.defaults.baseURL);
  
  return api;
};
export default api;
















/*
// Утилиты для работы с API
export const apiUtils = {

  // Отмена запросов
  cancelToken: axios.CancelToken,
  isCancel: axios.isCancel,

  // Формирование FormData
  toFormData(data) {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    });
    return formData;
  },

  // Загрузка файла с прогрессом
  async uploadFile(url, file, onProgress) {
    const formData = new FormData();
    formData.append('file', file);

    return api.post(url, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent) => {
        if (onProgress) {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percentCompleted);
        }
      }
    });
  }
};
*/