import express, { type ErrorRequestHandler } from 'express';

import type {
  Request,
  Response,
  NextFunction,
} from "express";
import handleError from './middleware/errorHandler';

const app = express();
app.use(express.json());



app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));


app.use(handleError);

export default app;
