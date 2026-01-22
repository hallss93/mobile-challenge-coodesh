import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WordListScreen } from '../features/words';

export type AppStackParamList = {
  WordList: undefined;
};

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppRoutes() {
  return (
    <Stack.Navigator
      initialRouteName="WordList"
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#f8fafc' } }}
    >
      <Stack.Screen name="WordList" component={WordListScreen} />
    </Stack.Navigator>
  );
}
