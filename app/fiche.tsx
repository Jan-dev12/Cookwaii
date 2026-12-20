import { useState, useCallback } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, useWindowDimensions, Image } from 'react-native';
import { router, useLocalSearchParams, useFocusEffect } from 'expo-router';

import { listerFiches, supprimerFiche, Fiche } from '../services/stockage';
import { imageIcone } from '../constants/icones';

function FichePage()
{
    const { id } = useLocalSearchParams<{ id: string }>();
    const [fiche, setFiche] = useState<Fiche | null>(null);
    const [chargement, setChargement] = useState(true);
    const [confirmer, setConfirmer] = useState(false);

    const { width } = useWindowDimensions();
    const grandEcran = width >= 768;

    useFocusEffect(
        useCallback(() => {
            listerFiches().then((liste) => {
                setFiche(liste.find((f) => f.id === id) ?? null);
                setChargement(false);
            });
        }, [id])
    );

    const supprimer = async () => {
        if (!fiche) return;
        await supprimerFiche(fiche.id);
        router.replace('/dossier');
    };

    const retour = () => {
    if (router.canGoBack()) {
        router.back();
    } else {
        router.replace('/dossier');
    }
    };

    if (chargement) return <View style={styles.page}><Text>Chargement...</Text></View>;
    if (!fiche) return <View style={styles.page}><Text>Fiche introuvable</Text></View>;

    return (
        <ScrollView style={[styles.fond_lignes, grandEcran ? styles.fond_lignes : styles.fond_colonnes]} contentContainerStyle={styles.page}>
            <View style= {styles.general}>
                <View style={[styles_header.header_lignes, grandEcran ? styles_header.header_lignes : styles_header.header_colonnes]}>
                    <View style={[styles_header.titres_lignes, grandEcran ? styles_header.titres_lignes : styles_header.titres_colonnes]}>
                        <View style={styles_header.titre}>
                            <Text style={styles_contenu.champ} >{fiche.nom}</Text>
                        </View>
                        <View style={styles_header.titre}>
                            <Text style={styles_contenu.champ} >{fiche.dossier}</Text>
                        </View>
                    </View>
                    <View style={[styles_header.icones_lignes, grandEcran ? styles_header.icones_lignes : styles_header.icones_colonnes]}>
                        <View style={styles_header.icone}>
                            {imageIcone(fiche.icone) && (
                                <Image
                                    source={imageIcone(fiche.icone)}
                                    style={styles.icone_image}
                                    resizeMode="contain"
                                />
                            )}
                            <View style={styles_header.favori}>
                                <Text style={{ opacity: 0 }}>favori</Text>
                            </View>
                        </View>
                    </View>
                </View>

                <Text style={styles.section}>Ingrédients</Text>
                {fiche.ingredients.length === 0 ? (
                    <Text style={styles.vide}>Aucun ingrédient</Text>
                ) : (
                    fiche.ingredients.map((item, index) => (
                        <Text key={index} style={styles.ligne}>. {item}</Text>
                    ))
                )}

                <Text style={styles.section}>Étapes</Text>
                {fiche.etapes.length === 0 ? (
                    <Text style={styles.vide}>Aucune étape</Text>
                ) : (
                    fiche.etapes.map((item, index) => (
                        <Text key={index} style={styles.ligne}>{index + 1}. {item}</Text>
                    ))
                )}

                {fiche.astuces.length > 0 && (
                    <>
                        <Text style={styles.section}>Astuces</Text>
                        {fiche.astuces.map((item, index) => (
                            <Text key={index} style={styles.ligne}>. {item}</Text>
                        ))}
                    </>
                )}

                <View style={[styles.boutons]}>
                    <Pressable style={({ pressed }) => [styles.bouton_lignes, grandEcran ? styles.bouton_lignes : styles.bouton_colonnes, pressed && styles.bouton_enfonce]} onPress={retour}>
                        <Text>Retour</Text>
                    </Pressable>

                    {confirmer ? (
                        <>
                            <Pressable style={({ pressed }) => [styles.bouton_lignes, grandEcran ? styles.bouton_lignes : styles.bouton_colonnes, pressed && styles.bouton_enfonce]} onPress={supprimer}>
                                <Text>Confirmer</Text>
                            </Pressable>
                            <Pressable style={({ pressed }) => [styles.bouton_lignes, grandEcran ? styles.bouton_lignes : styles.bouton_colonnes, pressed && styles.bouton_enfonce]} onPress={() => setConfirmer(false)}>
                                <Text>Annuler</Text>
                            </Pressable>
                        </>
                    ) : (
                        <>
                            <Pressable
                                style={({ pressed }) => [styles.bouton_lignes, grandEcran ? styles.bouton_lignes : styles.bouton_colonnes, pressed && styles.bouton_enfonce]}
                                onPress={() => router.push({ pathname: '/new', params: { id: fiche.id } })}
                            >
                                <Text>Modifier</Text>
                            </Pressable>
                            <Pressable style={({ pressed }) => [styles.bouton_lignes, grandEcran ? styles.bouton_lignes : styles.bouton_colonnes, pressed && styles.bouton_enfonce]} onPress={() => setConfirmer(true)}>
                                <Text>Supprimer</Text>
                            </Pressable>
                        </>
                    )}
                </View>
            </View>
        </ScrollView>
    );
}

