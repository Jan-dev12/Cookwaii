import { StyleSheet, Text, View } from 'react-native';

function footer()
{
    return(
        <View style={styles.footer}>
            <Text>Version 1.0</Text>
            <Text>Aide</Text>
        </View>
    );
}

export default footer

const styles = StyleSheet.create({
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        height: 80,
        alignItems: 'center',
        borderTopWidth: 3,
        borderTopColor: '#dda4d3',
    }
});