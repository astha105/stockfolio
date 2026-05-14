import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import PortfolioScreen from './src/screens/PortfolioScreen';
import MarketScreen from './src/screens/MarketsScreen';
import WatchlistScreen from './src/screens/WatchlistScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import { colors } from './src/theme';

const Tab = createBottomTabNavigator();

const TAB_ICONS: Record<string, { active: string; inactive: string }> = {
  Portfolio: { active: 'pie-chart',      inactive: 'pie-chart-outline' },
  Market:    { active: 'trending-up',    inactive: 'trending-up-outline' },
  Watchlist: { active: 'bookmark',       inactive: 'bookmark-outline' },
  Profile:   { active: 'person-circle',  inactive: 'person-circle-outline' },
};

function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, size }) => {
            const icons = TAB_ICONS[route.name];
            return (
              <Icon
                name={focused ? icons.active : icons.inactive}
                size={size}
                color={focused ? colors.gold : colors.textMuted}
              />
            );
          },
          tabBarActiveTintColor: colors.gold,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarStyle: {
            height: 72,
            paddingBottom: 12,
            paddingTop: 10,
            backgroundColor: colors.navBg,
            borderTopWidth: 1,
            borderTopColor: colors.border,
          },
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '600',
            letterSpacing: 0.4,
          },
        })}>

        <Tab.Screen name="Portfolio" component={PortfolioScreen} />
        <Tab.Screen name="Market"    component={MarketScreen} />
        <Tab.Screen name="Watchlist" component={WatchlistScreen} />
        <Tab.Screen name="Profile"   component={ProfileScreen} />

      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default App;
