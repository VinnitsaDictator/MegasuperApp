import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProtocolProvider } from './contexts/ProtocolContext';
import DamageScreen from './screens/DamageScreen';
import MainScreen from './screens/MainScreen';
import ParticipantScreen from './screens/ParticipantScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ProtocolProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Main">
          <Stack.Screen name="Main" component={MainScreen} options={{ title: 'Європротокол' }} />
          <Stack.Screen name="ParticipantA" component={ParticipantScreen} options={{ title: 'Дані учасника A' }} />
          <Stack.Screen name="ParticipantB" component={ParticipantScreen} options={{ title: 'Дані учасника B' }} />
          <Stack.Screen name="Damage" component={DamageScreen} options={{ title: 'Вид пошкодження' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </ProtocolProvider>
  );
}
