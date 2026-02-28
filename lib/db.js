/**
 * Database connection and queries.
 * Server-side only — do not import in client components.
 */

// Placeholder: replace with your actual DB client (e.g. Prisma, pg, MongoDB).
let _client = null;

export async function getDb() {
  if (!_client) {
    // TODO: initialize your database client
    _client = {};
  }
  return _client;
}

export async function query(sql, params = []) {
  const db = await getDb();
  // TODO: run query using your DB client
  return [];
}
