import { View, Text, StyleSheet, TextInput } from 'react-native';

export default function Orcamentos() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>  
                <Text style={styles.title}>Meus Orçamentos</Text>  
            </View>
            <View style={styles.searchContainer}>
                <TextInput placeholder="🔍 Buscar orçamentos..." />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        justifyContent: 'flex-start', 
        alignItems: 'center', 
        backgroundColor: '#c8e5ff' 
    },
    title: {
        fontSize: 35,
        fontWeight: 'bold',
        color: '#333'
    },
    header: {
        marginTop: 50,
        paddingHorizontal: 20,
        paddingVertical: 20,        
        width: '100%',
        
    },
    searchContainer: {
        width: '90%',
        paddingVertical: 3,
        borderColor: '#5e5e5e40',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 15,
        backgroundColor: '#dbeeff',
    }
});
