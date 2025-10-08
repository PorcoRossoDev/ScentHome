import './global.css';
import { ScreenContent } from 'components/ScreenContent';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AppNavigation from './app/navigation/AppNavigator'
import * as NavigationBar from 'expo-navigation-bar';
import { useEffect } from 'react';

export default function App() {

  useEffect(() => {
    // Ẩn navigation bar
    NavigationBar.setVisibilityAsync('hidden'); // 'hidden' | 'visible' | 'immersive'
    NavigationBar.setBehaviorAsync('overlay-swipe'); // chế độ overlay swipe
  }, []);
  
  return (
    <>
   <StatusBar translucent backgroundColor="bg-primary" style="dark" />
  <SafeAreaProvider>
    <SafeAreaView className="flex-1 bg-white">
    <NavigationContainer>
        <AppNavigation />
    </NavigationContainer>
    </SafeAreaView>
  </SafeAreaProvider>
</>
  );
}
