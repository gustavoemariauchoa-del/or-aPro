import { type SQLiteDatabase } from 'expo-sqlite';

export function useUserRepository(db: SQLiteDatabase) {
  async function cadastrarUsuario(name: string, email: string, password: string) {
    const statement = await db.prepareAsync(
      'INSERT INTO users (name, email, password) VALUES ($name, $email, $password);'
    );
    try {
      await statement.executeAsync({
        $name: name,
        $email: email,
        $password: password
      });
    } finally {
      await statement.finalizeAsync();
    }
  }

  async function validarLogin(email: string, password: string) {
    const result = await db.getFirstAsync<{ id: number; name: string }>(
        'SELECT id, name FROM users WHERE email = $email AND password = $password;',
        { $email: email, $password: password }
    );
    return result || null; 
  }



  return { cadastrarUsuario, validarLogin };
}
