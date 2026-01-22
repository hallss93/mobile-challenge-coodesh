import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { mapHttpError } from '../errorHandler';

const API_BASE_URL = process.env.DICTIONARY_BASE_URL ?? 'https://api.dictionaryapi.dev/api/v2';
const DEFAULT_TIMEOUT = 15_000;

function createClient(): AxiosInstance {
  const client = axios.create({
    baseURL: API_BASE_URL,
    timeout: DEFAULT_TIMEOUT,
  });

  client.interceptors.request.use((config) => {
    // Possível lugar para adicionar tokens ou cabeçalhos globais.
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    (error) => {
      const mapped = mapHttpError(error);
      return Promise.reject(new Error(mapped.message));
    },
  );

  return client;
}

const apiClient = createClient();

type HttpClientConfig = AxiosRequestConfig;

export const httpClient = {
  async get<T>(endpoint: string, config?: HttpClientConfig): Promise<T> {
    const response = await apiClient.get<T>(endpoint, config);
    return response.data;
  },

  async post<T>(endpoint: string, body?: unknown, config?: HttpClientConfig): Promise<T> {
    const response = await apiClient.post<T>(endpoint, body, config);
    return response.data;
  },
};
