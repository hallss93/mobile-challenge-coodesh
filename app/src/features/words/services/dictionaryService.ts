import { httpClient } from '../../../core/api/httpClient';
import { Word } from '../../../types';
import { getCache, setCache } from '../../../core/cache/localCache';

const normalizeTerm = (term: string) => term.trim().toLowerCase();

const CACHE_TTL = 10 * 60 * 1000;

export async function searchWord(term: string): Promise<Word[]> {
  const normalized = normalizeTerm(term);
  const cacheKey = `entries:${normalized}`;
  const cached = getCache<Word[]>(cacheKey);

  if (cached) {
    return cached;
  }

  const data = await httpClient.get<Word[]>(`/entries/en/${normalized}`);
  setCache(cacheKey, data, CACHE_TTL);
  return data;
}

export async function getWord(term: string): Promise<Word> {
  const [word] = await searchWord(term);
  return word;
}
