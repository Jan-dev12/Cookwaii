import { StyleSheet, Text, View, Pressable } from 'react-native';
import { router, usePathname } from 'expo-router';

const TITRES: Record<string, string> = {
  '/': 'Cookwaii',
  '/new': 'Nouvelle page',
  '/dossier': 'Dossier',
  '/parametre': 'Paramètres',
};

function header()
{
  const pathname = usePathname();
  const titre = TITRES[pathname] ?? 'Cookwaii';

  return(
      <View style={styles.header}>
          <Pressable onPress={() => router.push('/')}>
                  <View>    
                      <Text>Accueil</Text>
                  </View>
              </Pressable>
          <Text style={styles.title}>{titre}</Text>
          <Text style={{ opacity: 0 }}>Thème</Text>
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
    padding: 10,
    alignItems: 'center'
  },
  title: {
    padding: 5,
    fontSize: 30,
    fontFamily: 'CherryBombOne_400Regular',
  }
});