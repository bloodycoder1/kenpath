import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import pool from './db';


async function main() {
  await pool.query(fs.readFileSync(path.join(__dirname, '../sql-db/schema.sql'), 'utf8'));
  console.log('Tables are ready.');
  await pool.end();
}

main().catch((err: Error) => {
  console.error(err.message);
  process.exit(1);
});
