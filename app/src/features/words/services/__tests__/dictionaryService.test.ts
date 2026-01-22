import { describe, expect, it, vi } from 'vitest';

vi.mock('../../../../core/api/httpClient', () => {
  return {
    httpClient: {
      get: vi.fn(),
    },
  };
});

import { httpClient } from '../../../../core/api/httpClient';
import { searchWord, getWord } from '../dictionaryService';

const mockWord = {
  id: 'abc',
  word: 'serendipity',
  phonetics: [{ text: '/ˌsɛrənˈdɪpɪti/' }],
  meanings: [
    {
      partOfSpeech: 'noun',
      definitions: ['happy accident'],
      examples: ['Encontrar essa resposta foi uma happy accident.'],
    },
  ],
};

describe('dictionaryService', () => {
  it('deve buscar e retornar lista de palavras', async () => {
    (httpClient.get as vi.Mock).mockResolvedValue([mockWord]);

    const result = await searchWord('Serendipity');

    expect(httpClient.get).toHaveBeenCalledWith('/entries/en/serendipity');
    expect(result).toEqual([mockWord]);
  });

  it('deve retornar o primeiro elemento ao chamar getWord', async () => {
    (httpClient.get as vi.Mock).mockResolvedValue([mockWord]);

    const result = await getWord(' serendipity ');

    expect(httpClient.get).toHaveBeenCalledWith('/entries/en/serendipity');
    expect(result).toEqual(mockWord);
  });
});
