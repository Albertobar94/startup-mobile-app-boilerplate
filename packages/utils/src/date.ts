import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

export function formatDate(date: string | Date, format = "MMM D, YYYY"): string {
  return dayjs(date).format(format);
}

export function formatRelative(date: string | Date): string {
  return dayjs(date).fromNow();
}

export function isExpired(date: string | Date): boolean {
  return dayjs(date).isBefore(dayjs());
}

export { dayjs };
