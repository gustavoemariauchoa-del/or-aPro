import { type SQLiteDatabase } from 'expo-sqlite';

export function useProductRepository(db: SQLiteDatabase) {
  async function cadastrarProduto(name: string, price: number, userId: number) {
    const statement = await db.prepareAsync(
      'INSERT INTO products (name, price, user_id) VALUES ($name, $price, $userId);'
    );
    try {
      await statement.executeAsync({
        $name: name,
        $price: price,
        $userId: userId
      });
    } finally {
      await statement.finalizeAsync();
    }
  }

  async function listarProdutosPorUsuario(userId: number) {
    const result = await db.getAllAsync<{ id: number; name: string; price: number; user_id: number }>(
      'SELECT * FROM products WHERE user_id = ?;',
      [userId]
    );
    return result;
  }

  async function deletarProduto(id: number) {
    const statement = await db.prepareAsync(
      'DELETE FROM products WHERE id = $id;'
    );
    try {
      await statement.executeAsync({ $id: id });
    } finally {
      await statement.finalizeAsync();
    }
  }

  return { cadastrarProduto, listarProdutosPorUsuario, deletarProduto };
}