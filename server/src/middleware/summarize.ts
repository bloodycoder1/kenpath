0
import { Reading } from "../types/types";

function summarize(readings: Pick<Reading, 'value'>[]) {
  if (readings.length === 0) {
    return { count: 0, highest: null, lowest: null, average: null };
  }
  const values = readings.map((reading) => reading.value);
  const total = values.reduce((sum, value) => sum + value, 0);
  return {
    count: values.length,
    highest: Math.max(...values),
    lowest: Math.min(...values),
    average: Math.round((total / values.length) * 10) / 10,
  };
}

export { summarize };
