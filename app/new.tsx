import { StyleSheet, Text, View, Pressable } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { ScrollView } from 'react-native';

function New()
{
    const [ingredient, setingredient] = useState<string[]>([]);
    const [etapes, setetapes] = useState<string[]>([]);
    const [astuces, setastuces] = useState<string[]>([]);

    return(
        <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View>
            <View style={styles_header.header}>
                <View style={styles_header.titres}>
                    <View style={styles_header.titre}>
                        <Text>titre</Text>
                    </View>
                </View>
                <View style={styles_header.icones}>
                    <Text style={styles_header.icone}>icone</Text>
                    <Text style={styles_header.favori}>favori</Text>
                </View>
                <View style= {styles_header.listes}>
                    <View style= {styles_header.liste}>
                        <View style= {styles_header.cubes}>
                            <View style={styles_header.cube}><Text>1</Text></View>
                            <View style={styles_header.cube}><Text>2</Text></View>
                            <View style={styles_header.cube}><Text>3</Text></View>
                            <View style={styles_header.cube}><Text>4</Text></View>
                            <View style={styles_header.cube}><Text>5</Text></View>
                        </View>
                    </View>
                </View>
            </View>

            <View style={styles_contenu.contenus}>
               <View style={styles_contenu.contenu}>
                    <Text>ingrédients ------------------------------------------------------------------</Text>
                    <View style= {styles_contenu.page}>
                        {ingredient.map((item, index) => (
                            <View key={index}>
                                <Text>. {item}</Text>
                            </View>
                        ))}
                        <View style= {styles_contenu.boutons}>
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
               <View style={styles_contenu.contenu}>
                    <Text>étapes ------------------------------------------------------------------</Text>
                    <View style= {styles_contenu.page}>
                        {etapes.map((item, index) => (
                            <View key={index}>
                                <Text>{index + 1}. {item}</Text>
                            </View>
                        ))}
                        <View style= {styles_contenu.boutons}>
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
               <View style={styles_contenu.contenu}>
                    <Text>astuces ------------------------------------------------------------------</Text>
                    <View style= {styles_contenu.page}>
                        {astuces.map((item, index) => (
                            <View key={index}>
                                <Text>. {item}</Text>
                            </View>
                        ))}
                        <View style= {styles_contenu.boutons}>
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

            <View style={styles_contenu.boutons}>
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
    header: {
        borderWidth: 1,
        flexDirection: 'row',
    },
    titres: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    titre: {
        justifyContent: 'center',
        alignItems: 'flex-start',
        height: 50,
        width: '90%',
        borderWidth: 1,
    },
    icone: {
        borderWidth: 1,
        width: 200,
        height: 200,
    },
    icones: {
        flexDirection: 'row-reverse',
        justifyContent: 'center',
        alignItems: 'flex-end',
        flex: 1,

    },
    favori: {
        borderColor: 'yellow',
        borderWidth: 1,
        height: 50,
        width: 50,
        marginHorizontal: 20,
    },
    listes: {
        flex: 1,
        justifyContent: 'center',
    },
    liste: {
        borderWidth: 1,
        height: 80,
        width: '80%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cubes: {
        borderWidth: 1,
        flexDirection: 'row',
        width: '100%'
    },
    cube: {
        flex: 1,              
        aspectRatio: 1,       
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    slogan: {

    }
})

const styles_contenu = StyleSheet.create({
    contenus: {
        borderWidth: 1,
        alignItems: 'center',
    },
    contenu: {
        alignItems: 'center',
        width: '70%',
        borderWidth: 1,
        borderColor: 'green'
    },
    bouton: {
        borderWidth: 1,
        alignItems: 'center',
        width: 100,
        height: 30,
        justifyContent: 'center'
    },
    boutons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    page: {
        width: '60%'
    }
})