export default FichePage

const styles = StyleSheet.create({
    icone_image: {
        width: '80%',
        height: '80%',
    },
    general: {
        width: '90%',
    },
    fond_lignes: {
        backgroundColor: '#F0E9F8',
        marginHorizontal: '20%',
    },
    fond_colonnes: {
        backgroundColor: '#F0E9F8',
        marginHorizontal: '2%',
    },
    page: {
        padding: 20,
        alignItems: 'center'
    },
    titre: {
        fontSize: 24,
        marginBottom: 4,
    },
    dossier: {
        color: 'gray',
        marginBottom: 20,
    },
    section: {
        fontSize: 18,
        marginTop: 20,
        marginBottom: 8,
        borderBottomWidth: 1,
        paddingBottom: 4,
    },
    ligne: {
        paddingVertical: 4,
    },
    vide: {
        color: 'gray',
    },
    boutons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 40,
    },
    bouton_lignes: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 100,
        height: 30,
        backgroundColor: '#f3e5f8',
        boxShadow: '6px 6px 12px #cfc2dc, -6px -6px 12px #ffffff',
        borderRadius: 15,
    },
    bouton_colonnes: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 80,
        height: 50,
        backgroundColor: '#f3e5f8',
        boxShadow: '6px 6px 12px #cfc2dc, -6px -6px 12px #ffffff',
    },
    bouton_enfonce: {
        boxShadow: 'inset 4px 4px 8px #cfc2dc, inset -4px -4px 8px #ffffff',
    },
})

const styles_header = StyleSheet.create({
    generals: {
        backgroundColor: '#f3e5f8',
    },
    general: {
        backgroundColor: '#F0E9F8'
    },
    header_lignes: {
        flexDirection: 'row',
        marginBottom: 40,
    },
    header_colonnes: {
        flexDirection: 'column',
        justifyContent: 'center'
    },
    titres_lignes: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    titres_colonnes: {
        alignItems: 'center',
    },
    titre: {
        justifyContent: 'center',
        alignItems: 'flex-start',
        height: 50,
        width: '90%',
        borderBottomWidth: 1,
    },
    icone: {
        width: 200,
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 15,
        boxShadow: 'inset 4px 4px 8px #cfc2dc, inset -4px -4px 8px #ffffff',
    },
    icones_lignes: {
        flexDirection: 'row-reverse',
        justifyContent: 'center',
        alignItems: 'flex-end',
        flex: 1,

    },
    icones_colonnes: {
        marginVertical: 50,
    },
    favori: {
        height: 50,
        width: 50,
        marginHorizontal: 20,
        position: 'absolute',
        right: 200,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center'
    },
    listes_lignes: {
        flex: 1,
        justifyContent: 'center',
    },
    listes_colonnes: {
        alignItems: 'center'
    },
    liste: {
        height: 80,
        width: '80%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cubes: {
        flexDirection: 'row',
        width: '100%',
        borderTopWidth: 1,
        borderBottomWidth: 1,
    },
    cube: {
        flex: 1,              
        aspectRatio: 1,       
        alignItems: 'center',
        justifyContent: 'center',
    },
    actif: {
        backgroundColor: '#E8D9F7'
    },
    slogan: {

    }
})

const styles_contenu = StyleSheet.create({
    ligne_saisie: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    champ_ligne: {
        flex: 1,
        padding: 6,
    },
    champ: {
        padding: 6,
    },
    contenus: {
        alignItems: 'center',
        marginBottom: 40,
        padding: 20,
    },
    contenu_lignes: {
        alignItems: 'center',
        width: '70%',
    },
    contenu_colonnes: {
        alignItems: 'center',
        width: '100%',
    },
    bouton: {
        alignItems: 'center',
        width: 100,
        height: 30,
        justifyContent: 'center',
        backgroundColor: '#DE9DD1',
    },
    boutons_lignes: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 20,
    },
    boutons_colonnes: {
        justifyContent: 'space-between'
    },
    pages: {
        width: '90%',
    },
    page: {
        margin: 5,
        padding: 10,
        flexDirection: 'row',
        alignItems: 'center'
    },
    ligne_continue: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '60%',
        justifyContent: 'flex-end'
    },
    trait: {
        height: 1,
        backgroundColor: 'black',
        width: '100%',
        marginLeft: 10,
    }
})