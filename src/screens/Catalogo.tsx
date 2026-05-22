import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, FlatList } from 'react-native';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { initializeDatabase } from '../database/initialize';
import { useProductRepository } from '../database/repositories/productRepository';
import { Ionicons } from '@expo/vector-icons';

function FormularioCatalogo({ userId }: { userId: number }) {
    const [nomeProduto, setNomeProduto] = useState('');
    const [precoProduto, setPrecoProduto] = useState('');
    const [produtos, setProdutos] = useState<any[]>([]);

    const db = useSQLiteContext();

    const { cadastrarProduto, listarProdutosPorUsuario, deletarProduto } = useProductRepository(db);

    async function carregarProdutos() {
        try {
            const lista = await listarProdutosPorUsuario(userId);
            setProdutos(lista);
        } catch (error) {
            console.error("Erro ao listar produtos:", error);
        }
    }

    useEffect(() => {
        carregarProdutos();
    }, []);

    async function handleSalvarProduto() {
        if (!nomeProduto || !precoProduto) {
            Alert.alert('Atenção', 'Preencha o nome e o preço do produto.');
            return;
        }
        try {
            const precoNumero = parseFloat(precoProduto.replace(',', '.'));
            await cadastrarProduto(nomeProduto, precoNumero, userId);
            Alert.alert('Sucesso!', 'Produto adicionado ao catálogo.');
            setNomeProduto('');
            setPrecoProduto('');
            carregarProdutos();
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível salvar o produto.');
        }
    }

    function handleConfirmarDeletar(id: number, nome: string) {
        Alert.alert(
            'Apagar Produto',
            `Tem certeza de que deseja remover "${nome}" do catálogo?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                { 
                    text: 'Apagar', 
                    style: 'destructive', 
                    onPress: async () => {
                        try {
                            await deletarProduto(id);
                            carregarProdutos(); 
                        } catch (error) {
                            Alert.alert('Erro', 'Não foi possível apagar o produto.');
                        }
                    } 
                }
            ]
        );
    }

    return (
        <View style={styles.containerInterno}>
            <Text style={styles.tituloTela}>Novo Produto</Text>
            
            <TextInput style={styles.input} placeholder="Nome do Produto/Serviço" value={nomeProduto} onChangeText={setNomeProduto} />
            <TextInput style={styles.input} placeholder="Preço (Ex: 150.00)" keyboardType="numeric" value={precoProduto} onChangeText={setPrecoProduto} />

            <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvarProduto}>
                <Text style={styles.textoBotao}>Adicionar ao Catálogo</Text>
            </TouchableOpacity>

            <Text style={[styles.tituloTela, { marginTop: 30 }]}>Seus Produtos</Text>

            <FlatList 
                data={produtos}
                keyExtractor={(item) => item.id.toString()}
                style={{ width: '100%' }}
                renderItem={({ item }) => (
                    <View style={styles.cardProduto}>
                        <View>
                            <Text style={styles.nomeProd}>{item.name}</Text>
                            <Text style={styles.precoProd}>R$ {item.price.toFixed(2)}</Text>
                        </View>
                        
                        <TouchableOpacity 
                            onPress={() => handleConfirmarDeletar(item.id, item.name)}
                            style={{ justifyContent: 'center', paddingLeft: 15 }}
                        >
                            <Ionicons name="trash-outline" size={22} color="#f34545" />
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    );
}

export default function Catalogo({ userId }: { userId: number }) {
    return (
        <SQLiteProvider databaseName="orcapro.db" onInit={initializeDatabase}>
            <FormularioCatalogo userId={userId} />
        </SQLiteProvider>
    );
}

const styles = StyleSheet.create({
    containerInterno: { flex: 1, width: '100%', padding: 20, paddingTop: 60, backgroundColor: '#c8e5ff' },
    tituloTela: { fontSize: 22, fontWeight: 'bold', color: '#0c0646', marginBottom: 15 },
    input: { width: '100%', height: 50, backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 15, marginBottom: 12, borderWidth: 1, borderColor: '#ccc' },
    botaoSalvar: { width: '100%', height: 50, backgroundColor: '#2b1ea5', justifyContent: 'center', alignItems: 'center', borderRadius: 8 },
    textoBotao: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    cardProduto: { width: '100%', backgroundColor: '#fff', padding: 15, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    nomeProd: { fontSize: 16, fontWeight: 'bold', color: '#333' },
    precoProd: { fontSize: 16, color: '#4caf50', fontWeight: 'bold' }
});