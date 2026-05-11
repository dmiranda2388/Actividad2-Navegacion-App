import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Text } from 'react-native';
import AcercaDeScreen from './screens/AcercaDeScreen';
import DetalleScreen from './screens/DetalleScreen';
import ListaScreen from './screens/ListaScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// 1. Configuramos el Stack de la pestaña Catálogo 
function CatalogoStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Catálogo" 
        component={ListaScreen} 
        options={{ headerShown: false }} 
      />
      
      <Stack.Screen 
        name="Detalle Screen" 
        component={DetalleScreen} 
        options={{ title: 'Detalle' }} 
      />
    </Stack.Navigator>
  );
}


export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          // Personalizamos el tabBarIcon con emojis 
          tabBarIcon: ({ focused }) => {
            let emoji;
            if (route.name === 'TabCatalogo') {
              emoji = focused ? '📱' : '📲';
            } else if (route.name === 'TabAcercaDe') {
              emoji = focused ? 'ℹ️' : '❕';
            }
            return <Text style={{ fontSize: 20 }}>{emoji}</Text>;
          },
          tabBarActiveTintColor: 'blue',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen 
          name="TabCatalogo" 
          component={CatalogoStack} 
          options={{ title: 'Catálogo' }} 
        />
        <Tab.Screen 
          name="TabAcercaDe" 
          component={AcercaDeScreen} 
          options={{ title: 'Acerca de' }} 
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}