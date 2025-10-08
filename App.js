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
    // Chỉ ẩn navigation bar nếu muốn, ở đây ta giữ nguyên để 3 nút hiển thị
    // NavigationBar.setVisibilityAsync('visible'); 
    NavigationBar.setBehaviorAsync('overlay-swipe'); // để nó nằm phía dưới app, không che nội dung
  }, []);
  
  return (
  <SafeAreaProvider>
    <SafeAreaView className="flex-1 bg-white">
    <NavigationContainer>
        <AppNavigation />
    </NavigationContainer>
    </SafeAreaView>
  </SafeAreaProvider>
  );
}
