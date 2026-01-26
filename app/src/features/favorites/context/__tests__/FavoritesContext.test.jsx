import { fireEvent, render, waitFor } from '@testing-library/react';
import React from 'react';
import { vi } from 'vitest';
import { FavoritesProvider, useFavorites } from '../FavoritesContext';

const mockUserId = 'user-123';

vi.mock('../../../auth/context/AuthContext', () => ({
  useAuth: () => ({
    user: { id: mockUserId, email: 'test@coodesh.app', user_metadata: { full_name: 'Test User' } },
    loading: false,
    signIn: vi.fn(),
    signUp: vi.fn(),
    signOut: vi.fn(),
  }),
}));

vi.mock('../../words/repos/wordRepository', () => ({
  getFavorites: vi.fn(async () => []),
  addFavorite: vi.fn(async (term) => [
    { wordId: term, term, createdAt: new Date().toISOString() },
  ]),
  removeFavorite: vi.fn(async () => []),
}));

describe('FavoritesContext', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  function TestConsumer() {
    const { favorites, isFavorite, toggleFavorite } = useFavorites();
    return (
      <>
        <span data-testid="count">{favorites.length}</span>
        <button
          type="button"
          data-testid="toggle"
          onClick={() => toggleFavorite('hello', isFavorite('hello'))}
        />
      </>
    );
  }

  it('adds and removes a favorite via toggleFavorite', async () => {
    const { getByTestId } = render(
      <FavoritesProvider>
        <TestConsumer />
      </FavoritesProvider>,
    );

    await waitFor(() => expect(getByTestId('count').textContent).toBe('0'));
    fireEvent.click(getByTestId('toggle'));
    await waitFor(() => expect(getByTestId('count').textContent).toBe('1'));
    fireEvent.click(getByTestId('toggle'));
    await waitFor(() => expect(getByTestId('count').textContent).toBe('0'));
  });
});
