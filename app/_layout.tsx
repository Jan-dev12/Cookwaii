import { Stack } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import Header from '../components/Header';
import Footer from '../components/Footer';

function Layout() 
{
  return (
    
    <View style={styles.container}>
      <Header />
      
      <View style={styles.content}>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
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