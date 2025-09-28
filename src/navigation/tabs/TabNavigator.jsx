import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image } from 'react-native';

import HomeStack from '../stacks/HomeStack.jsx';
import StatisticsScreen from '../../screens/Statistics/StatisticsScreen.jsx';
import ExploreScreen from '../../screens/Explore/ExploreScreen.jsx';
import ProfileScreen from '../../screens/Profile/ProfileScreen.jsx';

const Tab = createBottomTabNavigator();

const icons = {
  TabHome: {
    default: require('../../assets/icons/home.png'),
    focused: require('../../assets/icons/home-filled.png'),
  },
  TabStatistics: {
    default: require('../../assets/icons/stats.png'),
    focused: require('../../assets/icons/stats-filled.png'),
  },
  TabExplore: {
    default: require('../../assets/icons/explore.png'),
    focused: require('../../assets/icons/explore-filled.png'),
  },
  TabProfile: {
    default: require('../../assets/icons/profile.png'),
    focused: require('../../assets/icons/profile-filled.png'),
  },
};

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#4CAF50',
        tabBarInactiveTintColor: '#999',
        tabBarIcon: ({ focused, size }) => {
          const iconSet = icons[route.name] || icons.TabHome;
          const src = focused ? iconSet.focused : iconSet.default;
          return <Image source={src} style={{ width: size, height: size, resizeMode: 'contain' }} />;
        },
      })}
    >
      <Tab.Screen name="TabHome" component={HomeStack} options={{ title: 'Звички' }} />
      <Tab.Screen name="TabStatistics" component={StatisticsScreen} options={{ title: 'Статистика' }} />
      <Tab.Screen name="TabExplore" component={ExploreScreen} options={{ title: 'Огляди' }} />
      <Tab.Screen name="TabProfile" component={ProfileScreen} options={{ title: 'Профіль' }} />
    </Tab.Navigator>
  );
}
