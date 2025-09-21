// App.tsx
import React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { theme } from './src/config/theme';
import RootNavigator from './src/navigation/RootNavigator';
import { I18nManager } from 'react-native';
import { useFonts }  from 'expo-font';

// تأكد RTL مفعّل لو مش مفعّل من قبل
I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

export default function App() {

  const [fontsLoaded] = useFonts({
    'Font': require('./assets/fonts/Israr-Syria.otf'),
  });

  if (!fontsLoaded) {
    return null; // ممكن تحط ActivityIndicator لو تحب
  }
  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </PaperProvider>
  );
}
