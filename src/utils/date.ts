import {
  addDays,
  format,
  isValid,
  parseISO,
  startOfDay,
  type FormatOptions,
} from 'date-fns'

export const DEFAULT_DATE_FORMAT = 'EEE dd'

export interface DateItem {
  date: Date
  dayName: string
  dayNumber: string
}

export function normalizeDateFormat(dateFormat?: string): string {
  const normalized = dateFormat?.trim()
  return normalized || DEFAULT_DATE_FORMAT
}

export function resolveDate(value: Date | string): Date {
  const date = typeof value === 'string' ? parseISO(value) : value

  return startOfDay(isValid(date) ? date : new Date())
}

export function formatDate(
  date: Date,
  formatStr: string,
  options?: FormatOptions,
): string {
  const normalized = normalizeDateFormat(formatStr)

  try {
    return format(date, normalized, options)
  } catch {
    try {
      return format(date, DEFAULT_DATE_FORMAT, options)
    } catch {
      return String(date.getDate())
    }
  }
}

export function splitDateFormat(dateFormat: string): {
  topFormat: string | null
  bottomFormat: string | null
} {
  const formatStr = normalizeDateFormat(dateFormat)
  const tokens = formatStr.split(/\s+/).filter(Boolean)

  if (tokens.length >= 2) {
    const weekdayToken = tokens.find((token) => /E{1,6}/.test(token))
    const dayToken = tokens.find((token) => /d{1,2}/.test(token))

    if (weekdayToken && dayToken) {
      return { topFormat: weekdayToken, bottomFormat: dayToken }
    }

    return {
      topFormat: tokens[0],
      bottomFormat: tokens.slice(1).join(' '),
    }
  }

  if (/E{1,6}/.test(formatStr) && !/d{1,2}/.test(formatStr)) {
    return { topFormat: formatStr, bottomFormat: null }
  }

  if (/d{1,2}/.test(formatStr) && !/E{1,6}/.test(formatStr)) {
    return { topFormat: null, bottomFormat: formatStr }
  }

  return { topFormat: null, bottomFormat: formatStr }
}

export function generateDates(numberOfDays: number = 60): DateItem[] {
  const start = startOfDay(new Date())

  return Array.from({ length: numberOfDays }, (_, index) => {
    const date = addDays(start, index)

    return {
      date,
      dayName: formatDate(date, 'EEE'),
      dayNumber: formatDate(date, 'd'),
    }
  })
}
