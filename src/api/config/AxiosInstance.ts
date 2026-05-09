import axios, { type AxiosInstance } from 'axios';

import { AppConfig } from '@app-config';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: AppConfig.apiBaseUrl,
  timeout: 30_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const language = localStorage.getItem('i18nextLng');
  if (language) {
    config.headers['Accept-Language'] = language;
  }

  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
    }
    return Promise.reject(error);
  },
);

export { axiosInstance };
