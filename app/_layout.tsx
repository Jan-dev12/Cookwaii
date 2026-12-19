import { Stack } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts, CherryBombOne_400Regular } from '@expo-google-fonts/cherry-bomb-one';
import { Comfortaa_400Regular, Comfortaa_700Bold } from '@expo-google-fonts/comfortaa';

import Header from '../components/Header';
import Footer from '../components/Footer';

function Layout() 
{
  const [chargee] = useFonts({
  CherryBombOne_400Regular,
  Comfortaa_400Regular,
  Comfortaa_700Bold,
});

  if (!chargee) return null;
  
  return (
    
    <View style={styles.container}>
      <Header />
      
      <View style={styles.content}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#e8d9f7' },
          }}
        >
          <Stack.Screen name="new" options={{ animation: 'slide_from_left' }} />
          <Stack.Screen name="parametre" options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="dossier" options={{ animation: 'slide_from_right' }} />
          <Stack.Screen name="index" options={{ animation: 'fade' }} />
          <Stack.Screen name="fiche" options={{ animation: 'slide_from_right' }} />
        </Stack>
      </View>

      <Footer />
      <StatusBar style="auto" />
    </View>
  );
}

export default Layout

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0E9F8',
    
  },
  title: {
    borderWidth: 2,
    padding: 20,
  },
  content: {
    flex: 1,
  }
});