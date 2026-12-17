import { useWindowDimensions, Pressable, Text, View, StyleSheet, ScrollView } from 'react-native';
import { useState, useCallback } from 'react';
import { router, useFocusEffect } from 'expo-router';

import { listerFiches, Fiche } from '../services/stockage';

function Dossier()
{
    const [fiches, setFiches] = useState<Fiche[]>([]);
    const [selection, setSelection] = useState<string | null>(null);      
    const [ficheId, setFicheId] = useState<string | null>(null);
    

    useFocusEffect(
    useCallback(() => {
        listerFiches().then(setFiches);
    }, [])
    );

    const dossiers = [...new Set(fiches.map((f) => f.dossier))];
    const selectionValide = selection !== null && dossiers.includes(selection);
    const contenu = fiches.filter((f) => f.dossier === selection);
    const ficheChoisie = fiches.find((f) => f.id === ficheId) ?? null; 

    const choisirDossier = (nom: string) => {
        setSelection(nom);
        setFicheId(null);
    };

    const { width } = useWindowDimensions();
    const grandEcran = width >= 768;

    return(
        <View style={[styles.contenu_lignes, grandEcran ? styles.contenu_lignes : styles.contenu_colonnes]}>
            <View style={styles.dossiers}>
                <ScrollView style={[styles.dossier_lignes, grandEcran ? styles.dossier_lignes : styles.dossier_colonnes]}>
                    {dossiers.length === 0 ? (
                        <Text style={styles.vide}>Aucune fiche pour l'instant</Text>
                    ) : (
                        dossiers.map((nom) => (
                            <Pressable
                                key={nom}
                                style={[styles.fiches1, selection === nom && styles.actif]}
                                onPress={() => choisirDossier(nom)}
                            >
                                <Text>{nom}</Text>
                            </Pressable>
                        ))
                    )}
                </ScrollView>

                <ScrollView style={[styles.dossier_lignes, grandEcran ? styles.dossier_lignes : styles.dossier_colonnes]}>
                    {!selectionValide ? (
                        <Text style={styles.vide}>Choisis un dossier</Text>
                    ) : (
                        contenu.map((f) => (
                            <Pressable
                                key={f.id}
                                style={[styles.fiches2, ficheChoisie?.id === f.id && styles.actif]}
                                onPress={() => setFicheId(f.id)}
                            >
                                <Text>{f.nom}</Text>
                            </Pressable>
                        ))
                    )}
                </ScrollView>
            </View>

            <View style={styles.image}>
                <Pressable
                    style={styles.photo}
                    disabled={ficheChoisie === null}
                    onPress={() =>
                        ficheChoisie &&
                        router.push({
                            pathname: '/fiche',
                            params: { id: ficheChoisie.id },
                        })
                    }
                >
                    <Text>{ficheChoisie?.icone ?? ''}</Text>
                    <Text>{ficheChoisie?.nom ?? 'image'}</Text>
                </Pressable>
            </View>
        </View>
    );
}

export default Dossier

const styles = StyleSheet.create({
    vide: {
        padding: 12,
    },
    contenu_lignes: {
        height: '100%',
        flexDirection: 'row',
        backgroundColor: '#f3e5f8',
    },
    contenu_colonnes: {
        flexDirection: 'column-reverse',
        backgroundColor: '#f3e5f8',
    },
    dossiers: {
        flex: 1,
        flexDirection: 'row',
    },
    dossier_lignes: {
        borderEndWidth: 3,
        flex: 1,
        borderColor: '#dda4d3',
        
    },
    dossier_colonnes: {
        borderTopWidth: 3,
        borderRightWidth: 3,
        flex: 1,
        borderColor: '#dda4d3',
        
    },
    fiches1: {
        height: 60,
        justifyContent: 'center',
        padding: 5,
    },
    fiches2: {
        height: 60,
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