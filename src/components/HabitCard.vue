<template>
  <div class="habit-card" :class="{ 'is-completed': isChecked }">
    <div class="habit-header">
      <div class="habit-icon">{{ habit.icon }}</div>
      <div class="habit-info">
        <h3 class="habit-name">{{ habit.name }}</h3>
        <div class="habit-streak">
          <span class="streak-label">连续打卡</span>
          <span class="streak-count">{{ habit.currentStreak }}</span>
          <span class="streak-day">天</span>
          <span v-if="habit.maxStreak > habit.currentStreak" class="max-streak">
            (历史最高: {{ habit.maxStreak }})
          </span>
        </div>
      </div>
      <button class="delete-btn" @click="handleDelete" title="删除习惯">
        🗑️
      </button>
    </div>

    <div class="habit-actions">
      <button 
        class="check-btn" 
        :class="{ 'is-checked': isChecked }"
        @click="handleCheck"
      >
        <span v-if="isChecked" class="check-icon">✓</span>
        <span class="check-text">{{ isChecked ? '已完成' : '打卡' }}</span>
      </button>
      
      <button 
        v-if="isChecked" 
        class="undo-btn"
        @click="handleUndo"
      >
        撤销
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Habit } from '../types'
import { computed } from 'vue'
import { useHabitsStore } from '../stores/habits'

interface Props {
  habit: Habit
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'delete', id: string): void
}>()

const store = useHabitsStore()

const isChecked = computed(() => store.isCheckedToday(props.habit))

function handleCheck() {
  if (!isChecked.value) {
    store.toggleCheck(props.habit.id)
  }
}

function handleUndo() {
  if (isChecked.value) {
    store.toggleCheck(props.habit.id)
  }
}

function handleDelete() {
  emit('delete', props.habit.id)
}
</script>

<style scoped>
.habit-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 2px solid #e8e8e8;
  transition: all 0.3s ease;
}

.habit-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.habit-card.is-completed {
  border-color: #52c41a;
  background: linear-gradient(135deg, #f6ffed 0%, #ffffff 100%);
}

.habit-header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
}

.habit-icon {
  font-size: 32px;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  border-radius: 10px;
  flex-shrink: 0;
}

.habit-info {
  flex: 1;
  min-width: 0;
}

.habit-name {
  font-size: 18px;
  font-weight: 600;
  color: #262626;
  margin: 0 0 6px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.habit-streak {
  font-size: 14px;
  color: #8c8c8c;
}

.streak-count {
  color: #1890ff;
  font-weight: 600;
  font-size: 16px;
}

.max-streak {
  color: #fa8c16;
  font-size: 12px;
  margin-left: 4px;
}

.habit-actions {
  display: flex;
  gap: 10px;
  align-items: center;
}

.check-btn {
  flex: 1;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #1890ff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.check-btn:hover:not(.is-checked) {
  background: #40a9ff;
}

.check-btn.is-checked {
  background: #52c41a;
}

.check-icon {
  font-size: 18px;
  font-weight: bold;
}

.undo-btn {
  padding: 12px 16px;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #ffffff;
  color: #595959;
}

.undo-btn:hover {
  border-color: #ff4d4f;
  color: #ff4d4f;
}

.delete-btn {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  opacity: 0.6;
  transition: all 0.3s ease;
  padding: 4px;
  border-radius: 4px;
}

.delete-btn:hover {
  opacity: 1;
  background: #fff1f0;
}
</style>
