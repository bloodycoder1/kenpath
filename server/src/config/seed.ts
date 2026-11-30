import 'dotenv/config';
import bcrypt from 'bcrypt';
import pool from './db';
import { today } from '../middleware/dateFunction';
import type { Slot } from '../types/types';

const DEMO_USER = {
  name: 'Demo User',
  email: 'demo@sweety.app',
  password: 'Password123!',
};

function offsetDays(baseYmd: string, days: number): string {
  const date = new Date(`${baseYmd}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

async function main() {
  const passwordHash = await bcrypt.hash(DEMO_USER.password, 10);

  await pool.query(
    `INSERT INTO users (name, email, password_hash)
     VALUES ($1, $2, $3)
     ON CONFLICT (email) DO NOTHING`,
    [DEMO_USER.name, DEMO_USER.email, passwordHash]
  );

  const { rows: userRows } = await pool.query<{ id: number }>(
    'SELECT id FROM users WHERE email = $1',
    [DEMO_USER.email]
  );
  const userId = userRows[0].id;

  const currentDay = today();
  const sampleReadings: Array<{ date: string; slot: Slot; value: number }> = [
    // Today
    { date: currentDay, slot: 'fasting', value: 98 },
    { date: currentDay, slot: 'after_breakfast', value: 134 },
    // Earlier in the current period
    { date: offsetDays(currentDay, -1), slot: 'fasting', value: 102 },
    { date: offsetDays(currentDay, -1), slot: 'after_lunch', value: 141 },
    { date: offsetDays(currentDay, -1), slot: 'after_dinner', value: 129 },
    { date: offsetDays(currentDay, -3), slot: 'fasting', value: 95 },
    { date: offsetDays(currentDay, -3), slot: 'after_dinner', value: 136 },
    // Previous month (~35 days ago)
    { date: offsetDays(currentDay, -35), slot: 'fasting', value: 106 },
    { date: offsetDays(currentDay, -35), slot: 'after_lunch', value: 148 },
    { date: offsetDays(currentDay, -38), slot: 'fasting', value: 101 },
    { date: offsetDays(currentDay, -38), slot: 'after_dinner', value: 132 },
  ];

  let inserted = 0;
  for (const reading of sampleReadings) {
    const { rowCount } = await pool.query(
      `INSERT INTO readings (user_id, reading_date, slot, value)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, reading_date, slot) DO NOTHING`,
      [userId, reading.date, reading.slot, reading.value]
    );
    inserted += rowCount ?? 0;
  }

  console.log(`Seed complete. Demo user: ${DEMO_USER.email} / ${DEMO_USER.password} (${inserted} new readings added).`);
  await pool.end();
}

main().catch((err: Error) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
