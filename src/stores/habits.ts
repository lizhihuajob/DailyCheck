import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Habit, AddHabitForm, SortType } from '../types'
import { getHabitsFromStorage, saveHabitsToStorage, getTodayString, getPreviousDay, formatDate } from '../utils/storage'

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

function calculateStreak(checkDates: string[]): { current: number; max: number } {
  if (checkDates.length === 0) {
    return { current: 0, max: 0 }
  }

  const sortedDates = [...checkDates].sort()
  const today = getTodayString()
  const yesterday = getPreviousDay(today)

  let currentStreak = 0
  let maxStreak = 0
  let tempStreak = 1

  for (let i = 1; i < sortedDates.length; i++) {
    const prevDate = sortedDates[i - 1]
    const currDate = sortedDates[i]
    const expectedDate = formatDate(new Date(new Date(prevDate).getTime() + 24 * 60 * 60 * 1000))

    if (currDate === expectedDate) {
      tempStreak++
    } else {
      if (tempStreak > maxStreak) {
        maxStreak = tempStreak
      }
      tempStreak = 1
    }
  }

  if (tempStreak > maxStreak) {
    maxStreak = tempStreak
  }

  const lastDate = sortedDates[sortedDates.length - 1]
  if (lastDate === today || lastDate === yesterday) {
    let streakFromEnd = 1
    for (let i = sortedDates.length - 2; i >= 0; i--) {
      const expectedPrev = getPreviousDay(sortedDates[i + 1])
      if (sortedDates[i] === expectedPrev) {
        streakFromEnd++
      } else {
        break
      }
    }
    
    if (lastDate === today) {
      currentStreak = streakFromEnd
    } else {
      currentStreak = streakFromEnd
    }
  } else {
    currentStreak = 0
  }

  return { current: currentStreak, max: maxStreak }
}

export const useHabitsStore = defineStore('habits', () => {
  const habits = ref<Habit[]>([])
  const sortType = ref<SortType>('createdAt')

  const today = computed(() => getTodayString())

  const sortedHabits = computed(() => {
    const habitsCopy = [...habits.value]
    
    if (sortType.value === 'createdAt') {
      return habitsCopy.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    } else {
      return habitsCopy.sort((a, b) => {
        const aChecked = a.checkDates.includes(today.value)
        const bChecked = b.checkDates.includes(today.value)
        
        if (aChecked === bChecked) {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        }
        return aChecked ? 1 : -1
      })
    }
  })

  const completedToday = computed(() => 
    habits.value.filter(h => h.checkDates.includes(today.value)).length
  )

  const uncompletedToday = computed(() => 
    habits.value.filter(h => !h.checkDates.includes(today.value)).length
  )

  const totalHabits = computed(() => habits.value.length)

  function loadHabits() {
    habits.value = getHabitsFromStorage()
  }

  function saveHabits() {
    saveHabitsToStorage(habits.value)
  }

  function addHabit(form: AddHabitForm) {
    const newHabit: Habit = {
      id: generateId(),
      name: form.name,
      icon: form.icon || '📝',
      reminderTime: form.reminderTime,
      createdAt: new Date().toISOString(),
      checkDates: [],
      currentStreak: 0,
      maxStreak: 0
    }

    habits.value.push(newHabit)
    saveHabits()
  }

  function deleteHabit(id: string) {
    const index = habits.value.findIndex(h => h.id === id)
    if (index !== -1) {
      habits.value.splice(index, 1)
      saveHabits()
    }
  }

  function toggleCheck(id: string) {
    const habit = habits.value.find(h => h.id === id)
    if (!habit) return

    const todayDate = today.value
    const isChecked = habit.checkDates.includes(todayDate)

    if (isChecked) {
      habit.checkDates = habit.checkDates.filter(d => d !== todayDate)
    } else {
      habit.checkDates.push(todayDate)
    }

    const streak = calculateStreak(habit.checkDates)
    habit.currentStreak = streak.current
    habit.maxStreak = Math.max(habit.maxStreak, streak.max)

    saveHabits()
  }

  function isCheckedToday(habit: Habit): boolean {
    return habit.checkDates.includes(today.value)
  }

  function setSortType(type: SortType) {
    sortType.value = type
  }

  function checkAllToday(): number {
    const todayDate = today.value
    let count = 0

    habits.value.forEach(habit => {
      if (!habit.checkDates.includes(todayDate)) {
        habit.checkDates.push(todayDate)
        const streak = calculateStreak(habit.checkDates)
        habit.currentStreak = streak.current
        habit.maxStreak = Math.max(habit.maxStreak, streak.max)
        count++
      }
    })

    if (count > 0) {
      saveHabits()
    }

    return count
  }

  return {
    habits,
    sortType,
    sortedHabits,
    completedToday,
    uncompletedToday,
    totalHabits,
    loadHabits,
    addHabit,
    deleteHabit,
    toggleCheck,
    isCheckedToday,
    setSortType,
    checkAllToday
  }
})
