import { fireEvent, render, waitFor } from '@testing-library/react';
import React from 'react';
import { vi } from 'vitest';
import { useWordHistory } from '../useWordHistory';

const mockUserId = 'user-123';

vi.mock('../../../auth/context/AuthContext', () => ({
  useAuth: () => ({
    user: { id: mockUserId, email: 'history@coodesh.app', user_metadata: {} },
    loading: false,
    signIn: vi.fn(),
    signUp: vi.fn(),
    signOut: vi.fn(),
  }),
}));

vi.mock('../../repos/wordRepository', () => ({
  getHistory: vi.fn(async () => []),
  markWordAsViewed: vi.fn(async (term) => [
    { wordId: term, term, viewedAt: new Date().toISOString() },
  ]),
  clearHistory: vi.fn(async () => {}),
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
    const { getByTestId } = render(<HistoryTester />);

    await waitFor(() => expect(getByTestId('count').textContent).toBe('0'));
    fireEvent.click(getByTestId('record'));
    await waitFor(() => expect(getByTestId('count').textContent).toBe('1'));
    fireEvent.click(getByTestId('reset'));
    await waitFor(() => expect(getByTestId('count').textContent).toBe('0'));
  });
});
