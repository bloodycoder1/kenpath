// The Pattern for the Date is  'YYYY-MM-DD' strings.

function isValidDate(text: unknown): text is string {
  if (typeof text !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  if (text < '1900-01-01') return false;
  const date = new Date(`${text}T00:00:00Z`);
  // Rejecting dates such as 2026-02-30
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === text;
}

function today(timeZone = process.env.APP_TIMEZONE || 'Asia/Kolkata'): string {
  // The en-CA locale formats dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', { timeZone }).format(new Date());
}

function monthStart(date: string): string {
  return `${date.slice(0, 7)}-01`;
}

function previousMonthRange(date: string) {
  const end = new Date(`${monthStart(date)}T00:00:00Z`);
//   day 0 = last day of the last month
  end.setUTCDate(0); 
  const to = end.toISOString().slice(0, 10);
  return { from: monthStart(to), to };
}

export { isValidDate, today, monthStart, previousMonthRange };
