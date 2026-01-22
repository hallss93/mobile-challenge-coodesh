import { httpClient } from '../../../core/api/httpClient';
import { Word } from '../../../types';

const normalizeTerm = (term: string) => term.trim().toLowerCase();

export async function searchWord(term: string): Promise<Word[]> {
  const normalized = normalizeTerm(term);
  const data = await httpClient.get<Word[]>(`/entries/en/${normalized}`);
  return data;
}

export async function getWord(term: string): Promise<Word> {
  const normalized = normalizeTerm(term);
  const [word] = await httpClient.get<Word[]>(`/entries/en/${normalized}`);
  return word;
}
