export interface Habit {
  id: string
  name: string
  icon: string
  reminderTime: string | null
  createdAt: string
  checkDates: string[]
  currentStreak: number
  maxStreak: number
}

export interface AddHabitForm {
  name: string
  icon: string
  reminderTime: string | null
}

export type SortType = 'createdAt' | 'status'
