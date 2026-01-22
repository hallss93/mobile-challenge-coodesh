import { NavigationContainer } from '@react-navigation/native';
import { AppRoutes } from './routes';

export function AppNavigator() {
  return (
    <NavigationContainer>
      <AppRoutes />
    </NavigationContainer>
  );
}
