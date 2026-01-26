import { AppNavigator } from './src/app/AppNavigator';
import { FavoritesProvider } from './src/features/favorites/context/FavoritesContext';

export default function App() {
  return (
    <FavoritesProvider>
      <AppNavigator />
    </FavoritesProvider>
  );
}
