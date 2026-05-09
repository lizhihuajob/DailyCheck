<template>
  <div class="habit-list">
    <div class="list-header">
      <div class="sort-controls">
        <span class="sort-label">排序:</span>
        <button 
          class="sort-btn" 
          :class="{ active: store.sortType === 'createdAt' }"
          @click="store.setSortType('createdAt')"
        >
          按创建时间
        </button>
        <button 
          class="sort-btn" 
          :class="{ active: store.sortType === 'status' }"
          @click="store.setSortType('status')"
        >
          按打卡状态
        </button>
      </div>
      <div class="progress-info">
        <span class="progress-text">
          今日进度: <strong>{{ store.completedToday }}</strong> / {{ store.totalHabits }}
        </span>
        <div class="progress-bar">
          <div 
            class="progress-fill" 
            :style="{ width: progressPercentage + '%' }"
          ></div>
        </div>
      </div>
    </div>

    <div v-if="store.sortedHabits.length === 0" class="empty-state">
      <div class="empty-icon">📝</div>
      <h3>还没有习惯</h3>
      <p>点击上方按钮添加你的第一个习惯吧！</p>
    </div>

    <div v-else class="cards-container">
      <HabitCard 
        v-for="habit in store.sortedHabits" 
        :key="habit.id"
        :habit="habit"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useHabitsStore } from '../stores/habits'
import type { Habit } from '../types'
import HabitCard from './HabitCard.vue'

const store = useHabitsStore()

const emit = defineEmits<{
  (e: 'delete', habit: Habit): void
}>()

const progressPercentage = computed(() => {
  if (store.totalHabits === 0) return 0
  return Math.round((store.completedToday / store.totalHabits) * 100)
})

function handleDelete(id: string) {
  const habit = store.habits.find(h => h.id === id)
  if (habit) {
    emit('delete', habit)
  }
}
</script>

<style scoped>
.habit-list {
  width: 100%;
}

.list-header {
  background: #ffffff;
  border-radius: 12px;
  padding: 16px 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.sort-controls {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.sort-label {
  font-size: 14px;
  color: #8c8c8c;
}

.sort-btn {
  padding: 6px 16px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  background: #ffffff;
  font-size: 14px;
  color: #595959;
  cursor: pointer;
  transition: all 0.3s ease;
}

.sort-btn:hover {
  border-color: #1890ff;
  color: #1890ff;
}

.sort-btn.active {
  background: #1890ff;
  border-color: #1890ff;
  color: white;
}

.progress-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.progress-text {
  font-size: 14px;
  color: #595959;
}

.progress-text strong {
  color: #1890ff;
  font-size: 16px;
}

.progress-bar {
  height: 8px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #1890ff, #52c41a);
  border-radius: 4px;
  transition: width 0.5s ease;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.empty-state h3 {
  font-size: 18px;
  color: #262626;
  margin: 0 0 8px 0;
}

.empty-state p {
  font-size: 14px;
  color: #8c8c8c;
  margin: 0;
}

.cards-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
}

@media (max-width: 768px) {
  .cards-container {
    grid-template-columns: 1fr;
  }

  .sort-controls {
    flex-wrap: wrap;
  }
}
</style>
