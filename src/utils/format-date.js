const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/**
 * Formats a date in UTC, whatever the time zone of the build. `format` takes
 * `MMMM`/`MMM` (month name), `DD`/`D` (day) and `YYYY`.
 */
export function formatDate(value, format) {
  const date = new Date(value);
  const month = MONTHS[date.getUTCMonth()];
  const day = String(date.getUTCDate());
  const tokens = {
    MMMM: month,
    MMM: month.slice(0, 3),
    DD: day.padStart(2, '0'),
    D: day,
    YYYY: String(date.getUTCFullYear()),
  };
  return format.replace(/MMMM|MMM|DD|D|YYYY/g, (token) => tokens[token]);
}
