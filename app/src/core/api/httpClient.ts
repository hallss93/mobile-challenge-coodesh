// Wrapper luxuoso para chamadas HTTP (no futuro usaremos fetch ou axios com interceptors).
export const httpClient = {
  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error('Erro ao buscar dados');
    }
    return response.json() as Promise<T>;
  },
};
