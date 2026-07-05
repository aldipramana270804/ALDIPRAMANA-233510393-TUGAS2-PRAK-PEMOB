import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import RingkasanScreen from './src/screens/RingkasanScreen';
import PertemuanScreen from './src/screens/PertemuanScreen';
import JadwalScreen from './src/screens/JadwalScreen';
import colors from './src/theme/colors';

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Ringkasan: 'book-outline',
  Pertemuan: 'calendar-outline',
  Jadwal: 'today-outline',
};

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor={colors.primary} />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.textMuted,
            tabBarStyle: {
              backgroundColor: colors.surface,
              borderTopColor: colors.border,
              borderTopWidth: 1,
              height: 58,
              paddingBottom: 6,
              paddingTop: 5,
            },
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '600',
            },
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={
                  focused ? TAB_ICONS[route.name] : `${TAB_ICONS[route.name]}`
                }
                size={size - 2}
                color={color}
              />
            ),
          })}
        >
          <Tab.Screen
            name="Ringkasan"
            component={RingkasanScreen}
            options={{ title: 'Ringkasan' }}
          />
          <Tab.Screen
            name="Pertemuan"
            component={PertemuanScreen}
            options={{ title: 'Pertemuan' }}
          />
          <Tab.Screen
            name="Jadwal"
            component={JadwalScreen}
            options={{ title: 'Jadwal' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
