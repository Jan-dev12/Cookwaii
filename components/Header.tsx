import { StyleSheet, View, Pressable, useWindowDimensions } from 'react-native';
import Text from '../components/Texte';
import { router, usePathname } from 'expo-router';


const TITRES: Record<string, string> = {
  '/': 'Cookwaii',
  '/new': 'Nouvelle page',
  '/dossier': 'Dossier',
  '/parametre': 'Paramètres',
  '/fiche': 'Recette',
};


function Header()
{
  const { width } = useWindowDimensions();
  const grandEcran = width >= 768;

  const pathname = usePathname();
  const titre = TITRES[pathname] ?? 'Cookwaii';
  const surAccueil = pathname === '/';

  return(
      <View style={[styles.header_lignes, grandEcran ? styles.header_lignes : styles.header_colonnes]}>
          <Pressable onPress={() => router.push('/')}>
            {({ pressed }) => (
              <View style={[styles.accueil, pressed && styles.accueil_enfonce]}>    
                  <Text>Accueil</Text>
              </View>
            )}
          </Pressable>
          <Text style={[styles.title_lignes, grandEcran ? styles.title_lignes : styles.title_colonnes]}>{titre}</Text>
          <Text style={{ opacity: surAccueil ? 0 : 0, padding: 10 }}>Thème</Text>
      </View>
  );
}

export default Header

const styles = StyleSheet.create({
  accueil: {
    height: 40,
    boxShadow: '6px 6px 12px #cfc2dc, -6px -6px 12px #ffffff',
    padding: 10,
    borderRadius: 15,
    justifyContent: 'center'
  },
  accueil_enfonce: {
    boxShadow: 'inset 4px 4px 8px #cfc2dc, inset -4px -4px 8px #ffffff',
  },
  header_lignes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 3,
    borderBottomColor: '#DE9DD1',
    alignItems: 'center',
  },
  header_colonnes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 3,
    borderBottomColor: '#DE9DD1',
    paddingTop: 20,
    paddingBottom: 5,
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
  },
});