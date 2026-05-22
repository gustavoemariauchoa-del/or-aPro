import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, FlatList, ScrollView } from 'react-native';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { Ionicons } from '@expo/vector-icons';
import { initializeDatabase } from '../database/initialize';
import { useClientRepository } from '../database/repositories/clientRepository';
import { useProductRepository } from '../database/repositories/productRepository';
import { useQuoteRepository } from '../database/repositories/quoteRepository';

function FormularioOrcamentos({ userId }: { userId: number }) {
    const db = useSQLiteContext();
    const { listarClientesPorUsuario } = useClientRepository(db);
    const { listarProdutosPorUsuario } = useProductRepository(db);
    const { salvarOrcamento, listarOrcamentos } = useQuoteRepository(db);

    const [clientes, setClientes] = useState<any[]>([]);
    const [produtos, setProdutos] = useState<any[]>([]);
    const [orcamentosSalvos, setOrcamentosSalvos] = useState<any[]>([]);

    const [clienteSelecionado, setClienteSelecionado] = useState<any>(null);
    const [itensNoOrcamento, setItensNoOrcamento] = useState<any[]>([]);
    const [total, setTotal] = useState(0);

    async function carregarDados() {
        const c = await listarClientesPorUsuario(userId);
        const p = await listarProdutosPorUsuario(userId);
        const o = await listarOrcamentos(userId);
        setClientes(c);
        setProdutos(p);
        setOrcamentosSalvos(o);
    }

    useEffect(() => { carregarDados(); }, []);

    function adicionarProduto(prod: any) {
        const novaLista = [...itensNoOrcamento, prod];
        setItensNoOrcamento(novaLista);
        setTotal(total + prod.price);
    }

    async function handleFinalizar() {
        if (!clienteSelecionado || itensNoOrcamento.length === 0) {
            Alert.alert("Erro", "Selecione um cliente e ao menos um produto.");
            return;
        }
        await salvarOrcamento(userId, clienteSelecionado.id, clienteSelecionado.name, itensNoOrcamento, total);
        Alert.alert("Sucesso", "Orçamento salvo!");
        setClienteSelecionado(null);
        setItensNoOrcamento([]);
        setTotal(0);
        carregarDados();
    }

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.titulo}>Novo Orçamento</Text>

            <Text style={styles.label}>1. Selecione o Cliente:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
                {clientes.map(c => (
                    <TouchableOpacity key={c.id} style={[styles.chip, clienteSelecionado?.id === c.id && styles.chipAtivo]} onPress={() => setClienteSelecionado(c)}>
                        <Text style={clienteSelecionado?.id === c.id ? {color: '#fff'} : {}}>{c.name}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <Text style={styles.label}>2. Adicione Produtos do Catálogo:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
                {produtos.map(p => (
                    <TouchableOpacity key={p.id} style={styles.chipProd} onPress={() => adicionarProduto(p)}>
                        <Text>{p.name} (+R${p.price})</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <View style={styles.resumo}>
                <Text style={styles.totalText}>Total: R$ {total.toFixed(2)}</Text>
                {itensNoOrcamento.map((item, index) => (
                    <Text key={index} style={styles.itemLista}>• {item.name} - R$ {item.price.toFixed(2)}</Text>
                ))}
                <TouchableOpacity style={styles.btnFinalizar} onPress={handleFinalizar}>
                    <Text style={styles.btnText}>Salvar Orçamento</Text>
                </TouchableOpacity>
            </View>

            <Text style={[styles.titulo, {marginTop: 30}]}>Histórico</Text>
            {orcamentosSalvos.map(o => (
                <View key={o.id} style={styles.cardOrcamento}>
                    <Text style={{fontWeight: 'bold'}}>{o.client_name}</Text>
                    <Text>Valor: R$ {o.total.toFixed(2)}</Text>
                    <Text style={{fontSize: 10, color: '#666'}}>{o.created_at}</Text>
                </View>
            ))}
        </ScrollView>
    );
}

export default function Orcamentos({ userId }: { userId: number }) {
    return (
        <SQLiteProvider databaseName="orcapro.db" onInit={initializeDatabase}>
            <FormularioOrcamentos userId={userId} />
        </SQLiteProvider>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#c8e5ff', width: '100%' },
    titulo: { fontSize: 22, fontWeight: 'bold', color: '#0c0646', marginBottom: 10 },
    label: { fontSize: 14, fontWeight: 'bold', marginTop: 15, marginBottom: 5 },
    row: { flexDirection: 'row', marginBottom: 10, height: 60, paddingVertical: 10 },
    chip: { padding: 10, backgroundColor: '#fff', borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#ccc' },
    chipAtivo: { backgroundColor: '#2b1ea5', borderColor: '#2b1ea5' },
    chipProd: { padding: 10, backgroundColor: '#b3ffb3', borderRadius: 8, marginRight: 10 },
    resumo: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginTop: 20 },
    totalText: { fontSize: 20, fontWeight: 'bold', color: '#043515', marginBottom: 10 },
    itemLista: { fontSize: 14, color: '#444' },
    btnFinalizar: { backgroundColor: '#2b1ea5', padding: 15, borderRadius: 8, marginTop: 15, alignItems: 'center' },
    btnText: { color: '#fff', fontWeight: 'bold' },
    cardOrcamento: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 10 }
});