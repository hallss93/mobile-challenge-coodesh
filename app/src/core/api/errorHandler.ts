import axios from 'axios';

export type DomainError = {
  message: string;
  status?: number;
};

export function mapHttpError(error: unknown): DomainError {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const message =
      error.response?.data?.message ??
      error.response?.data?.title ??
      error.message ??
      'Erro desconhecido na API';
    return { message, status };
  }

  if (error instanceof Error) {
    return { message: error.message };
  }

  return { message: 'Erro desconhecido' };
}
