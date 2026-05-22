import { type SQLiteDatabase } from 'expo-sqlite';

export function useQuoteRepository(db: SQLiteDatabase) {
  async function salvarOrcamento(userId: number, clientId: number, clientName: string, items: any[], total: number) {
    const statement = await db.prepareAsync(
      'INSERT INTO quotes (user_id, client_id, client_name, items_json, total) VALUES ($userId, $clientId, $clientName, $items, $total);'
    );
    try {
      await statement.executeAsync({
        $userId: userId,
        $clientId: clientId,
        $clientName: clientName,
        $items: JSON.stringify(items),
        $total: total
      });
    } finally {
      await statement.finalizeAsync();
    }
  }

  async function listarOrcamentos(userId: number) {
    return await db.getAllAsync<any>('SELECT * FROM quotes WHERE user_id = ? ORDER BY id DESC;', [userId]);
  }

  return { salvarOrcamento, listarOrcamentos };
}