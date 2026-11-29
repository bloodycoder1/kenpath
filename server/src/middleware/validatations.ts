import { ReadingInput, Slot } from '../types/types';
import { today,isValidDate } from './dateFunction';


const SLOTS: Record<Slot, string> = {
  fasting: 'Morning (fasting)',
  after_breakfast: 'After breakfast',
  after_lunch: 'After lunch',
  after_dinner: 'After dinner',
};

// Returns an error message, or null when the input is valid.
function validateReading(
  { date, slot, value }: ReadingInput = {},
  currentDate = today()
): string | null {
  if (value === undefined || value === null || String(value).trim() === '') {
    return 'Please enter a glucose value.';
  }
  const number = Number(value);
  if (!Number.isInteger(number) || number < 40 || number > 600) {
    return 'Value must be between 40 and 600 mg/dl.';
  }
  if (!isValidDate(date)) return 'Please choose a valid date.';
  if (date > currentDate) return 'Date cannot be in the future.';
  if (typeof slot !== 'string' || !Object.hasOwn(SLOTS, slot)) return 'Please choose a time slot.';
  return null;
}

// existing = the user's other readings on the same date.
function checkDayLimits(existing: { slot: Slot }[], slot: Slot): string | null {
  if (existing.length >= 4) return 'You can add only 4 readings per day.';
  if (existing.some((reading) => reading.slot === slot)) {
    const article = slot === 'fasting' ? 'a' : 'an';
    return `You already have ${article} ${SLOTS[slot]} reading for this date.`;
  }
  return null;
}

export { SLOTS, validateReading, checkDayLimits };
