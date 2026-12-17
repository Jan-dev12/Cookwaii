import { useWindowDimensions, Pressable, View, StyleSheet } from 'react-native';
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
          <Text>slogan</Text>
      </View>
      
      <View style={[styles.liste_ligne, grandEcran ? styles.liste_ligne : styles.liste_colonne]}>
        
        <Pressable 
          style={[styles.item_ligne, grandEcran ? styles.item_ligne : styles.item_colonne]} 
          onPress={() => router.push('/new')}
        >
            <View style={styles.icone}>    
                <Text>newPage</Text>
            </View>
        </Pressable>

        <Pressable 
          style={[styles.item_ligne, grandEcran ? styles.item_ligne : styles.item_colonne]} 
          onPress={() => router.push('/dossier')}
        >
            <View style={styles.icone}>
                <Text>dossier</Text>
            </View>
        </Pressable>

        <Pressable 
          style={[styles.item_ligne, grandEcran ? styles.item_ligne : styles.item_colonne]} 
          onPress={() => router.push('/parametre')}
        >
            <View style={styles.icone}>
                <Text>parametres</Text>
            </View>
        </Pressable>

      </View>
    </View>
  );
}

export default Home

const styles = StyleSheet.create({
  home: {
    backgroundColor: '#f3e5f8',
    height: '100%',
  },
  slogan: {
    alignItems: 'center',
    height: 200,
    justifyContent: 'center',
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
    width: '20%'
    
  },
  item_colonne: {
    width: 100
    
  },
  icone: {
    alignItems: 'center',
    justifyContent: 'center',
    aspectRatio: 1,
    backgroundColor: '#DE9DD1'
  },
});