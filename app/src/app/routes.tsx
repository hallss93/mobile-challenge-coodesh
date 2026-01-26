import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WordDetailScreen } from '../features/words/screens/WordDetail/WordDetailScreen';
import { WordListScreen } from '../features/words';
import { FavoriteWordsScreen } from '../features/favorites/screens/FavoriteWordsScreen';
import { AppStackParamList } from './types';

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppRoutes() {
  return (
    <Stack.Navigator
      initialRouteName="WordList"
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#f8fafc' } }}
    >
      <Stack.Screen name="WordList" component={WordListScreen} />
      <Stack.Screen name="FavoriteWords" component={FavoriteWordsScreen} />
      <Stack.Screen name="WordDetail" component={WordDetailScreen} />
    </Stack.Navigator>
  );
}
