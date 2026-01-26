import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WordDetailScreen } from '../features/words/screens/WordDetail/WordDetailScreen';
import { WordListScreen } from '../features/words';
import { FavoriteWordsScreen } from '../features/favorites/screens/FavoriteWordsScreen';
import { HistoryScreen } from '../features/history/screens/HistoryScreen';
import { AppStackParamList } from './types';
import { useTheme } from '../theme/useTheme';

const Stack = createNativeStackNavigator<AppStackParamList>();
const Tab = createBottomTabNavigator();

function MainTabs() {
  const { palette } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: palette.card, borderTopColor: palette.border },
      }}
    >
      <Tab.Screen
        name="Home"
        component={WordListScreen}
        options={{
          title: 'Home',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🏠</Text>,
        }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavoriteWordsScreen}
        options={{
          title: 'Favoritos',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>❤️</Text>,
        }}
      />
      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{
          title: 'Histórico',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>📜</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

export function AppRoutes() {
  return (
    <Stack.Navigator
      initialRouteName="Main"
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#f8fafc' } }}
    >
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="WordDetail" component={WordDetailScreen} />
    </Stack.Navigator>
  );
}
