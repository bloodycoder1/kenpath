import express, { type ErrorRequestHandler } from 'express';

import type {
  Request,
  Response,
} from "express";
import handleError from './middleware/errorHandler';
import auth_router from './routes/auth_route';
import dataRouter from './routes/data_route';
import reportRouter from './routes/reportRouter';


const app = express();
app.use(express.json());

// Auth Route Is Wokring
app.use('/api/auth', auth_router);
app.use('/api/readings',dataRouter );

app.use('/api/reports', reportRouter);

app.use('/api', (req:Request, res:Response) => res.status(404).json({ error: 'Not found.' }));


// This is the error Handler
app.use(handleError);

export default app;
