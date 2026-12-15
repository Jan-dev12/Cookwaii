import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Header from './components/Header';
import Home from './pages/home';
import Footer from './components/Footer';

export default function App() {
  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.content}>
        <Home />
      </View>

      <Footer />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3e5f8',

  },
  title: {
    borderWidth: 2,
    padding: 20,
  },
  content: {
    flex: 1
  }
});
