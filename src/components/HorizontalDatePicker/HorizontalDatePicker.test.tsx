import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { HorizontalDatePicker } from './index'

describe('HorizontalDatePicker', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 5, 22, 12, 0, 0))
  })

  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  it('renders the month label and date options', () => {
    render(<HorizontalDatePicker numberOfDays={5} />)

    expect(screen.getByText('June')).toBeInTheDocument()
    expect(screen.getAllByRole('option')).toHaveLength(5)
  })

  it('renders day name and number for each date card', () => {
    render(<HorizontalDatePicker numberOfDays={3} />)

    const selectedOption = screen.getByRole('option', { selected: true })

    expect(within(selectedOption).getByText('Mon')).toBeDefined()
    expect(within(selectedOption).getByText('22')).toBeDefined()
  })

  it('updates visible date labels when dateFormat changes', () => {
    render(<HorizontalDatePicker numberOfDays={3} dateFormat="EEEE d" />)

    const selectedOption = screen.getByRole('option', { selected: true })

    expect(within(selectedOption).getByText('Monday')).toBeDefined()
    expect(within(selectedOption).getByText('22')).toBeDefined()
  })

  it('does not crash when dateFormat is empty or invalid', () => {
    const { rerender } = render(<HorizontalDatePicker numberOfDays={3} dateFormat="" />)

    expect(screen.getAllByRole('option')).toHaveLength(3)

    rerender(<HorizontalDatePicker numberOfDays={3} dateFormat="EEE DD" />)

    expect(screen.getAllByRole('option')).toHaveLength(3)
    expect(screen.getByRole('option', { selected: true })).toHaveAttribute('aria-label', 'Mon 22')
  })

  it('calls onDateChange when a date is selected', () => {
    const onDateChange = vi.fn()

    render(
      <HorizontalDatePicker
        numberOfDays={5}
        onDateChange={onDateChange}
      />,
    )

    const options = screen.getAllByRole('option')
    const wednesday = options.find((option) => option.getAttribute('aria-label') === 'Wed 24')

    expect(wednesday).toBeDefined()
    fireEvent.click(wednesday!)

    expect(onDateChange).toHaveBeenCalledTimes(1)
    expect(onDateChange.mock.calls[0][0].getDate()).toBe(24)
  })

  it('respects controlled selectDate prop', () => {
    render(
      <HorizontalDatePicker
        numberOfDays={5}
        selectDate={new Date(2026, 5, 24)}
      />,
    )

    const selected = screen.getAllByRole('option').find(
      (option) => option.getAttribute('aria-label') === 'Wed 24',
    )

    expect(selected).toHaveAttribute('aria-selected', 'true')
  })

  it('hides arrow buttons when showArrow is false', () => {
    render(<HorizontalDatePicker numberOfDays={5} showArrow={false} />)

    expect(screen.queryAllByLabelText('Scroll to previous dates')).toHaveLength(0)
    expect(screen.queryAllByLabelText('Scroll to next dates')).toHaveLength(0)
  })

  it('applies custom colors via CSS variables', () => {
    const { container } = render(
      <HorizontalDatePicker
        numberOfDays={3}
        colors={{
          primary: '#5565F2',
          background: '#ffffff',
        }}
      />,
    )

    const root = container.firstElementChild as HTMLElement

    expect(root.style.getPropertyValue('--hdp-primary')).toBe('#5565F2')
    expect(root.style.getPropertyValue('--hdp-background')).toBe('#ffffff')
  })

  it('applies custom design via CSS variables', () => {
    const { container } = render(
      <HorizontalDatePicker
        numberOfDays={3}
        design={{
          borderRadius: 20,
          dateCardWidth: 80,
        }}
      />,
    )

    const root = container.firstElementChild as HTMLElement

    expect(root.style.getPropertyValue('--hdp-border-radius')).toBe('20px')
    expect(root.style.getPropertyValue('--hdp-date-card-width')).toBe('80px')
  })
})
