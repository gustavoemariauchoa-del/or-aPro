import { View, Text, StyleSheet, TextInput, Image, TouchableOpacity} from 'react-native';

export default function Cadastro({ onNavigate }: any) {
    return (
        <View style={styles.container}>
                <Image source={require('../assets/Logo.png')} style={{ width: 200, height: 200}} />
              <Text style={styles.title}>Orçamentos profissionais na hora.</Text>
              <View style={styles.gaveta}>
                <TextInput style={styles.input} placeholder='Nome Completo'></TextInput>
                <TextInput style={styles.input} placeholder='Email' keyboardType='email-address' autoCapitalize='none'></TextInput>
                <TextInput style={styles.input} placeholder='Senha' secureTextEntry={true}></TextInput>
                <TextInput style={styles.input} placeholder='Confirmar Senha' secureTextEntry={true}></TextInput>
                <TouchableOpacity
                 style={styles.button} onPress={() => alert('Cadastro pressionado!')}>
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 20 }}>Cadastrar</Text>
                </TouchableOpacity>
                <Text style={{ marginTop: 20, color: '#333' }}>
                    Já tem uma conta?
                    <Text style={{ color: '#007bff' }} onPress={onNavigate}>
                        Faça login
                    </Text>
                </Text>
              </View>
            </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: 'flex-end', 
        alignItems: 'center', 
        backgroundColor: '#c8e5ff' 
    },
    title: { 
        fontSize: 20, 
        marginBottom: 30,
    },
    gaveta: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 30,
        marginTop: 20,
        alignItems: 'center',
        width: '100%',
        height: '55%',
    },
    input: {
        width: '90%',
        height: '12%',
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 15,
        paddingHorizontal: 10,
        marginTop: 5,
    },
    button: {
        width: '90%',
        height: '12%',
        backgroundColor: '#007bff',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
        marginTop: 20,
    }


});