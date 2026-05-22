import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Image, TouchableOpacity, Alert } from 'react-native';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { initializeDatabase } from '../database/initialize';
import { useUserRepository } from '../database/repositories/userRepository';

function FormularioCadastro({ onNavigate }: any) {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');

    const db = useSQLiteContext();

    async function handleCadastro() {
        if (!nome || !email || !senha || !confirmarSenha) {
            Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
            return;
        }

        if (senha !== confirmarSenha) {
            Alert.alert('Erro', 'As senhas não coincidem.');
            return;
        }

        try {
            const { cadastrarUsuario } = useUserRepository(db);
            await cadastrarUsuario(nome, email, senha);
            
            Alert.alert('Sucesso!', 'Cadastro realizado com sucesso!', [
                { text: 'OK', onPress: onNavigate }
            ]);
        } catch (error) {
            console.error('Erro ao cadastrar:', error);
            Alert.alert('Erro', 'Ocorreu um erro ao salvar no banco.');
        }
    }

    return (
        <View style={styles.container}>
            <Image source={require('../assets/Logo.png')} style={{ width: 200, height: 200 }} />
            <Text style={styles.title}>Orçamentos profissionais na hora.</Text>
            
            <View style={styles.gaveta}>
                <TextInput style={styles.input} placeholder='Nome Completo' value={nome} onChangeText={setNome} />
                <TextInput style={styles.input} placeholder='Email' keyboardType='email-address' autoCapitalize='none' value={email} onChangeText={setEmail} />
                <TextInput style={styles.input} placeholder='Senha' secureTextEntry value={senha} onChangeText={setSenha} />
                <TextInput style={styles.input} placeholder='Confirmar Senha' secureTextEntry value={confirmarSenha} onChangeText={setConfirmarSenha} />
                
                <TouchableOpacity style={styles.button} onPress={handleCadastro}>
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 20 }}>Cadastrar</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={onNavigate} style={{ marginTop: 20, padding: 10 }}>
                    <Text style={{ color: '#333' }}>
                        Já tem uma conta? <Text style={{ color: '#007bff', fontWeight: 'bold' }}>Faça login</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default function Cadastro({ onNavigate }: any) {
    return (
        <SQLiteProvider databaseName="orcapro.db" onInit={initializeDatabase}>
            <FormularioCadastro onNavigate={onNavigate} />
        </SQLiteProvider>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', backgroundColor: '#c8e5ff' },
    title: { fontSize: 18, marginBottom: 30, textAlign: 'center' },
    gaveta: { backgroundColor: '#fff', padding: 20, borderTopLeftRadius: 30, borderTopRightRadius: 30, alignItems: 'center', width: '100%', height: '60%' },
    input: { width: '90%', height: 50, borderColor: '#ccc', borderWidth: 1, borderRadius: 5, marginBottom: 15, paddingHorizontal: 10 },
    button: { width: '90%', height: 50, backgroundColor: '#007bff', justifyContent: 'center', alignItems: 'center', borderRadius: 5, marginTop: 10 }
});