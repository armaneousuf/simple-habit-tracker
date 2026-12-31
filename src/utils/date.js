export function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(date, n) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + n);
  return copy;
}

export function getWeekDays(weekOffset = 0) {
  const today = new Date();
  const start = addDays(today, -((today.getDay() + 1) % 7) + weekOffset * 7);
  const week = Array.from({ length: 7 }, (_, i) => addDays(start, i));
  return week;
}

export function formatWeekLabel(weekDays) {
  const first = weekDays[0];
  const last = weekDays[6];
  const mon = (d) => d.toLocaleString("en-GB", { month: "short" });

  return first.getMonth() === last.getMonth()
    ? `${first.getDate()} - ${last.getDate()} ${mon(last)}`
    : `${first.getDate()} ${mon(first)} - ${last.getDate()} ${mon(last)}`;
}

export function getStreak(doneDates) {
  let streak = 0;
  let cursor = new Date();
  if (!doneDates.includes(toDateKey(cursor))) {
    cursor = addDays(cursor, -1);
  }
  while (doneDates.includes(toDateKey(cursor))) {
    streak++;
    cursor = addDays(cursor, -1);
  }
  return streak;
}
