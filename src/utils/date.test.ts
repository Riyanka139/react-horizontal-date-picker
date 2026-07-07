import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { formatDate, generateDates, normalizeDateFormat, resolveDate, splitDateFormat } from './date'

describe('formatDate', () => {
  it('formats a date using date-fns patterns', () => {
    const date = new Date(2026, 5, 22)

    expect(formatDate(date, 'EEE dd')).toBe('Mon 22')
  })

  it('falls back to the default format when the format string is empty', () => {
    const date = new Date(2026, 5, 22)

    expect(formatDate(date, '')).toBe('Mon 22')
    expect(formatDate(date, '   ')).toBe('Mon 22')
  })

  it('falls back to the default format for invalid date-fns patterns', () => {
    const date = new Date(2026, 5, 22)

    expect(formatDate(date, 'EEE DD')).toBe('Mon 22')
  })
})

describe('normalizeDateFormat', () => {
  it('returns the default format for empty values', () => {
    expect(normalizeDateFormat()).toBe('EEE dd')
    expect(normalizeDateFormat('')).toBe('EEE dd')
    expect(normalizeDateFormat('   ')).toBe('EEE dd')
  })
})

describe('resolveDate', () => {
  it('normalizes Date values to start of day', () => {
    const date = new Date(2026, 5, 22, 15, 30)

    expect(resolveDate(date).getHours()).toBe(0)
    expect(resolveDate(date).getMinutes()).toBe(0)
  })

  it('parses ISO date strings', () => {
    const resolved = resolveDate('2026-06-22')

    expect(resolved.getFullYear()).toBe(2026)
    expect(resolved.getMonth()).toBe(5)
    expect(resolved.getDate()).toBe(22)
  })
})

describe('splitDateFormat', () => {
  it('splits weekday and day tokens for EEE dd', () => {
    expect(splitDateFormat('EEE dd')).toEqual({
      topFormat: 'EEE',
      bottomFormat: 'dd',
    })
  })

  it('uses the full format on the bottom line for single-token formats', () => {
    expect(splitDateFormat('dd/MM/yyyy')).toEqual({
      topFormat: null,
      bottomFormat: 'dd/MM/yyyy',
    })
  })

  it('falls back to the default format when empty', () => {
    expect(splitDateFormat('')).toEqual({
      topFormat: 'EEE',
      bottomFormat: 'dd',
    })
  })
})

describe('generateDates', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 5, 22, 12, 0, 0))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('generates 60 dates by default', () => {
    expect(generateDates()).toHaveLength(60)
  })

  it('generates the requested number of dates', () => {
    const dates = generateDates(5)

    expect(dates).toHaveLength(5)
    expect(dates[0].dayName).toBe('Mon')
    expect(dates[0].dayNumber).toBe('22')
    expect(dates[4].dayNumber).toBe('26')
  })

  it('returns DateItem objects with date, dayName, and dayNumber', () => {
    const [first] = generateDates(1)

    expect(first.date).toBeInstanceOf(Date)
    expect(typeof first.dayName).toBe('string')
    expect(typeof first.dayNumber).toBe('string')
  })
})
