export function getNextClassDate(dayName: string): Date | null {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const dayIndex = days.findIndex(
    (d) => d.toLowerCase() === dayName.toLowerCase(),
  );

  if (dayIndex === -1) return null;

  const today = new Date();
  const todayIndex = today.getDay();

  let diff = dayIndex - todayIndex;
  if (diff < 0) diff += 7;

  const nextClassDate = new Date();
  nextClassDate.setDate(today.getDate() + diff);

  return nextClassDate;
}
