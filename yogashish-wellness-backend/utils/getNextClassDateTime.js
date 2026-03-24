function getNextClassDateTime(dayStr, timeRange) {
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const dayIndex = days.findIndex(d => d.toLowerCase() === dayStr.toLowerCase());
  if (dayIndex === -1) return null;

  const today = new Date();
  const todayIndex = today.getDay();

  // Days until next class
  let diff = dayIndex - todayIndex;
  if (diff < 0) diff += 7;

  const nextClassDate = new Date();
  nextClassDate.setDate(today.getDate() + diff);

  // Extract start time from "7:00 AM to 8:00 AM"
  const startTime = timeRange.split("to")[0].trim(); // "7:00 AM"

  // Parse hours, minutes, AM/PM
  const timeParts = startTime.match(/(\d+):(\d+) (\w+)/);
  if (!timeParts) return nextClassDate;

  let hours = parseInt(timeParts[1], 10);
  const minutes = parseInt(timeParts[2], 10);
  const meridian = timeParts[3].toUpperCase();

  if (meridian === "PM" && hours !== 12) hours += 12;
  if (meridian === "AM" && hours === 12) hours = 0;

  nextClassDate.setHours(hours, minutes, 0, 0);
  return nextClassDate;
}