import { Router } from 'express';
import bcrypt from 'bcrypt';
import pool from '../config/db';
import { User } from '../types/types';
import { createToken } from '../auth';



const router = Router();

const clean = (text: unknown): string => (typeof text === 'string' ? text.trim() : '');

router.post('/register', async (req, res) => {
  const name = clean(req.body?.name);
  const email = clean(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  // console.log(email, password, name );
  
  if (!name || name.length > 100) {
    res.status(400).json({ error: 'Enter Valid Name (up to 100 characters).' });
    return;
  }
  // This regex Express is taken from online
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) {
    // console.log(email );
    
    res.status(400).json({ error: 'Please enter a valid email.' });
    return;
  }
  if (password.length < 6 || Buffer.byteLength(password) > 72) {
    res.status(400).json({ error: 'Password must be 6 to 72 characters.' });
    return;
  }
  // console.log(File is getting called);
  

  const passwordHash = await bcrypt.hash(password, 10);
  // console.log("password is Hashed");
  
  const { rows } = await pool.query(
    `INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3)
     ON CONFLICT (email) DO NOTHING RETURNING id`,
    [name, email, passwordHash]
  );
  if (rows.length === 0) {
    res.status(409).json({ error: 'Email is Already Registered Login with it.' });
    return;
  }
  res.status(201).json({ message: 'Account created. Please log in.' });
});


router.post('/login', async (req, res) => {
  const email = clean(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  // console.log("we are in the post request");
  
  const { rows } = await pool.query<User>('SELECT * FROM users WHERE email = $1', [email]);
  const user = rows[0];
// console.log("checking password comparision", await bcrypt.compare(password, user.password_hash));

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    res.status(401).json({ error: 'Wrong email or password.' });
    return;
  }
  res.json({ token: createToken(user.id), user: { name: user.name, email: user.email } });
});

export default router;
