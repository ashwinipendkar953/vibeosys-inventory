export const isFutureDate = (dateStr) => {
  if (!dateStr) return false;

  const selectedDate = new Date(dateStr);
  const today = new Date();

  // Remove time part for accurate comparison
  today.setHours(0, 0, 0, 0);

  return selectedDate > today;
};
