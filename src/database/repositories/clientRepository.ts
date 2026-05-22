import { type SQLiteDatabase } from 'expo-sqlite';

export function useClientRepository(db: SQLiteDatabase) {
  async function cadastrarCliente(name: string, phone: string, email: string, userId: number) {
    const statement = await db.prepareAsync(
      'INSERT INTO clients (name, phone, email, user_id) VALUES ($name, $phone, $email, $userId);'
    );
    try {
      await statement.executeAsync({
        $name: name,
        $phone: phone,
        $email: email,
        $userId: userId
      });
    } finally {
      await statement.finalizeAsync();
    }
  }

  async function listarClientesPorUsuario(userId: number) {
    const result = await db.getAllAsync<{ id: number; name: string; phone: string; email: string; user_id: number }>(
      'SELECT * FROM clients WHERE user_id = ?;',
      [userId]
    );
    return result;
  }

  async function deletarCliente(id: number) {
    const statement = await db.prepareAsync(
      'DELETE FROM clients WHERE id = $id;'
    );
    try {
      await statement.executeAsync({ $id: id });
    } finally {
      await statement.finalizeAsync();
    }
  }

  return { cadastrarCliente, listarClientesPorUsuario, deletarCliente };
}