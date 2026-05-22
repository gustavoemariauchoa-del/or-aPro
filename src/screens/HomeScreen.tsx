import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{color: '#0c0646', fontWeight: 'bold', fontSize: 40}}>Orça</Text>
                    <Text style={{color: '#2b1ea5', fontWeight: 'bold', fontSize: 40}}>Pro</Text>
                </View>
                <Text style={styles.subtitle}>Orçamentos profissionais na hora.</Text>
            </View>
            <View style={styles.dashboardContainer}>
                <View style={styles.rendaContainer}>
                    <Text style={styles.rendaText}>Renda Mensal:</Text>
                    <Text style={[styles.rendaText, { fontSize: 40, color: '#043515' }]}>R$ 5.000,00</Text>
                </View>
                <View style={styles.cardsContainer}>
                    <View style={[styles.card, { backgroundColor: '#ffaeae', borderColor: '#f34545', borderWidth: 1  }]}>
                        <Text style={[styles.cardTitle, { color: '#f34545' }]}>Orçamentos Pendentes</Text>
                        <Text style={styles.cardCount}>5</Text>
                    </View>
                    <View style={[styles.card, { backgroundColor: '#b3ffb3', borderColor: '#4caf50', borderWidth: 1 }]}>
                        <Text style={[styles.cardTitle, { color: '#4caf50' }]}>Clientes Ativos</Text>
                        <Text style={styles.cardCount}>20</Text>
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        backgroundColor: '#c8e5ff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#333',
    },
    header: {
        marginTop: 50,
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingVertical: 20,
    },
    dashboardContainer: {
        flex: 1,
        width: '100%',
        padding: 20,
        backgroundColor: '#a5d5ff',
        borderRadius: 30,
    },
    rendaContainer: {
        marginTop: 20,
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    rendaText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    cardsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 35,    
    },
    card: {
        flex: 1,
        marginHorizontal: 10,
        padding: 20,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    cardCount: {
        fontSize: 35,
        fontWeight: 'bold',
        color: '#043515',
    },
});
