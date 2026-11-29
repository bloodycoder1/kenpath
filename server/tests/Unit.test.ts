
import { describe, test, expect } from '@jest/globals';
import { checkDayLimits, validateReading } from '../src/middleware/validatations';
import { ReadingInput, Slot } from '../src/types/types';
import { isValidDate, monthStart, previousMonthRange } from '../src/middleware/dateFunction';
import { summarize } from '../src/middleware/summarize';

const NOW = '2026-10-15';

const check = (changes: ReadingInput ) =>
  validateReading({ date: NOW, slot: 'fasting', value: 100, ...changes }, NOW);

describe('Validation', () => {
  test('value is required', () => {
    for (const value of ['', '  ', null, undefined]) {
      expect(check({ value })).toBe('Please enter a glucose value.');
    }
  });

  test('value must be a whole number from 40 to 600', () => {
    for (const value of [39, 601, 100.5, 'abc']) {
      expect(check({ value })).toBe(
        'Value must be between 40 and 600 mg/dl.'
      );
    }

    expect(check({ value: 40 })).toBeNull();
    expect(check({ value: 600 })).toBeNull();
  });

  test('date must be real and not in the future', () => {
    expect(check({ date: '2026-10-16' })).toBe(
      'Date cannot be in the future.'
    );

    expect(check({ date: '2026-02-30' })).toBe(
      'Please choose a valid date.'
    );

    expect(isValidDate('2028-02-29')).toBe(true);
  });
});

describe('Day limits', () => {
  test('prevents duplicate readings for the same slot', () => {
    expect(
      checkDayLimits([{ slot: 'after_lunch' }], 'after_lunch')
    ).toBe('You already have an After lunch reading for this date.');
  });

  test('allows only 4 readings per day', () => {
    const slots: Slot[] = [
      'fasting',
      'after_breakfast',
      'after_lunch',
      'after_dinner',
    ];

    const full = slots.map((slot) => ({ slot }));

    expect(checkDayLimits(full, 'fasting')).toBe(
      'You can add only 4 readings per day.'
    );

    expect(checkDayLimits([], 'fasting')).toBeNull();
  });
});

describe('Report date ranges', () => {
  test('returns the first day of the month', () => {
    expect(monthStart('2026-10-15')).toBe('2026-10-01');
  });

  test('returns the previous month range', () => {
    expect(previousMonthRange('2026-10-15')).toEqual({
      from: '2026-09-01',
      to: '2026-09-30',
    });

    expect(previousMonthRange('2026-01-10')).toEqual({
      from: '2025-12-01',
      to: '2025-12-31',
    });

    expect(previousMonthRange('2028-03-31')).toEqual({
      from: '2028-02-01',
      to: '2028-02-29',
    });
  });
});

describe('Reports', () => {
  test('summary rounds the average to 1 decimal and handles no data', () => {
    expect(
      summarize([{ value: 100 }, { value: 101 }, { value: 101 }])
    ).toEqual({
      count: 3,
      highest: 101,
      lowest: 100,
      average: 100.7,
    });

    expect(summarize([])).toEqual({
      count: 0,
      highest: null,
      lowest: null,
      average: null,
    });
  });
});
