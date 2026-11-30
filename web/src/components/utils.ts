import type { Slot } from '../api/types';

export const SLOTS: Record<Slot, string> = {
  fasting: 'Morning (fasting)',
  after_breakfast: 'After breakfast',
  after_lunch: 'After lunch',
  after_dinner: 'After dinner',
};

// Today's date in the browser's time zone, as YYYY-MM-DD.
export const today = () => new Intl.DateTimeFormat('en-CA').format(new Date());

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
