import { Router } from 'express';
// import pool from ;
// // import { requireAuth } from '../auth';
// import { isValidDate, today, monthStart, previousMonthRange } from ;
// import { summarize } from 
// import type { Reading } from 
import authMiddleware from '../middleware/authMiddleware';
import { isValidDate, monthStart, previousMonthRange, today } from '../middleware/dateFunction';
import pool from '../config/db';
import { Reading } from '../types/types';
import { summarize } from '../middleware/summarize';

const router = Router();
router.use(authMiddleware);

async function readingsBetween(userId: number, from: string, to: string) {
  const { rows } = await pool.query<Reading>(
    `SELECT id, reading_date AS date, slot, value FROM readings
     WHERE user_id = $1 AND reading_date BETWEEN $2 AND $3
     ORDER BY array_position(ARRAY['fasting','after_breakfast','after_lunch','after_dinner'], slot::text)`,
    [userId, from, to]
  );
  return rows;
}

// GET /api/reports?date=2026-10-15
router.get('/', async (req, res) => {
  const date = req.query.date || today();
  if (!isValidDate(date)) {
    res.status(400).json({ error: 'Please choose a valid date.' });
    return;
  }
  if (date > today()) {
    res.status(400).json({ error: 'Date cannot be in the future.' });
    return;
  }

  const previous = previousMonthRange(date);
  const [daily, monthToDate, previousMonth] = await Promise.all([
    readingsBetween(req.userId, date, date),
    readingsBetween(req.userId, monthStart(date), date),
    readingsBetween(req.userId, previous.from, previous.to),
  ]);

  res.json({
    daily: { from: date, to: date, ...summarize(daily), readings: daily },
    monthToDate: { from: monthStart(date), to: date, ...summarize(monthToDate) },
    monthly: { ...previous, ...summarize(previousMonth) },
  });
});

export default router;
