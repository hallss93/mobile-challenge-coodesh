import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Text, TouchableOpacity } from 'react-native';
import * as React from 'react';
import { vi } from 'vitest';

vi.mock('../../services/dictionaryService', () => ({
  searchWord: vi.fn(async (term: string) => [
    {
      id: term,
      word: term,
      phonetics: [],
      meanings: [],
    },
  ]),
}));

import { useWordSearch } from '../useWordSearch';

function SearchTester() {
  const [term, setTerm] = React.useState('hello');
  const { results, loading } = useWordSearch(term);

  return (
    <>
      <Text testID="loading">{loading ? 'true' : 'false'}</Text>
      <Text testID="result">{results[0]?.word ?? 'sem'}</Text>
      <TouchableOpacity testID="clear" onPress={() => setTerm('')}>
        <Text>limpar</Text>
      </TouchableOpacity>
    </>
  );
}

describe('useWordSearch', () => {
  it('busca e limpa resultados conforme o termo', async () => {
    const { getByTestId } = render(<SearchTester />);

    await waitFor(() => {
      expect(getByTestId('loading').props.children).toBe('false');
    });

    expect(getByTestId('result').props.children).toBe('hello');

    fireEvent.press(getByTestId('clear'));

    await waitFor(() => {
      expect(getByTestId('result').props.children).toBe('sem');
    });
  });
});
