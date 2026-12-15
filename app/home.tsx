import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

function Home()
{
    return(
        <View>
            <View style={styles.slogan}>
                <Text>slogan</Text>
            </View>
            <View style={styles.liste}>
                <View style={styles.icone}>    
                    <Text>newPage</Text>
                </View>
                <View style={styles.icone}>
                    <Text>dossier</Text>
                </View>
                <View style={styles.icone}>
                    <Text>parametres</Text>
                </View>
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
  icone: {
    borderWidth: 1,
    borderColor: 'black',
    width: 400,
    height: 400,
    alignItems: 'center',
    justifyContent: 'center'
  },
});