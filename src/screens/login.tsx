import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Image, TouchableOpacity, Alert } from 'react-native';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { initializeDatabase } from '../database/initialize';
import { useUserRepository } from '../database/repositories/userRepository';

function FormularioLogin({ onNavigate }: any) {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    const db = useSQLiteContext();

    async function handleLogin() {
        if (!email || !senha) {
            Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
            return;
        }

        try {
            const { validarLogin } = useUserRepository(db);
            const usuarioLogado = await validarLogin(email, senha);

            if (usuarioLogado) {
                console.log("LOGIN COM SUCESSO! Dados do usuário no banco:", usuarioLogado);

                Alert.alert('Bem-vindo!', `Olá, ${usuarioLogado.name}!`, [
                    { 
                        text: 'Entrar', 
                        onPress: () => onNavigate('HomeScreen', usuarioLogado) 
                    }
                ]);
            } else {
                Alert.alert('Erro de Autenticação', 'E-mail ou senha incorretos.');
            }
        } catch (error) {
            console.error('Erro ao fazer login:', error);
            Alert.alert('Erro', 'Ocorreu um erro ao tentar fazer login.');
        }
    }

    return (
        <View style={styles.container}>
            <Image source={require('../assets/Logo.png')} style={{ width: 200, height: 200 }} />
            <Text style={styles.title}>Orçamentos profissionais na hora.</Text>
            
            <View style={styles.gaveta}>
                <TextInput 
                    style={styles.input} 
                    placeholder='Email' 
                    keyboardType='email-address' 
                    autoCapitalize='none' 
                    value={email} 
                    onChangeText={setEmail} 
                />
                <TextInput 
                    style={styles.input} 
                    placeholder='Senha' 
                    secureTextEntry 
                    value={senha} 
                    onChangeText={setSenha} 
                />
                
                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 20 }}>Entrar</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => onNavigate('cadastro')} style={{ marginTop: 20, padding: 15 }}>
                    <Text style={{ color: '#333' }}>
                        Não tem uma conta? <Text style={{ color: '#007bff', fontWeight: 'bold' }}>Cadastre-se</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}


export default function Login({ onNavigate }: any) {
    return (
        <SQLiteProvider databaseName="orcapro.db" onInit={initializeDatabase}>
            <FormularioLogin onNavigate={onNavigate} />
        </SQLiteProvider>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', backgroundColor: '#c8e5ff' },
    title: { fontSize: 18, marginBottom: 30, textAlign: 'center' },
    gaveta: { backgroundColor: '#fff', padding: 20, borderTopLeftRadius: 30, borderTopRightRadius: 30, alignItems: 'center', width: '100%', height: '55%' },
    input: { width: '90%', height: 50, borderColor: '#ccc', borderWidth: 1, borderRadius: 5, marginBottom: 15, paddingHorizontal: 10 },
    button: { width: '90%', height: 50, backgroundColor: '#007bff', justifyContent: 'center', alignItems: 'center', borderRadius: 5, marginTop: 20 }
});