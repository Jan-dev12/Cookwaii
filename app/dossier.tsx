import { useWindowDimensions, Pressable, Text, View, StyleSheet } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';

const donnees: Record<string, string[]> = {
    fruits: ['pomme', 'poire', 'banane', 'orange', 'fraise'],
    legumes: ['carotte', 'poireau', 'courgette'],
    viandes: ['poulet', 'boeuf'],
};

function Dossier()
{
    const [selection, setSelection] = useState<string | null>(null);
    const [fiche, setFiche] = useState<string | null>(null);

    const choisirDossier = (nom: string) => {
        setSelection(nom);
        setFiche(null);
    };

    const { width } = useWindowDimensions();
    const grandEcran = width >= 768;

    return(
        <View style={[styles.contenu_lignes, grandEcran ? styles.contenu_lignes : styles.contenu_colonnes]}>
            <View style={styles.dossiers}>
                <View style={styles.dossier}>
                    {Object.keys(donnees).map((nom) => (
                        <Pressable
                            key={nom}
                            style={[styles.fiches1, selection === nom && styles.actif]}
                            onPress={() => setSelection(nom)}
                        >
                            <Text>{nom}</Text>
                        </Pressable>
                    ))}
                </View>

                <View style={styles.dossier}>
                    {selection === null ? (
                        <Text>Choisis un dossier</Text>
                    ) : (
                        donnees[selection].map((item, index) => (
                        <Pressable
                            key={index}
                            style={[styles.fiches2, fiche === item && styles.actif]}
                            onPress={() => setFiche(item)}
                        >
                            <Text>{item}</Text>
                        </Pressable>
                        ))
                    )}
                </View>
            </View>

            <View style={styles.image}>
                <Pressable
                    style={styles.photo}
                    disabled={fiche === null}
                    onPress={() =>
                    router.push({
                        pathname: '/fiche',
                        params: { dossier: selection, nom: fiche },
                    })
                    }
                >
                    <Text>{fiche ?? 'image'}</Text>
                </Pressable>
            </View>
        </View>
    );
}

export default Dossier

const styles = StyleSheet.create({
    contenu_lignes: {
        height: '100%',
        flexDirection: 'row',
        backgroundColor: '#f3e5f8'
    },
    contenu_colonnes: {
        flexDirection: 'column-reverse',
        backgroundColor: '#f3e5f8'
    },
    dossiers: {
        flex: 1,
        flexDirection: 'row',
    },
    dossier: {
        borderEndWidth: 3,
        flex: 1,
        borderColor: '#dda4d3',
    },
    fiches1: {
        height: '10%',
        justifyContent: 'center',
        padding: 5,
    },
    fiches2: {
        height: '10%',
        justifyContent: 'center',
        padding: 5,
    },
    image: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    photo: {
        backgroundColor: '#E8D9F7',
        height: '80%',
        width: '80%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    actif: {
        backgroundColor: '#E8D9F7',
    },
})