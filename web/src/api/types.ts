export type Slot = 'fasting' | 'after_breakfast' | 'after_lunch' | 'after_dinner';

export interface Reading {
  id: number;
  date: string; // YYYY-MM-DD
  slot: Slot;
  value: number;
}

export interface Summary {
  from: string;
  to: string;
  count: number;
  highest: number | null;
  lowest: number | null;
  average: number | null;
  readings?: Reading[]; // daily report only
}

export interface ReportData {
  daily: Summary;
  monthToDate: Summary;
  monthly: Summary;
}

// What the form sends. The value stays text so the server can validate it.
export interface ReadingInput {
  date: string
  slot: Slot
  value: string
}
