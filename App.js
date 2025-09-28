import { useFonts } from 'expo-font';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StatusBar } from 'expo-status-bar';
import RootNavigator from '@/navigation/RootNavigator';
import { ThemeProvider } from '@/state/theme/ThemeContext';
import { Provider } from 'react-redux';
import { store } from '@/state/store';
import React from 'react';

export default function App(){
  const [fontsLoaded] = useFonts({
    Ionicons: require('@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.ttf'),
    //...Ionicons.font,
    //...MaterialCommunityIcons.font,
  });
  if(!fontsLoaded) return null;

  return (
    <Provider store={store}>
      <ThemeProvider>
        <RootNavigator/>
        <StatusBar style="auto"/>
      </ThemeProvider>
    </Provider>
  );
}
