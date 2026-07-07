import { useCallback, useMemo, useState } from 'react'
import {
  HorizontalDatePicker,
  type HorizontalDatePickerColors,
  type HorizontalDatePickerDesign,
} from '../src'
import './demo.css'

const DEFAULT_COLORS: Required<HorizontalDatePickerColors> = {
  primary: '#5565f2',
  background: '#ffffff',
  text: '#64748b',
  selectedText: '#5565f2',
  border: '#5565f2',
  arrowBackground: '#5565f2',
}

const DEFAULT_DESIGN: Required<HorizontalDatePickerDesign> = {
  borderRadius: 50,
  dateCardWidth: 48,
  dateCardHeight: 60,
  gap: 10,
}

function toDateInputValue(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function parseDateInput(value: string) {
  const [year, month, day] = value.split('-').map(Number)

  return new Date(year, month - 1, day)
}

export default function App() {
  const [numberOfDays, setNumberOfDays] = useState(60)
  const [dateFormat, setDateFormat] = useState('EEE dd')
  const [controlled, setControlled] = useState(false)
  const [selectDate, setSelectDate] = useState(toDateInputValue(new Date()))
  const [showArrow, setShowArrow] = useState(true)
  const [isSwipeable, setIsSwipeable] = useState(true)
  const [className, setClassName] = useState('')
  const [useMinDate, setUseMinDate] = useState(false)
  const [useMaxDate, setUseMaxDate] = useState(false)
  const [minDate, setMinDate] = useState(toDateInputValue(new Date()))
  const [maxDate, setMaxDate] = useState(
    toDateInputValue(new Date(new Date().getFullYear(), 11, 31)),
  )
  const [customizeColors, setCustomizeColors] = useState(false)
  const [customizeDesign, setCustomizeDesign] = useState(false)
  const [colors, setColors] = useState(DEFAULT_COLORS)
  const [design, setDesign] = useState(DEFAULT_DESIGN)
  const [lastSelected, setLastSelected] = useState<Date | null>(null)

  const handleDateChange = useCallback((date: Date) => {
    setLastSelected(date)

    if (controlled) {
      setSelectDate(toDateInputValue(date))
    }
  }, [controlled])

  const pickerProps = useMemo(() => ({
    numberOfDays,
    dateFormat,
    showArrow,
    isSwipeable,
    ...(controlled ? { selectDate: parseDateInput(selectDate) } : {}),
    ...(useMinDate ? { minDate: parseDateInput(minDate) } : {}),
    ...(useMaxDate ? { maxDate: parseDateInput(maxDate) } : {}),
    ...(customizeColors ? { colors } : {}),
    ...(customizeDesign ? { design } : {}),
    ...(className ? { className } : {}),
    onDateChange: handleDateChange,
  }), [
    numberOfDays,
    dateFormat,
    controlled,
    selectDate,
    showArrow,
    isSwipeable,
    useMinDate,
    minDate,
    useMaxDate,
    maxDate,
    customizeColors,
    colors,
    customizeDesign,
    design,
    className,
    handleDateChange,
  ])

  const updateColor = (key: keyof HorizontalDatePickerColors, value: string) => {
    setColors((current) => ({ ...current, [key]: value }))
  }

  const updateDesign = (key: keyof HorizontalDatePickerDesign, value: number) => {
    setDesign((current) => ({ ...current, [key]: value }))
  }

  return (
    <div className="demo">
      <header className="demoHeader">
        <h1>HorizontalDatePicker</h1>
      </header>

      <div className="demoLayout">
        <aside className="demoPanel">
          <section>
            <h2>Core</h2>

            <label className="demoField">
              <span>numberOfDays</span>
              <input
                type="number"
                min={1}
                max={365}
                value={numberOfDays}
                onChange={(event) => setNumberOfDays(Number(event.target.value))}
              />
            </label>

            <label className="demoField">
              <span>dateFormat</span>
              <input
                type="text"
                value={dateFormat}
                onChange={(event) => setDateFormat(event.target.value)}
              />
            </label>

            <label className="demoField">
              <span>className</span>
              <input
                type="text"
                value={className}
                placeholder="optional"
                onChange={(event) => setClassName(event.target.value)}
              />
            </label>
          </section>

          <section>
            <h2>Selection</h2>

            <label className="demoCheckbox">
              <input
                type="checkbox"
                checked={controlled}
                onChange={(event) => setControlled(event.target.checked)}
              />
              Controlled (selectDate)
            </label>

            {controlled && (
              <label className="demoField">
                <span>selectDate</span>
                <input
                  type="date"
                  value={selectDate}
                  onChange={(event) => setSelectDate(event.target.value)}
                />
              </label>
            )}

            <p className="demoHint">
              onDateChange:{' '}
              {lastSelected ? lastSelected.toLocaleString() : '—'}
            </p>
          </section>

          <section>
            <h2>Behavior</h2>

            <label className="demoCheckbox">
              <input
                type="checkbox"
                checked={showArrow}
                onChange={(event) => setShowArrow(event.target.checked)}
              />
              showArrow
            </label>

            <label className="demoCheckbox">
              <input
                type="checkbox"
                checked={isSwipeable}
                onChange={(event) => setIsSwipeable(event.target.checked)}
              />
              isSwipeable
            </label>
          </section>

          <section>
            <h2>Date range</h2>

            <label className="demoCheckbox">
              <input
                type="checkbox"
                checked={useMinDate}
                onChange={(event) => setUseMinDate(event.target.checked)}
              />
              minDate
            </label>

            {useMinDate && (
              <label className="demoField">
                <span>minDate</span>
                <input
                  type="date"
                  value={minDate}
                  onChange={(event) => setMinDate(event.target.value)}
                />
              </label>
            )}

            <label className="demoCheckbox">
              <input
                type="checkbox"
                checked={useMaxDate}
                onChange={(event) => setUseMaxDate(event.target.checked)}
              />
              maxDate
            </label>

            {useMaxDate && (
              <label className="demoField">
                <span>maxDate</span>
                <input
                  type="date"
                  value={maxDate}
                  onChange={(event) => setMaxDate(event.target.value)}
                />
              </label>
            )}
          </section>

          <section>
            <h2>colors</h2>

            <label className="demoCheckbox">
              <input
                type="checkbox"
                checked={customizeColors}
                onChange={(event) => setCustomizeColors(event.target.checked)}
              />
              Enable custom colors
            </label>

            {customizeColors && (
              <div className="demoColorGrid">
                {(Object.keys(DEFAULT_COLORS) as Array<keyof HorizontalDatePickerColors>).map(
                  (key) => (
                    <label key={key} className="demoColorField">
                      <span>{key}</span>
                      <input
                        type="color"
                        value={colors[key]}
                        onChange={(event) => updateColor(key, event.target.value)}
                      />
                    </label>
                  ),
                )}
              </div>
            )}
          </section>

          <section>
            <h2>design</h2>

            <label className="demoCheckbox">
              <input
                type="checkbox"
                checked={customizeDesign}
                onChange={(event) => setCustomizeDesign(event.target.checked)}
              />
              Enable custom design
            </label>

            {customizeDesign && (
              <>
                {(Object.keys(DEFAULT_DESIGN) as Array<keyof HorizontalDatePickerDesign>).map(
                  (key) => (
                    <label key={key} className="demoField">
                      <span>{key}</span>
                      <input
                        type="number"
                        min={0}
                        value={design[key]}
                        onChange={(event) => updateDesign(key, Number(event.target.value))}
                      />
                    </label>
                  ),
                )}
              </>
            )}
          </section>
        </aside>

        <main className="demoPreview">
          <div className="demoPreviewCard">
            <HorizontalDatePicker {...pickerProps} />
          </div>

          <pre className="demoCode">{JSON.stringify({
            numberOfDays,
            dateFormat,
            ...(controlled ? { selectDate } : {}),
            showArrow,
            isSwipeable,
            ...(useMinDate ? { minDate } : {}),
            ...(useMaxDate ? { maxDate } : {}),
            ...(customizeColors ? { colors } : {}),
            ...(customizeDesign ? { design } : {}),
            ...(className ? { className } : {}),
            onDateChange: 'fn',
          }, null, 2)}</pre>
        </main>
      </div>
    </div>
  )
}
