import { fireEvent, render, waitFor } from '@testing-library/react';
import React from 'react';
import { vi } from 'vitest';
import { useWordSearch } from '../useWordSearch';

vi.mock('../../services/dictionaryService', () => ({
  searchWord: vi.fn(async (term) => [
    { id: term, word: term, phonetics: [], meanings: [] },
  ]),
}));

function SearchTester() {
  const [term, setTerm] = React.useState('hello');
  const { results, loading } = useWordSearch(term);

  return (
    <>
      <span data-testid="loading">{loading ? 'true' : 'false'}</span>
      <span data-testid="result">{results[0]?.word ?? 'sem'}</span>
      <button type="button" data-testid="clear" onClick={() => setTerm('')}>
        limpar
      </button>
    </>
  );
}

describe('useWordSearch', () => {
  it('searches and clears results', async () => {
    const { getByTestId } = render(<SearchTester />);
    await waitFor(() => expect(getByTestId('loading').textContent).toBe('false'));
    expect(getByTestId('result').textContent).toBe('hello');
    fireEvent.click(getByTestId('clear'));
    await waitFor(() => expect(getByTestId('result').textContent).toBe('sem'));
  });
});
