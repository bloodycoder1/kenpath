
import 'dotenv/config';
import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';
import fs from 'fs';
import path from 'path';
import request from 'supertest';

const url = process.env.TEST_DATABASE_URL;

describe('API', () => {
  let app: typeof import('../src/app').default;
  let pool: typeof import('../src/config/db').default;

  let alice: { Authorization: string };
  let bob: { Authorization: string };

  let id: number;

  const emails = [
    `a${Date.now()}@test.local`,
    `b${Date.now()}@test.local`,
  ];

  const reading = {
    date: '2026-10-15',
    slot: 'after_lunch',
    value: 120,
  };

  beforeAll(async () => {
    if (!url) {
      return;
    }

    process.env.DATABASE_URL = url;
    process.env.JWT_SECRET ||= 'test-secret';

    // Load modules after setting DATABASE_URL.
    app = (require('../src/app') as typeof import('../src/app')).default;
    pool = (require('../src/config/db') as typeof import('../src/config/db')).default;

    await pool.query(
      fs.readFileSync(path.join(__dirname, '../src/sql-db/schema.sql'), 'utf8')
    );

    async function signUp(email: string) {
      const user = {
        name: 'Test',
        email,
        password: 'secret123',
      };

      await request(app)
        .post('/api/auth/register')
        .send(user)
        .expect(201);

      const res = await request(app)
        .post('/api/auth/login')
        .send(user)
        .expect(200);

      return {
        Authorization: `Bearer ${res.body.token}`,
      };
    }

    alice = await signUp(emails[0]);
    bob = await signUp(emails[1]);
  });

  afterAll(async () => {
    if (!url || !pool) {
      return;
    }

    await pool.query(
      'DELETE FROM users WHERE email = ANY($1)',
      [emails]
    );

    await pool.end();
  });

  it('password is stored hashed', async () => {
    if (!url) return;

    const { rows } = await pool.query(
      'SELECT password_hash FROM users WHERE email = $1',
      [emails[0]]
    );

    expect(rows[0].password_hash).toMatch(/^\$2[aby]\$/);
  });

  it('readings need a login', async () => {
    if (!url) return;

    await request(app)
      .get('/api/readings')
      .expect(401);
  });

  it('add a reading, but not twice in one slot', async () => {
    if (!url) return;

    const res = await request(app)
      .post('/api/readings')
      .set(alice)
      .send(reading)
      .expect(201);

    id = res.body.id;

    expect(res.body.date).toBe('2026-10-15');

    const again = await request(app)
      .post('/api/readings')
      .set(alice)
      .send(reading)
      .expect(409);

    expect(again.body.error).toBe(
      'You already have an After lunch reading for this date.'
    );
  });

  it('users cannot see or change other users’ readings', async () => {
    if (!url) return;

    const list = await request(app)
      .get('/api/readings')
      .set(bob)
      .expect(200);

    expect(list.body).toEqual([]);

    await request(app)
      .put(`/api/readings/${id}`)
      .set(bob)
      .send(reading)
      .expect(404);

    await request(app)
      .delete(`/api/readings/${id}`)
      .set(bob)
      .expect(404);
  });

  it('edit, report and delete', async () => {
    if (!url) return;

    await request(app)
      .put(`/api/readings/${id}`)
      .set(alice)
      .send({ ...reading, value: 130 })
      .expect(200);

    const report = await request(app)
      .get('/api/reports?date=2026-10-15')
      .set(alice)
      .expect(200);

    expect(report.body.daily.average).toBe(130);
    expect(report.body.monthToDate.count).toBe(1);
    expect(report.body.monthly.count).toBe(0);

    await request(app)
      .delete(`/api/readings/${id}`)
      .set(alice)
      .expect(204);
  });
});
