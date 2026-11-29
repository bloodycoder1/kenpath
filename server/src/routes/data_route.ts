import { Response, Router } from "express";
import authMiddleware from "../middleware/authMiddleware";
import pool from "../config/db";
import { Reading, ReadingInput, Slot } from "../types/types";
import { DatabaseError } from "pg";
import { checkDayLimits, validateReading } from "../middleware/validatations";

const COLUMNS = 'id, reading_date AS date, slot, value';

const router = Router();
router.use(authMiddleware);

// Manuallly We are making sure parseId are positive number 
const parseId = (text: unknown): number => (typeof text === 'string' && /^[1-9]\d{0,8}$/.test(text) ? Number(text) : 0);

async function findError(userId: number, body: ReadingInput, excludeId = 0) {
  const error = validateReading(body);
  if (error) return { status: 400, message: error };

  const { rows } = await pool.query<{ slot: Slot }>(
    'SELECT slot FROM readings WHERE user_id = $1 AND reading_date = $2 AND id <> $3',
    [userId, body.date, excludeId]
  );
  const limitError = checkDayLimits(rows, body.slot as Slot);
  return limitError ? { status: 409, message: limitError } : null;
}

router.get('/', async (req, res) => {
  const { rows } = await pool.query<Reading>(
    `SELECT ${COLUMNS} FROM readings WHERE user_id = $1
     ORDER BY reading_date DESC,
       array_position(ARRAY['fasting','after_breakfast','after_lunch','after_dinner'], slot::text)`,
    [req.userId]
  );
  res.json(rows);
});

router.post('/', async (req, res) => {
  const body = req.body || {};

  const error = await findError(req.userId, body);
  if (error) {
    res.status(error.status).json({ error: error.message });
    return;
  }
  
  await save(
    res,
    201,
    `INSERT INTO readings (user_id, reading_date, slot, value)
     VALUES ($1, $2, $3, $4) RETURNING ${COLUMNS}`,
    [req.userId, body.date, body.slot, Number(body.value)]
  );
});

router.put('/:id', async (req, res) => {
  const id = parseId(req.params.id);
  const owned = await pool.query('SELECT 1 FROM readings WHERE id = $1 AND user_id = $2', [
    id,
    req.userId,
  ]);
  if (owned.rowCount === 0) {
    res.status(404).json({ error: 'Reading not found.' });
    return;
  }

  const body = req.body || {};
  const error = await findError(req.userId, body, id);
  if (error) {
    res.status(error.status).json({ error: error.message });
    return;
  }

  await save(
    res,
    200,
    `UPDATE readings SET reading_date = $1, slot = $2, value = $3
     WHERE id = $4 AND user_id = $5 RETURNING ${COLUMNS}`,
    [body.date, body.slot, Number(body.value), id, req.userId]
  );
});

router.delete('/:id', async (req, res) => {
  const { rowCount } = await pool.query('DELETE FROM readings WHERE id = $1 AND user_id = $2', [
    parseId(req.params.id),
    req.userId,
  ]);
  if (rowCount === 0) {
    res.status(404).json({ error: 'Reading not found.' });
    return;
  }
  res.status(204).end();
});


async function save(res: Response, status: number, sql: string, params: unknown[]) {
  try {
    const { rows } = await pool.query<Reading>(sql, params);
    if (rows.length === 0) {
      res.status(404).json({ error: 'Reading not found.' });
      return;
    }
    res.status(status).json(rows[0]);
  } catch (err) {
    if (!(err instanceof DatabaseError) || err.code !== '23505') throw err;
    res.status(409).json({ error: 'A reading already exists for this date and slot.' });
  }
}


export default router;
