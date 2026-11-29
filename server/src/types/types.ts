
export interface User {
  id: number;
  name: string;
  email: string;
  password_hash: string;
}

export type Slot = 'fasting' | 'after_breakfast' | 'after_lunch' | 'after_dinner';

export interface Reading {
  id: number;
  date: string; // YYYY-MM-DD
  slot: Slot;
  value: number;
}

// What the client sends. Nothing is trusted until validateReading has checked it.
export interface ReadingInput {
  date?: unknown;
  slot?: unknown;
  value?: unknown;
}

// We require the userId in the data_route and authMiddleware
declare global {
  namespace Express {
    interface Request {
      userId: number;
    }
  }
}


