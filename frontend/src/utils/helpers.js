import { format, isToday, isTomorrow, isPast, isThisWeek, differenceInDays } from 'date-fns';

export const PRIORITIES = ['low', 'medium', 'high', 'urgent'];
export const CATEGORIES = ['general', 'work', 'personal', 'health', 'learning', 'finance'];

export const PRIORITY_CONFIG = {
  low:    { label: 'Low',    color: '#10b981', dot: '●' },
  medium: { label: 'Medium', color: '#f59e0b', dot: '●' },
  high:   { label: 'High',   color: '#f97316', dot: '●' },
  urgent: { label: 'Urgent', color: '#ef4444', dot: '●' },
};

export const CATEGORY_ICONS = {
  general:  '📋', work: '💼', personal: '🏠',
  health: '💪', learning: '📚', finance: '💰',
};

export function formatDueDate(date) {
  if (!date) return null;
  const d = new Date(date);
  if (isToday(d)) return 'Today';
  if (isTomorrow(d)) return 'Tomorrow';
  if (isThisWeek(d)) return format(d, 'EEEE'); // "Monday"
  return format(d, 'MMM d');
}

export function dueDateStatus(date, completed) {
  if (!date || completed) return null;
  const d = new Date(date);
  if (isPast(d) && !isToday(d)) return 'overdue';
  if (isToday(d)) return 'today';
  if (isTomorrow(d)) return 'tomorrow';
  if (differenceInDays(d, new Date()) <= 3) return 'soon';
  return 'upcoming';
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function generateId() {
  return Math.random().toString(36).slice(2, 9);
}
