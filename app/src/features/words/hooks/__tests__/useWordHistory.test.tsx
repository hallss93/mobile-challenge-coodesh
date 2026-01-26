import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { vi } from 'vitest';
import { FavoritesProvider } from '../../../favorites/context/FavoritesContext';

vi.mock('../../repos/wordRepository', () => {
  return {
    getHistory: vi.fn(async () => []),
    markWordAsViewed: vi.fn(async (term: string) => [
      { wordId: term, term, viewedAt: new Date().toISOString() },
    ]),
    clearHistory: vi.fn(async () => {}),
  };
});

import { useWordHistory } from '../useWordHistory';

function HistoryTester() {
  const { history, record, reset } = useWordHistory();
  return (
    <>
      <Text testID="count">{history.length}</Text>
      <TouchableOpacity testID="record" onPress={() => record('word-a')} />
      <TouchableOpacity testID="reset" onPress={reset} />
    </>
  );
}

describe('useWordHistory', () => {
  it('records and resets history entries', async () => {
    const { getByTestId } = render(
      <FavoritesProvider>
        <HistoryTester />
      </FavoritesProvider>,
    );

    await waitFor(() => expect(getByTestId('count').props.children).toBe(0));

    fireEvent.press(getByTestId('record'));
    await waitFor(() => expect(getByTestId('count').props.children).toBe(1));

    fireEvent.press(getByTestId('reset'));
    await waitFor(() => expect(getByTestId('count').props.children).toBe(0));
  });
});
