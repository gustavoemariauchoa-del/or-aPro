import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Orcamentos from './Orcamentos';
import Clientes from './Clientes';
import Catalogo from './Catalogo';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ userId }: { userId: number | null }) {
    const [abaAtiva, setAbaAtiva] = useState<'home' | 'orçamentos' | 'clientes' | 'catálogo'>('home');

    function renderConteudo() {
    switch (abaAtiva) {
      case 'home':
    return (
        <View style={{ flex: 1, width: '100%' }}>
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
      case 'orçamentos':
        return <Orcamentos userId={userId!}/>;
      case 'clientes':
        return <Clientes userId={userId!} />;
      case 'catálogo':
        return <Catalogo userId={userId!} />;
    }
  }

    return (
        <View style={styles.container}>
            {renderConteudo()}
        <View style={styles.navBar}>
            <TouchableOpacity style={styles.botaoNav} onPress={() => setAbaAtiva('home')}>
            <Ionicons 
                name={abaAtiva === 'home' ? 'home' : 'home-outline'} 
                size={24} 
                color={abaAtiva === 'home' ? '#007bff' : '#666'} 
            />
            <Text style={{ color: abaAtiva === 'home' ? '#007bff' : '#666', fontSize: 12 }}>Home</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.botaoNav} onPress={() => setAbaAtiva('orçamentos')}>
            <Ionicons 
                name={abaAtiva === 'orçamentos' ? 'briefcase' : 'briefcase-outline'} 
                size={24} 
                color={abaAtiva === 'orçamentos' ? '#007bff' : '#666'} 
            />
            <Text style={{ color: abaAtiva === 'orçamentos' ? '#007bff' : '#666', fontSize: 12 }}>Orçamentos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.botaoNav} onPress={() => setAbaAtiva('clientes')}>
            <Ionicons 
                name={abaAtiva === 'clientes' ? 'people' : 'people-outline'} 
                size={24} 
                color={abaAtiva === 'clientes' ? '#007bff' : '#666'} 
            />
            <Text style={{ color: abaAtiva === 'clientes' ? '#007bff' : '#666', fontSize: 12 }}>Clientes</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.botaoNav} onPress={() => setAbaAtiva('catálogo')}>
            <Ionicons 
                name={abaAtiva === 'catálogo' ? 'grid' : 'grid-outline'} 
                size={24} 
                color={abaAtiva === 'catálogo' ? '#007bff' : '#666'} 
            />
            <Text style={{ color: abaAtiva === 'catálogo' ? '#007bff' : '#666', fontSize: 12 }}>Catálogo</Text>
            </TouchableOpacity>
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
    navBar: {   
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        width: '100%',
        height: 90,
        backgroundColor: '#fff',
    },  
    botaoNav: {
        padding: 10,
        flexDirection: 'column',
        alignItems: 'center',
    },
    textoBotao: {
        fontSize: 16,
        color: '#333',
    },
    botaoAtivo: {
        color: '#007bff',
        fontWeight: 'bold',
    },
    conteudoCentral: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    texto: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },

});
