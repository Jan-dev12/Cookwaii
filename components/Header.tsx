import { StyleSheet, Text, View, Pressable } from 'react-native';
import { router } from 'expo-router';

function header()
{
  return(
      <View style={styles.header}>
          <Pressable onPress={() => router.push('/')}>
                  <View>    
                      <Text>Accueil</Text>
                  </View>
              </Pressable>
          <Text style={styles.title}>Cookwaii</Text>
          <Text>Thème</Text>
      </View>
  );
}

export default header

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 3,
    borderBottomColor: '#DE9DD1',
    padding: 30,
    alignItems: 'center'
  },
  title: {
    padding: 10,
    fontSize: 20,
  }
});