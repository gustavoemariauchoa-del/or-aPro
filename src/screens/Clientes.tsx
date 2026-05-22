import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, FlatList } from 'react-native';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { Ionicons } from '@expo/vector-icons';
import { initializeDatabase } from '../database/initialize';
import { useClientRepository } from '../database/repositories/clientRepository';

function FormularioClientes({ userId }: { userId: number }) {
    const [nome, setNome] = useState('');
    const [telefone, setTelefone] = useState('');
    const [email, setEmail] = useState('');
    const [clientes, setClientes] = useState<any[]>([]);

    const db = useSQLiteContext();
    const { cadastrarCliente, listarClientesPorUsuario, deletarCliente } = useClientRepository(db);

    async function carregarClientes() {
        try {
            const lista = await listarClientesPorUsuario(userId);
            setClientes(lista);
        } catch (error) {
            console.error("Erro ao listar clientes:", error);
        }
    }

    useEffect(() => {
        carregarClientes();
    }, []);

    async function handleSalvarCliente() {
        if (!nome) {
            Alert.alert('Atenção', 'O nome do cliente é obrigatório.');
            return;
        }

        try {
            await cadastrarCliente(nome, telefone, email, userId);
            Alert.alert('Sucesso!', 'Cliente cadastrado com sucesso.');
            setNome('');
            setTelefone('');
            setEmail('');
            carregarClientes(); // Atualiza a lista
        } catch (error) {
            console.error("Erro ao salvar cliente:", error);
            Alert.alert('Erro', 'Não foi possível salvar o cliente.');
        }
    }

    function handleConfirmarDeletar(id: number, nomeCliente: string) {
        Alert.alert(
            'Remover Cliente',
            `Deseja realmente remover o cliente "${nomeCliente}"?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                { 
                    text: 'Remover', 
                    style: 'destructive', 
                    onPress: async () => {
                        try {
                            await deletarCliente(id);
                            carregarClientes();
                        } catch (error) {
                            Alert.alert('Erro', 'Não foi possível remover o cliente.');
                        }
                    } 
                }
            ]
        );
    }

    return (
        <View style={styles.containerInterno}>
            <Text style={styles.tituloTela}>Novo Cliente</Text>
            
            <TextInput style={styles.input} placeholder="Nome do Cliente" value={nome} onChangeText={setNome} />
            <TextInput style={styles.input} placeholder="Telefone" keyboardType="phone-pad" value={telefone} onChangeText={setTelefone} />
            <TextInput style={styles.input} placeholder="E-mail" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />

            <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvarCliente}>
                <Text style={styles.textoBotao}>Cadastrar Cliente</Text>
            </TouchableOpacity>

            <Text style={[styles.tituloTela, { marginTop: 30 }]}>Seus Clientes</Text>

            <FlatList 
                data={clientes}
                keyExtractor={(item) => item.id.toString()}
                style={{ width: '100%' }}
                renderItem={({ item }) => (
                    <View style={styles.cardCliente}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.nomeCli}>{item.name}</Text>
                            {item.phone ? <Text style={styles.infoCli}>📞 {item.phone}</Text> : null}
                            {item.email ? <Text style={styles.infoCli}>✉️ {item.email}</Text> : null}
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

export default function Clientes({ userId }: { userId?: number | null }) {
    return (
        <SQLiteProvider databaseName="orcapro.db" onInit={initializeDatabase}>
            {/* Usamos o operador "!" ou um fallback (0) para garantir o tipo numérico interno */}
            <FormularioClientes userId={userId || 0} />
        </SQLiteProvider>
    );
}

const styles = StyleSheet.create({
    containerInterno: { flex: 1, width: '100%', padding: 20, paddingTop: 60, backgroundColor: '#c8e5ff' },
    tituloTela: { fontSize: 22, fontWeight: 'bold', color: '#0c0646', marginBottom: 15 },
    input: { width: '100%', height: 50, backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 15, marginBottom: 12, borderWidth: 1, borderColor: '#ccc' },
    botaoSalvar: { width: '100%', height: 50, backgroundColor: '#2b1ea5', justifyContent: 'center', alignItems: 'center', borderRadius: 8 },
    textoBotao: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    cardCliente: { width: '100%', backgroundColor: '#fff', padding: 15, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, borderWidth: 1, borderColor: '#e0e0e0' },
    nomeCli: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 4 },
    infoCli: { fontSize: 14, color: '#666', marginTop: 2 }
});