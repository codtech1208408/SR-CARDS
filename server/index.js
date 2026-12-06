import express from 'express';
import cors from 'cors';
import pg from 'pg';

const { Pool } = pg;

const PORT = process.env.PORT || 4000;
const DATABASE_URL =
  process.env.DATABASE_URL || 'postgresql://sr_admin:StrongPass123!@127.0.0.1:5432/sr_cards';

const pool = new Pool({ connectionString: DATABASE_URL });

const app = express();
app.use(cors());
app.use(express.json({ limit: '15mb' }));

async function ensureSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS app_state (
      key TEXT PRIMARY KEY,
      value JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, db: 'connected' });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/state', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT key, value FROM app_state');
    const state = {};
    for (const row of rows) {
      state[row.key] = row.value;
    }
    res.json({ ok: true, state });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.put('/api/state/:key', async (req, res) => {
  const { key } = req.params;
  const { value } = req.body || {};
  if (!key || value === undefined) {
    return res.status(400).json({ ok: false, error: 'Missing key or value' });
  }

  try {
    await pool.query(
      `INSERT INTO app_state (key, value, updated_at)
       VALUES ($1, $2::jsonb, NOW())
       ON CONFLICT (key)
       DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
      [key, JSON.stringify(value)]
    );
    res.json({ ok: true, key });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

ensureSchema()
  .then(() => {
    app.listen(PORT, '127.0.0.1', () => {
      console.log(`SR CARDS API listening on http://127.0.0.1:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database schema:', err);
    process.exit(1);
  });
