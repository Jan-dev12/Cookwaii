import { Pressable, Text, View, StyleSheet } from 'react-native';
import { router } from 'expo-router';

function Home()
{
    return(
        <View>
            <View style={styles.slogan}>
                <Text>slogan</Text>
            </View>
            <View style={styles.liste}>
                <Pressable style={styles.item} onPress={() => router.push('/new')}>
                    <View style={styles.icone}>    
                        <Text>newPage</Text>
                    </View>
                </Pressable>
                <Pressable style={styles.item} onPress={() => router.push('/dossier')}>
                    <View style={styles.icone}>
                        <Text>dossier</Text>
                    </View>
                </Pressable>

                <Pressable style={styles.item} onPress={() => router.push('/parametre')}>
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
  slogan: {
    alignItems: 'center',
    height: 200,
    justifyContent: 'center',
  },
  liste: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  item: {
    width: '20%'
  },
  icone: {
    borderWidth: 1,
    borderColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    aspectRatio: 1,
  },
});