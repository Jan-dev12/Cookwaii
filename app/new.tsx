import { useWindowDimensions, StyleSheet, Text, View, Pressable } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { ScrollView } from 'react-native';

function New()
{
    const [ingredient, setingredient] = useState<string[]>([]);
    const [etapes, setetapes] = useState<string[]>([]);
    const [astuces, setastuces] = useState<string[]>([]);

    const [choix, setChoix] = useState<string>('vide');
    const cubes = ['1', '2', '3', '4', '5'];

    const { width } = useWindowDimensions();
    const grandEcran = width >= 768;

    return(
        <ScrollView style= {styles_header.generals} contentContainerStyle={{ padding: 16 }}>
        <View style= {styles_header.general}>
            <View style={[styles_header.header_lignes, grandEcran ? styles_header.header_lignes : styles_header.header_colonnes]}>
                <View style={[styles_header.titres_lignes, grandEcran ? styles_header.titres_lignes : styles_header.titres_colonnes]}>
                    <View style={styles_header.titre}>
                        <Text>titre</Text>
                    </View>
                </View>
                <View style={[styles_header.icones_lignes, grandEcran ? styles_header.icones_lignes : styles_header.icones_colonnes]}>
                    <View style={styles_header.icone}>
                        <Text>{choix}</Text>
                        <View style={styles_header.favori}>
                            <Text>favori</Text>
                        </View>
                    </View>
                </View>
                <View style= {[styles_header.listes_lignes, grandEcran ? styles_header.listes_lignes : styles_header.listes_colonnes]}>
                    <View style= {styles_header.liste}>
                        <View style= {styles_header.cubes}>
                            {cubes.map((c) => (
                                <Pressable
                                    key={c}
                                    style={[styles_header.cube, choix === c && styles_header.actif]}
                                    onPress={() => setChoix(c)}
                                >
                                    <Text>{c}</Text>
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
                            <View style= {styles_contenu.page} key={index}>
                                <Text>. {item}</Text>
                            </View>
                        ))}
                        <View style= {[styles_contenu.boutons_lignes, grandEcran ? styles_contenu.boutons_lignes : styles_contenu.boutons_colonnes]}>
                            <Pressable 
                                style= {styles_contenu.bouton} 
                                onPress={() => setingredient([...ingredient, 'nouvelle ingredient'])}
                            >
                                <Text>+</Text>
                            </Pressable>
                            <Pressable 
                                style= {styles_contenu.bouton} 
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
                            <View style= {styles_contenu.page} key={index}>
                                <Text>{index + 1}. {item}</Text>
                            </View>
                        ))}
                        <View style= {styles_contenu.boutons_lignes}>
                            <Pressable 
                                style= {styles_contenu.bouton} 
                                onPress={() => setetapes([...etapes, 'nouvelle étapes'])}
                            >
                                <Text>+</Text>
                            </Pressable>
                            <Pressable 
                                style= {styles_contenu.bouton} 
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
                            <View style= {styles_contenu.page} key={index}>
                                <Text>. {item}</Text>
                            </View>
                        ))}
                        <View style= {styles_contenu.boutons_lignes}>
                            <Pressable 
                                style= {styles_contenu.bouton} 
                                onPress={() => setastuces([...astuces, 'nouvelle astuces'])}
                            >
                                <Text>+</Text>
                            </Pressable>
                            <Pressable 
                                style= {styles_contenu.bouton} 
                                onPress={() => setastuces(astuces.slice(0, -1))}
                            >
                                <Text>-</Text>
                            </Pressable>
                        </View>
                    </View>
               </View>
               
            </View>

            <View style={styles_contenu.boutons_lignes}>
                <Pressable style= {styles_contenu.bouton} onPress={() => router.push('/')}>
                    <Text>X</Text>
                </Pressable>
                <Pressable style= {styles_contenu.bouton}>
                    <Text>O</Text>
                </Pressable>
            </View>
            
        </View>
        </ScrollView>
    );
}

export default New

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
        borderWidth: 1,
        width: 200,
        height: 200,
        justifyContent: 'center',
        alignItems: 'center'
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
        borderColor: 'yellow',
        borderWidth: 1,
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
        padding: 10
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