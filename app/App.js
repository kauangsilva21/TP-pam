import { StyleSheet } from 'react-native';
import Login from './telas/login';
import Cadastrar from './telas/cadastro';
import Home from './telas/home';
import Configuracao from './telas/configuracao';
import Sobre from './telas/sobre'; 
import EditarPerfil from './telas/editarperfil'; 

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import FontAwesome from '@expo/vector-icons/FontAwesome';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#1C2833',
          borderTopColor: '#34495E',
        },
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#AEB6BF',
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ size, color }) => (
            <FontAwesome name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Configuração"
        component={Configuracao}
        options={{
          tabBarLabel: 'Configuração',
          tabBarIcon: ({ size, color }) => (
            <FontAwesome name="cog" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Cadastro" component={Cadastrar} />
        <Stack.Screen name="Home" component={Tabs} />
        <Stack.Screen name="Sobre" component={Sobre} />
        <Stack.Screen name="EditarPerfil" component={EditarPerfil} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({});