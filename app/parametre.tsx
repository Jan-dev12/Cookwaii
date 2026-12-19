import { Pressable, View, StyleSheet, Linking, Image } from 'react-native';
import Text from '../components/Texte';
import { router } from 'expo-router';
import Constants from 'expo-constants';

function Parametre()
{
    const version = Constants.expoConfig?.version ?? '1.0.0';

    return(
        <View style={styles.parametre}>
            <View style={styles.logo}>
                <Image
                    source={require('../assets/icone_sans_fond.png')}
                    style={styles.icone}
                />
            </View>

            <Text style={styles.nom}>Cookwaii</Text>
            <Text style={styles.version}>Version {version}</Text>

            <Text style={styles.description}>
                Une application pour avoir tes recettes dans ta poches.
            </Text>

            <Pressable
                style={styles.bouton}
                onPress={() => Linking.openURL('mailto:ton.adresse@exemple.com')}
            >
                <Text >Nous contacter</Text>
            </Pressable>

            <Text style={styles.copyright}>© 2026 Majchrzak Janek</Text>
        </View>
    );
}

export default Parametre

const styles = StyleSheet.create({
    parametre: {
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 100,
        width: '50%',
        left: '25%',
        alignContent: 'center',
        padding: 10,
        backgroundColor: '#e8d9f7',
        borderRadius: 10,
        boxShadow: '6px 6px 12px #cfc2dc, -6px -6px 12px #ffffff',

    },
    logo: {
        alignItems: 'center', 
        justifyContent: 'center', 
        marginBottom: 16,
        borderRadius: 15,
        boxShadow: 'inset 4px 4px 8px #cfc2dc, inset -4px -4px 8px #ffffff',
    },
    icone: {
        width: 100,
        height: 100,
    },
    nom: { 
        fontSize: 24, 
        fontWeight: 'bold' 
    },
    version: { 
        color: 'gray', 
        marginBottom: 16 
    },
    description: { 
        textAlign: 'center', 
        marginBottom: 24 
    },
    bouton: { 
        padding: 12, 
        borderWidth: 1, 
        marginBottom: 24,
        display: 'none'
    },
    copyright: { 
        color: 'gray', 
        fontSize: 12 
    },
})