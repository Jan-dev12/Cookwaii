import { useWindowDimensions, Pressable, View, StyleSheet, Image } from 'react-native';
import Text from '../components/Texte';
import { router } from 'expo-router';
import { sauvegarderFiche, listerFiches } from '../services/stockage';

function Home()
{
  const { width } = useWindowDimensions();
  const grandEcran = width >= 768;
  
  return(
    <View style ={styles.home}>

      <View style={styles.slogan}>
        <Image
          source={require('../assets/nuage_slogan.png')}
          style={styles.nuage}
          resizeMode="cover"
        />
        <Text style={styles.slogan_texte}>Coucou ^^</Text>
        <Text style={styles.slogan_texte}>Quelle recette allons-nous consulter aujourd'hui ?</Text>
      </View>
      
      <View style={[styles.liste_ligne, grandEcran ? styles.liste_ligne : styles.liste_colonne]}>
        
        <Pressable
          style={[styles.item_ligne, grandEcran ? styles.item_ligne : styles.item_colonne]}
          onPress={() => router.push('/new')}
        >
          {({ pressed }) => (
            <View style={[styles.icone, pressed && styles.icone_enfonce]}>
              <Text>newPage</Text>
            </View>
          )}
        </Pressable>

        <Pressable 
          style={[styles.item_ligne, grandEcran ? styles.item_ligne : styles.item_colonne]} 
          onPress={() => router.push('/dossier')}
        >
          {({ pressed }) => (
            <View style={[styles.icone, pressed && styles.icone_enfonce]}>
              <Text>dossier</Text>
            </View>
          )}
        </Pressable>

        <Pressable 
          style={[styles.item_ligne, grandEcran ? styles.item_ligne : styles.item_colonne]} 
          onPress={() => router.push('/parametre')}
        >
          {({ pressed }) => (
            <View style={[styles.icone, pressed && styles.icone_enfonce]}>
              <Text>parametres</Text>
            </View>
          )}
        </Pressable>

      </View>
    </View>
  );
}

export default Home

const styles = StyleSheet.create({
  home: {
    backgroundColor: '#f3e5f8',
    height: '97%',
    width: '95%',
    margin: 10,
    borderRadius: 15,
    justifyContent: 'center',
    alignSelf: 'center'
  },
  slogan: {
    alignItems: 'center',
    height: 200,
    justifyContent: 'center',
  },
  slogan_texte: {
    textAlign: 'center',
  },
  nuage: {
    width: 300,
    height: 200,
    position: 'absolute',
  },
  liste_ligne: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  liste_colonne: {
    flexDirection: 'column',
    alignItems: 'center',
    height: '60%'
  },
  item_ligne: {
    width: '20%',
    
  },
  item_colonne: {
    width: 100
    
  },
  icone: {
    alignItems: 'center',
    justifyContent: 'center',
    aspectRatio: 1,
    borderRadius: 16,
    backgroundColor: '#f3e5f8',
    boxShadow: '6px 6px 12px #cfc2dc, -6px -6px 12px #ffffff',
  },
  icone_enfonce: {
    boxShadow: 'inset 4px 4px 8px #cfc2dc, inset -4px -4px 8px #ffffff',
  }
});