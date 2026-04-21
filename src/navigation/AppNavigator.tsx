import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { useUserStore } from '../store/useUserStore';

import LoginScreen from '../screens/common/LoginScreen';

// Citoyen
import CitizenHomeScreen from '../screens/citizen/HomeScreen';
import NewReportScreen from '../screens/citizen/NewReportScreen';
import ReportSuccessScreen from '../screens/citizen/ReportSuccessScreen';
import AlertsScreen from '../screens/citizen/AlertsScreen';
import TipsScreen from '../screens/citizen/TipsScreen';
import TipDetailScreen from '../screens/citizen/TipDetailScreen';
import CitizenProfileScreen from '../screens/citizen/ProfileScreen';

// Superviseur
import SupervisorDashboardScreen from '../screens/supervisor/DashboardScreen';
import MissionsScreen from '../screens/supervisor/MissionsScreen';
import TeamsScreen from '../screens/supervisor/TeamsScreen';
import PredictionsScreen from '../screens/supervisor/PredictionsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function CitizenTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.tabBar,
          borderTopColor: Colors.border,
          height: 70, paddingBottom: 10, paddingTop: 8,
        },
        tabBarActiveTintColor: Colors.tabActive,
        tabBarInactiveTintColor: Colors.tabInactive,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
        tabBarIcon: ({ focused, color, size }) => {
          let n: keyof typeof Ionicons.glyphMap = 'home';
          if (route.name === 'Home') n = focused ? 'home' : 'home-outline';
          if (route.name === 'Alerts') n = focused ? 'warning' : 'warning-outline';
          if (route.name === 'Tips') n = focused ? 'bulb' : 'bulb-outline';
          if (route.name === 'Profile') n = focused ? 'settings' : 'settings-outline';
          return <Ionicons name={n} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={CitizenHomeScreen} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="Alerts" component={AlertsScreen} options={{ tabBarLabel: 'Alertes' }} />
      <Tab.Screen name="Tips" component={TipsScreen} options={{ tabBarLabel: 'Astuces' }} />
      <Tab.Screen name="Profile" component={CitizenProfileScreen} options={{ tabBarLabel: 'Profil' }} />
    </Tab.Navigator>
  );
}

function CitizenStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CitizenTabs" component={CitizenTabs} />
      <Stack.Screen name="NewReport" component={NewReportScreen} />
      <Stack.Screen name="ReportSuccess" component={ReportSuccessScreen} options={{ presentation: 'transparentModal', animation: 'fade' }} />
      <Stack.Screen name="TipDetail" component={TipDetailScreen} />
    </Stack.Navigator>
  );
}

function SupervisorTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.tabBar,
          borderTopColor: Colors.border,
          height: 70, paddingBottom: 10, paddingTop: 8,
        },
        tabBarActiveTintColor: Colors.tabActive,
        tabBarInactiveTintColor: Colors.tabInactive,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
        tabBarIcon: ({ focused, color, size }) => {
          let n: keyof typeof Ionicons.glyphMap = 'grid';
          if (route.name === 'Dashboard') n = focused ? 'grid' : 'grid-outline';
          if (route.name === 'Missions') n = focused ? 'map' : 'map-outline';
          if (route.name === 'Teams') n = focused ? 'people' : 'people-outline';
          if (route.name === 'Predictions') n = focused ? 'sparkles' : 'sparkles-outline';
          if (route.name === 'Profile') n = focused ? 'settings' : 'settings-outline';
          return <Ionicons name={n} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={SupervisorDashboardScreen} options={{ tabBarLabel: 'Tableau' }} />
      <Tab.Screen name="Missions" component={MissionsScreen} options={{ tabBarLabel: 'Missions' }} />
      <Tab.Screen name="Teams" component={TeamsScreen} options={{ tabBarLabel: 'Équipes' }} />
      <Tab.Screen name="Predictions" component={PredictionsScreen} options={{ tabBarLabel: 'IA' }} />
      <Tab.Screen name="Profile" component={CitizenProfileScreen} options={{ tabBarLabel: 'Profil' }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const user = useUserStore((s) => s.user);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : user.role === 'superviseur' ? (
          <Stack.Screen name="Supervisor" component={SupervisorTabs} />
        ) : (
          <Stack.Screen name="Citizen" component={CitizenStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
