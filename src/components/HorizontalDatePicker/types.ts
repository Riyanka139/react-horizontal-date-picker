export interface HorizontalDatePickerDesign {
  borderRadius?: number
  dateCardWidth?: number
  dateCardHeight?: number
  gap?: number
}

export interface HorizontalDatePickerColors {
  primary?: string
  background?: string
  text?: string
  selectedText?: string
  border?: string
  arrowBackground?: string
}

export interface HorizontalDatePickerProps {
  numberOfDays?: number
  dateFormat?: string
  selectDate?: Date | string
  onDateChange?: (date: Date) => void
  showArrow?: boolean
  isSwipeable?: boolean
  colors?: HorizontalDatePickerColors
  design?: HorizontalDatePickerDesign
  minDate?: Date
  maxDate?: Date
  className?: string
}
