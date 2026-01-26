import { fireEvent, render, waitFor } from '@testing-library/react';
import React from 'react';
import { vi } from 'vitest';
import { FavoritesProvider } from '../../../favorites/context/FavoritesContext';
import { useWordHistory } from '../useWordHistory';

vi.mock('../../repos/wordRepository', () => ({
  getHistory: vi.fn(async () => []),
  markWordAsViewed: vi.fn(async (term) => [
    { wordId: term, term, viewedAt: new Date().toISOString() },
  ]),
  clearHistory: vi.fn(async () => {}),
  getFavorites: vi.fn(async () => []),
  addFavorite: vi.fn(async () => []),
  removeFavorite: vi.fn(async () => []),
}));

function HistoryTester() {
  const { history, record, reset } = useWordHistory();
  return (
    <>
      <span data-testid="count">{history.length}</span>
      <button type="button" data-testid="record" onClick={() => record('word-a')} />
      <button type="button" data-testid="reset" onClick={reset} />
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

    await waitFor(() => expect(getByTestId('count').textContent).toBe('0'));
    fireEvent.click(getByTestId('record'));
    await waitFor(() => expect(getByTestId('count').textContent).toBe('1'));
    fireEvent.click(getByTestId('reset'));
    await waitFor(() => expect(getByTestId('count').textContent).toBe('0'));
  });
});
