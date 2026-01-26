import { AppNavigator } from './src/app/AppNavigator';
import { FavoritesProvider } from './src/features/favorites/context/FavoritesContext';
import { AuthProvider } from './src/features/auth/context/AuthContext';
import i18n from './src/i18n/init';
import { I18nextProvider } from 'react-i18next';

export default function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <I18nextProvider i18n={i18n}>
          <AppNavigator />
        </I18nextProvider>
      </FavoritesProvider>
    </AuthProvider>
  );
}
