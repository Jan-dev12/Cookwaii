import { StyleSheet, View, Pressable, useWindowDimensions } from 'react-native';
import Text from '../components/Texte';
import { router, usePathname } from 'expo-router';

const TITRES: Record<string, string> = {
  '/': 'Cookwaii',
  '/new': 'Nouvelle page',
  '/dossier': 'Dossier',
  '/parametre': 'Paramètres',
};


function Header()
{
  const { width } = useWindowDimensions();
  const grandEcran = width >= 768;

  const pathname = usePathname();
  const titre = TITRES[pathname] ?? 'Cookwaii';

  return(
      <View style={[styles.header_lignes, grandEcran ? styles.header_lignes : styles.header_colonnes]}>
          <Pressable onPress={() => router.push('/')}>
                  <View>    
                      <Text>Accueil</Text>
                  </View>
              </Pressable>
          <Text style={[styles.title_lignes, grandEcran ? styles.title_lignes : styles.title_colonnes]}>{titre}</Text>
          <Text style={{ opacity: 0 }}>Thème</Text>
      </View>
  );
}

export default Header

const styles = StyleSheet.create({
  header_lignes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 3,
    borderBottomColor: '#DE9DD1',
    alignItems: 'center'
  },
  header_colonnes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 3,
    borderBottomColor: '#DE9DD1',
    padding: 10,
    alignItems: 'center'
  },
  title_lignes: {
    padding: 5,
    fontSize: 40,
    fontFamily: 'CherryBombOne_400Regular',
    color: 'pink'
  },
  title_colonnes: {
    padding: 5,
    fontSize: 40,
    fontFamily: 'CherryBombOne_400Regular',
  }
});