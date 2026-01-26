import { AppNavigator } from './src/app/AppNavigator';
import { FavoritesProvider } from './src/features/favorites/context/FavoritesContext';
import { AuthProvider } from './src/features/auth/context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <AppNavigator />
      </FavoritesProvider>
    </AuthProvider>
  );
}
