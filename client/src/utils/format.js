// Change these two values to switch currency for the whole app
export const CURRENCY = 'INR';
export const LOCALE = 'en-IN';

export const formatCurrency = (value = 0, options = {}) =>
  new Intl.NumberFormat(LOCALE, {
    style: 'currency',
    currency: CURRENCY,
    maximumFractionDigits: 2,
    ...options,
  }).format(value);

// Short form for chart axes: ₹12K, ₹1.2L etc.
export const formatCompact = (value = 0) =>
  new Intl.NumberFormat(LOCALE, {
    style: 'currency',
    currency: CURRENCY,
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);

// Dates are stored as UTC midnight, so format in UTC to avoid "off by one day" bugs
export const formatDate = (date) =>
  new Date(date).toLocaleDateString(LOCALE, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

// "YYYY-MM-DD" for <input type="date">
export const toInputDate = (date) => new Date(date).toISOString().slice(0, 10);

// Today's local date as "YYYY-MM-DD"
export const todayInput = () => new Date().toLocaleDateString('en-CA');
