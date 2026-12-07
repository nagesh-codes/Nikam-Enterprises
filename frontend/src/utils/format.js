export function formatINR(amount) {
  const num = Number(amount || 0);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export function calcDiscountPercent(price, mrp) {
  const p = Number(price || 0);
  const m = Number(mrp || 0);
  if (!m || m <= p) return 0;
  return Math.round(((m - p) / m) * 100);
}

export function formatDate(isoString) {
  if (!isoString) return '';
  return new Date(isoString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
