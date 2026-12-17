import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Text from '../components/Texte';

function footer()
{
    const { width } = useWindowDimensions();
    const grandEcran = width >= 768;

    return(
        <View style={[styles.footer_lignes, grandEcran ? styles.footer_lignes : styles.footer_colonnes]}>
            <Text>Version 1.0</Text>
            <Text style={{ opacity: 0 }}>Aide</Text>
        </View>
    );
}

export default footer

const styles = StyleSheet.create({
    footer_lignes: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        height: 60,
        alignItems: 'center',
        borderTopWidth: 3,
        borderTopColor: '#dda4d3',
    },
    footer_colonnes: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        height: 50,
        alignItems: 'center',
        borderTopWidth: 3,
        borderTopColor: '#dda4d3',
    }
});