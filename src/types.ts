import type { HTMLAttributes, JSXElementConstructor, ReactElement, SVGAttributes } from 'react'

export type Activity = {
  date: string
  count: number
  level: number
}

export type Levels = {
  minLevel: number
  maxLevel: number
}

export type Week = (Activity | undefined)[]
export type DayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 // 0 = Sunday, 1 = Monday etc.
export type DayName = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'

export type WeekdayLabels = {
  byDayIndex: (index: DayIndex) => boolean
  shouldShow: boolean
}

export type Labels = Partial<{
  months: string[]
  weekdays: string[]
  totalCount: string
  legend: Partial<{
    less: string
    more: string
  }>
}>

export type Color = string

export type Theme = {
  light: Color[]
  dark: Color[]
}

// Require that at least one color scheme is passed.
export type ThemeInput =
  | {
      light: Color[]
      dark?: Color[]
    }
  | {
      light?: Color[]
      dark: Color[]
    }

export type ColorScheme = 'light' | 'dark'

export type BlockElement = ReactElement<
  SVGAttributes<SVGRectElement> & HTMLAttributes<SVGRectElement>,
  JSXElementConstructor<SVGRectElement>
>
