function minutesText(n: number): string {
  if (n === 1) return "دقيقة";
  if (n === 2) return "دقيقتين";
  if (n >= 3 && n <= 10) return `${n} دقايق`;
  return `${n} دقيقة`;
}

export function formatMinutes(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  if (hours === 0) return minutesText(minutes);
  const h = hours === 1 ? "ساعة" : hours === 2 ? "ساعتين" : `${hours} ساعات`;
  return minutes === 0 ? h : `${h} و${minutes} دقيقة`;
}
