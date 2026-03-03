export const dateTransform = (day: string) => {
  const date = new Date(day);
  date.setHours(0, 0, 0, 0);
  return date;
};
