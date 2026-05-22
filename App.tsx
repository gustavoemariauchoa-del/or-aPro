import { useState } from 'react';
import Login from './src/screens/login';
import Cadastro from './src/screens/Cadastro';
import HomeScreen from './src/screens/HomeScreen';
import Orcamentos from './src/screens/Orcamentos';
import Clientes from './src/screens/Clientes';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'cadastro' | 'HomeScreen' | 'Orcamentos' | 'Clientes'>('login');
  
  // 🔥 Guarda o ID do usuário conectado
  const [userIdLogado, setUserIdLogado] = useState<number | null>(null);

  function renderScreen() {
    switch (currentScreen) {
      case 'login':
        // Recebe o objeto do usuário vindo do login
        return <Login onNavigate={(tela: any, usuario?: any) => {
          if (usuario) setUserIdLogado(usuario.id);
          setCurrentScreen(tela || 'cadastro');
        }} />;
        
      case 'cadastro':
        return <Cadastro onNavigate={() => setCurrentScreen('login')} />;
        
      case 'HomeScreen':
        // 🔥 Passa o ID do usuário para a HomeScreen
        return <HomeScreen userId={userIdLogado} />;
        
      case 'Orcamentos':
        return <Orcamentos />;
        
      case 'Clientes':
        return <Clientes />;
        
      default:
        return <Login onNavigate={(tela: any) => setCurrentScreen(tela || 'cadastro')} />;
    }
  }

  return renderScreen();
}