import { useWindowDimensions, StyleSheet, View, Pressable, ScrollView, Image, KeyboardAvoidingView } from 'react-native';
import Text from '../components/Texte';
import TextInput from '../components/ChampTexte';
import { useState, useEffect } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { ICONES, imageIcone } from '../constants/icones';

import { sauvegarderFiche, listerFiches } from '../services/stockage';

function New()
{
    const [nom, setNom] = useState('');
    const [dossier, setDossier] = useState('');
    const [erreur, setErreur] = useState('');

    const [ingredient, setingredient] = useState<string[]>([]);
    const [etapes, setetapes] = useState<string[]>([]);
    const [astuces, setastuces] = useState<string[]>([]);

    const [choix, setChoix] = useState<string>('Choisir une icone');

    const { id } = useLocalSearchParams<{ id?: string }>();

    useEffect(() => {
        if (!id) return;
        listerFiches().then((liste) => {
            const f = liste.find((x) => x.id === id);
            if (!f) return;
            setNom(f.nom);
            setDossier(f.dossier);
            setChoix(f.icone ?? 'vide');
            setingredient(f.ingredients.length ? f.ingredients : ['']);
            setetapes(f.etapes.length ? f.etapes : ['']);
            setastuces(f.astuces);
        });
    }, [id]);

    const { width } = useWindowDimensions();
    const grandEcran = width >= 768;

    const modifier = (liste: string[], setListe: (l: string[]) => void, index: number, texte: string) => {
    const copie = [...liste];
    copie[index] = texte;
    setListe(copie);
    };

    const valider = async () => {
        if (nom.trim() === '') {
            setErreur('Donne un nom à la fiche');
            return;
        }
        if (dossier.trim() === '') {
            setErreur('Indique un dossier');
            return;
        }
        if (choix.trim() === 'Choisir une icone') {
            setErreur('Choisie une icone');
            return;
        }
        setErreur('');

        await sauvegarderFiche({
            id: id ?? Date.now().toString(), 
            nom: nom.trim(),
            dossier: dossier.trim() || 'Sans dossier',
            icone: choix,
            ingredients: ingredient.filter((x) => x.trim() !== ''),
            etapes: etapes.filter((x) => x.trim() !== ''),
            astuces: astuces.filter((x) => x.trim() !== ''),
        });

        if (id) {
            // modification : on referme le formulaire et on retombe sur la fiche déjà ouverte
            if (router.canGoBack()) router.back();
            else router.replace({ pathname: '/fiche', params: { id } });
        } else {
        router.replace('/dossier');
        }
    }
    return(
        <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding" keyboardVerticalOffset={0}>
            <ScrollView style= {styles_header.generals} contentContainerStyle={{ padding: 16 }}>
            <View style= {styles_header.general}>
                <View style={[styles_header.header_lignes, grandEcran ? styles_header.header_lignes : styles_header.header_colonnes]}>
                    <View style={[styles_header.titres_lignes, grandEcran ? styles_header.titres_lignes : styles_header.titres_colonnes]}>
                        <View style={styles_header.titre}>
                            <TextInput style={styles_contenu.champ} value={nom} onChangeText={setNom} placeholder="Titre de la fiche" placeholderTextColor='#9a8aa5' />
                        </View>
                        <View style={styles_header.titre}>
                            <TextInput style={styles_contenu.champ} value={dossier} onChangeText={setDossier} placeholder="Dossier (ex : Desserts)" placeholderTextColor='#9a8aa5'/>
                        </View>
                    </View>
                    <View style={[styles_header.icones_lignes, grandEcran ? styles_header.icones_lignes : styles_header.icones_colonnes]}>
                        <View style={styles_header.icone}>
                            {imageIcone(choix) ? (
                                <Image source={imageIcone(choix)} style={styles_header.cube_image} resizeMode="contain" />
                            ) : (
                                <Text>{choix}</Text>
                            )}
                            <View style={styles_header.favori}>
                                <Text style={{ opacity: 0 }}>favori</Text>
                            </View>
                        </View>
                    </View>
                    <View style= {[styles_header.listes_lignes, grandEcran ? styles_header.listes_lignes : styles_header.listes_colonnes]}>
                        <View style= {styles_header.liste}>
                            <View style= {styles_header.cubes}>
                                {ICONES.map((ic) => (
                                    <Pressable
                                        key={ic.id}
                                        style={[styles_header.cube, choix === ic.id && styles_header.actif]}
                                        onPress={() => setChoix(ic.id)}
                                    >
                                        <Image source={ic.image} style={styles_header.cube_image} resizeMode="contain" />
                                    </Pressable>
                                ))}
                            </View>
                        </View>
                    </View>
                </View>

                <View style={styles_contenu.contenus}>
                <View style={[styles_contenu.contenu_lignes, grandEcran ? styles_contenu.contenu_lignes : styles_contenu.contenu_colonnes]}>
                        <View style={styles_contenu.ligne_continue}>
                            <Text>ingrédients</Text>
                            <View style={styles_contenu.trait} />
                        </View>
                        <View style= {styles_contenu.pages}>
                            {ingredient.map((item, index) => (
                                <View style={[styles_contenu.page, styles_contenu.ligne_saisie]} key={index}>
                                    <Text>. </Text>
                                    <TextInput
                                        style={styles_contenu.champ_ligne}
                                        value={item}
                                        onChangeText={(t) => modifier(ingredient, setingredient, index, t)}
                                        placeholder={`Ingrédient ${index + 1}`}
                                        placeholderTextColor='#9a8aa5'
                                    />
                                </View>
                            ))}
                            <View style= {[styles_contenu.boutons_lignes, grandEcran ? styles_contenu.boutons_lignes : styles_contenu.boutons_colonnes]}>
                            
                                <Pressable 
                                    style={({ pressed }) => [styles_contenu.bouton, pressed && styles_contenu.bouton_enfonce]} 
                                    onPress={() => setingredient([...ingredient, ''])}
                                >
                                    
                                    <Text>+</Text>
                                </Pressable>
                                <Pressable 
                                    style={({ pressed }) => [styles_contenu.bouton, pressed && styles_contenu.bouton_enfonce]} 
                                    onPress={() => setingredient(ingredient.slice(0, -1))}
                                >
                                    <Text>-</Text>
                                </Pressable>
                            </View>
                        </View>
                </View>
                
                </View>

                <View style={styles_contenu.contenus}>
                <View style={[styles_contenu.contenu_lignes, grandEcran ? styles_contenu.contenu_lignes : styles_contenu.contenu_colonnes]}>
                        <View style={styles_contenu.ligne_continue}>
                            <Text>étapes </Text>
                            <View style={styles_contenu.trait} />
                        </View>
                        <View style= {styles_contenu.pages}>
                            {etapes.map((item, index) => (
                                <View style={[styles_contenu.page]} key={index}>
                                    <Text>{index + 1}.</Text>
                                    <TextInput
                                        multiline={true}
                                        style={styles_contenu.champ_ligne}
                                        value={item}
                                        onChangeText={(t) => modifier(etapes, setetapes, index, t)}
                                        placeholder={`Etapes ${index + 1}`}
                                        placeholderTextColor='#9a8aa5'
                                    />
                                </View>
                            ))}
                            <View style= {styles_contenu.boutons_lignes}>
                                <Pressable 
                                    style={({ pressed }) => [styles_contenu.bouton, pressed && styles_contenu.bouton_enfonce]} 
                                    onPress={() => setetapes([...etapes, ''])}
                                >
                                    <Text>+</Text>
                                </Pressable>
                                <Pressable 
                                    style={({ pressed }) => [styles_contenu.bouton, pressed && styles_contenu.bouton_enfonce]} 
                                    onPress={() => setetapes(etapes.slice(0, -1))}
                                >
                                    <Text>-</Text>
                                </Pressable>
                            </View>
                        </View>
                </View>
                
                </View>

                <View style={styles_contenu.contenus}>
                <View style={[styles_contenu.contenu_lignes, grandEcran ? styles_contenu.contenu_lignes : styles_contenu.contenu_colonnes]}>
                        <View style={styles_contenu.ligne_continue}>
                            <Text>astuces</Text>
                            <View style={styles_contenu.trait} />
                        </View>
                        <View style= {styles_contenu.pages}>
                            {astuces.map((item, index) => (
                                <View style={[styles_contenu.page]} key={index}>
                                    <Text>. </Text>
                                    <TextInput
                                        multiline={true}
                                        style={styles_contenu.champ_ligne}
                                        value={item}
                                        onChangeText={(t) => modifier(astuces, setastuces, index, t)}
                                        placeholder={`Astuces ${index + 1}`}
                                        placeholderTextColor='#9a8aa5'
                                    />
                                </View>
                            ))}
                            <View style= {styles_contenu.boutons_lignes}>
                                <Pressable 
                                    style={({ pressed }) => [styles_contenu.bouton, pressed && styles_contenu.bouton_enfonce]} 
                                    onPress={() => setastuces([...astuces, ''])}
                                >
                                    <Text>+</Text>
                                </Pressable>
                                <Pressable 
                                    style={({ pressed }) => [styles_contenu.bouton, pressed && styles_contenu.bouton_enfonce]} 
                                    onPress={() => setastuces(astuces.slice(0, -1))}
                                >
                                    <Text>-</Text>
                                </Pressable>
                            </View>
                        </View>
                </View>
                
                </View>

                {erreur !== '' && <Text style={{ color: 'red', textAlign: 'center' }}>{erreur}</Text>}
                <View style={styles_contenu.boutons_lignes}>
                    <Pressable style={({ pressed }) => [styles_contenu.bouton, pressed && styles_contenu.bouton_enfonce]} onPress={() => router.push('/')}>
                        <Text>X</Text>
                    </Pressable>
                    <Pressable style={({ pressed }) => [styles_contenu.bouton, pressed && styles_contenu.bouton_enfonce]} onPress={valider}>
                        <Text>O</Text>
                    </Pressable>
                </View>
                
            </View>
            </ScrollView>
        </KeyboardAvoidingView>

    );
}

export default New

const styles_header = StyleSheet.create({
    generals: {
        backgroundColor: '#f3e5f8',
    },
    general: {
        backgroundColor: '#F0E9F8',
        borderRadius: 15,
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
        backgroundColor: '#f3e5f8',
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
    cube_image: {
        width: '70%',
        height: '70%',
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
        width: '100%'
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
        borderRadius: 15,
        backgroundColor: '#f3e5f8',
        boxShadow: '6px 6px 12px #cfc2dc, -6px -6px 12px #ffffff',
    },
    bouton_enfonce: {
        boxShadow: 'inset 4px 4px 8px #cfc2dc, inset -4px -4px 8px #ffffff',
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