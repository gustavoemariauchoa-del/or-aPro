import { useState } from 'react';
import Login from './src/screens/login';
import Cadastro from './src/screens/Cadastro';
import HomeScreen from './src/screens/HomeScreen';
import Orcamentos from './src/screens/Orcamentos';
import Clientes from './src/screens/Clientes';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'cadastro' | 'HomeScreen' | 'Orcamentos' | 'Clientes'>('login');

  if (currentScreen === 'HomeScreen') {
    return <Clientes />;
  } else if (currentScreen === 'login') {
    return <Clientes />;
    //return <Login onNavigate={() => setCurrentScreen('cadastro')} />;
  } else {
    return <Orcamentos />;
    //return <Cadastro onNavigate={() => setCurrentScreen('login')} />;
  }
}