import { isSameDay, isBefore, isAfter, startOfDay } from 'date-fns'
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import {
  formatDate,
  generateDates,
  resolveDate,
  splitDateFormat,
  type DateItem,
} from '../../utils/date'
import type {
  HorizontalDatePickerColors,
  HorizontalDatePickerDesign,
  HorizontalDatePickerProps,
} from './types'
import styles from './styles.module.css'

function buildColorStyles(colors?: HorizontalDatePickerColors): CSSProperties {
  if (!colors) {
    return {}
  }

  return {
    ...(colors.primary && { '--hdp-primary': colors.primary }),
    ...(colors.background && { '--hdp-background': colors.background }),
    ...(colors.text && { '--hdp-text': colors.text }),
    ...(colors.selectedText && { '--hdp-selected-text': colors.selectedText }),
    ...(colors.border && { '--hdp-border': colors.border }),
    ...(colors.arrowBackground && { '--hdp-arrow-background': colors.arrowBackground }),
  } as CSSProperties
}

function buildDesignStyles(design?: HorizontalDatePickerDesign): CSSProperties {
  if (!design) {
    return {}
  }

  return {
    ...(design.borderRadius !== undefined && {
      '--hdp-border-radius': `${design.borderRadius}px`,
    }),
    ...(design.dateCardWidth !== undefined && {
      '--hdp-date-card-width': `${design.dateCardWidth}px`,
    }),
    ...(design.dateCardHeight !== undefined && {
      '--hdp-date-card-height': `${design.dateCardHeight}px`,
    }),
    ...(design.gap !== undefined && { '--hdp-gap': `${design.gap}px` }),
  } as CSSProperties
}

