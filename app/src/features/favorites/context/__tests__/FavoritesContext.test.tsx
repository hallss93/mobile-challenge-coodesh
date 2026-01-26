import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { vi } from 'vitest';
import { FavoritesProvider, useFavorites } from '../FavoritesContext';

vi.mock('../../words/repos/wordRepository', () => {
  return {
    getFavorites: vi.fn(async () => []),
    addFavorite: vi.fn(async (term: string) => [
      { wordId: term, term, createdAt: new Date().toISOString() },
    ]),
    removeFavorite: vi.fn(async () => []),
  };
});

describe('FavoritesContext', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  function TestConsumer() {
    const { favorites, isFavorite, toggleFavorite } = useFavorites();
    return (
      <>
        <Text testID="count">{favorites.length}</Text>
        <TouchableOpacity
          testID="toggle"
          onPress={() => toggleFavorite('hello', isFavorite('hello'))}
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

    await waitFor(() => expect(getByTestId('count').props.children).toBe(0));

    fireEvent.press(getByTestId('toggle'));
    await waitFor(() => expect(getByTestId('count').props.children).toBe(1));

    fireEvent.press(getByTestId('toggle'));
    await waitFor(() => expect(getByTestId('count').props.children).toBe(0));
  });
});