function ChevronLeftIcon() {
  return (
    <svg
      className={styles.arrowIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 18l-6-6 6-6" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg
      className={styles.arrowIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 18l6-6-6-6" />
    </svg>
  )
}

export function HorizontalDatePicker({
  numberOfDays = 60,
  dateFormat = 'EEE dd',
  selectDate,
  onDateChange,
  showArrow = true,
  isSwipeable = true,
  colors,
  design,
  minDate,
  maxDate,
  className,
}: HorizontalDatePickerProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const isControlled = selectDate !== undefined

  const [internalSelectedDate, setInternalSelectedDate] = useState(() =>
    startOfDay(new Date()),
  )
  const dates = useMemo(
    () => generateDates(numberOfDays),
    [numberOfDays],
  )
  const dateDisplayFormats = useMemo(
    () => splitDateFormat(dateFormat),
    [dateFormat],
  )

  const monthGroups = useMemo(() => {
    const groups: Array<{
      key: string
      monthLabel: string
      items: Array<DateItem & { index: number }>
    }> = []

    dates.forEach((item, index) => {
      const key = `${item.date.getFullYear()}-${item.date.getMonth()}`
      const monthLabel = formatDate(item.date, 'MMMM')
      const lastGroup = groups[groups.length - 1]

      if (!lastGroup || lastGroup.key !== key) {
        groups.push({
          key,
          monthLabel,
          items: [{ ...item, index }],
        })
        return
      }

      lastGroup.items.push({ ...item, index })
    })

    return groups
  }, [dates])

  const activeDate = isControlled
    ? resolveDate(selectDate)
    : internalSelectedDate

  const handleDateSelect = (date: Date) => {
    const normalizedDate = startOfDay(date)

    if (!isControlled) {
      setInternalSelectedDate(normalizedDate)
    }

    onDateChange?.(normalizedDate)
  }

  const scrollDates = useCallback((direction: 'left' | 'right') => {
    const container = scrollContainerRef.current
    if (!container) {
      return
    }

    const firstCard = container.querySelector<HTMLElement>('[data-date-index]')
    const cardWidth = firstCard?.offsetWidth ?? 52
    const containerStyles = getComputedStyle(container)
    const gap =
      Number.parseFloat(containerStyles.columnGap || containerStyles.gap || '8') || 8
    const scrollStep = (cardWidth + gap) * 4

    container.scrollBy({
      left: direction === 'left' ? -scrollStep : scrollStep,
      behavior: 'smooth',
    })
  }, [])

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container || isSwipeable) {
      return
    }

    const blockHorizontalTouch = (event: TouchEvent) => {
      if (event.touches.length !== 1 || !touchStartRef.current) {
        return
      }

      const touch = event.touches[0]
      const deltaX = Math.abs(touch.clientX - touchStartRef.current.x)
      const deltaY = Math.abs(touch.clientY - touchStartRef.current.y)

      if (deltaX > deltaY) {
        event.preventDefault()
      }
    }

    const handleTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0]
      touchStartRef.current = { x: touch.clientX, y: touch.clientY }
    }

    const handleTouchEnd = () => {
      touchStartRef.current = null
    }

    container.addEventListener('touchstart', handleTouchStart, { passive: true })
    container.addEventListener('touchmove', blockHorizontalTouch, { passive: false })
    container.addEventListener('touchend', handleTouchEnd, { passive: true })
    container.addEventListener('touchcancel', handleTouchEnd, { passive: true })

    return () => {
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchmove', blockHorizontalTouch)
      container.removeEventListener('touchend', handleTouchEnd)
      container.removeEventListener('touchcancel', handleTouchEnd)
    }
  }, [isSwipeable])

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) {
      return
    }

    const selectedOption = container.querySelector<HTMLElement>('[aria-selected="true"]')
    selectedOption?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }, [activeDate, dates])

  const isDateDisabled = (date: Date) => {
    if (minDate && isBefore(date, startOfDay(minDate))) {
      return true
    }

    if (maxDate && isAfter(date, startOfDay(maxDate))) {
      return true
    }

    return false
  }

  const rootClassName = [styles.root, className].filter(Boolean).join(' ')
  const customStyles = useMemo(
    () => ({ ...buildColorStyles(colors), ...buildDesignStyles(design) }),
    [colors, design],
  )
  const scrollContainerClassName = [
    styles.scrollContainer,
    isSwipeable ? styles.scrollContainerSwipeable : styles.scrollContainerNotSwipeable,
  ].join(' ')

  return (
    <div className={rootClassName} style={customStyles}>
      <div className={styles.navigation}>
        {showArrow && (
          <button
            type="button"
            className={styles.arrowButton}
            aria-label="Scroll to previous dates"
            onClick={() => scrollDates('left')}
          >
            <ChevronLeftIcon />
          </button>
        )}

        <div
          ref={scrollContainerRef}
          className={scrollContainerClassName}
          role="listbox"
          aria-label="Select a date"
        >
          {monthGroups.map((group) => (
            <div key={group.key} className={styles.monthContainer}>
              <p className={`${styles.monthLabel} ${styles.monthLabelSticky}`}>
                {group.monthLabel}
              </p>
              <div className={styles.daysContainer}>
                {group.items.map(({ date, index }) => {
                  const isSelected = isSameDay(date, activeDate)
                  const isDisabled = isDateDisabled(date)
                  const topLabel = dateDisplayFormats.topFormat
                    ? formatDate(date, dateDisplayFormats.topFormat)
                    : null
                  const bottomLabel = dateDisplayFormats.bottomFormat
                    ? formatDate(date, dateDisplayFormats.bottomFormat)
                    : formatDate(date, dateFormat)
                  const ariaLabel = formatDate(date, dateFormat)

                  const cardClassName = [
                    styles.dateCard,
                    isSelected && styles.dateCardActive,
                    isDisabled && styles.dateCardDisabled,
                  ]
                    .filter(Boolean)
                    .join(' ')

                  return (
                    <button
                      key={date.toISOString()}
                      type="button"
                      role="option"
                      data-date-index={index}
                      className={cardClassName}
                      aria-label={ariaLabel}
                      aria-selected={isSelected}
                      aria-disabled={isDisabled}
                      disabled={isDisabled}
                      onClick={() => handleDateSelect(date)}
                    >
                      {topLabel && <span className={styles.dayName}>{topLabel}</span>}
                      <span className={styles.dayNumber}>{bottomLabel}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {showArrow && (
          <button
            type="button"
            className={styles.arrowButton}
            aria-label="Scroll to next dates"
            onClick={() => scrollDates('right')}
          >
            <ChevronRightIcon />
          </button>
        )}
      </div>
    </div>
  )
}

export type {
  HorizontalDatePickerColors,
  HorizontalDatePickerDesign,
  HorizontalDatePickerProps,
} from './types'
