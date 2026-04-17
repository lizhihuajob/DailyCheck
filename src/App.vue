<template>
  <div class="app">
    <header class="app-header">
      <div class="header-content">
        <div class="logo">
          <span class="logo-icon">✨</span>
          <h1 class="logo-title">习惯打卡小工具</h1>
        </div>
        <button class="add-btn" @click="showAddModal = true">
          <span class="add-icon">+</span>
          新增习惯
        </button>
      </div>
    </header>

    <main class="app-main">
      <div class="container">
        <HabitList @delete="handleDeleteRequest" />
      </div>
    </main>

    <AddHabitModal
      v-model:visible="showAddModal"
      @submit="handleAddHabit"
    />

    <DeleteConfirmModal
      v-model:visible="showDeleteModal"
      :habit-name="deleteHabitName"
      :habit-id="deleteHabitId"
      @confirm="handleDeleteConfirm"
    />

    <footer class="app-footer">
      <p>数据保存在浏览器本地，请定期备份重要数据</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useHabitsStore } from './stores/habits'
import type { AddHabitForm, Habit } from './types'
import HabitList from './components/HabitList.vue'
import AddHabitModal from './components/AddHabitModal.vue'
import DeleteConfirmModal from './components/DeleteConfirmModal.vue'

const store = useHabitsStore()

const showAddModal = ref(false)
const showDeleteModal = ref(false)
const deleteHabitName = ref('')
const deleteHabitId = ref('')

onMounted(() => {
  store.loadHabits()
})

function handleAddHabit(form: AddHabitForm) {
  store.addHabit(form)
}

function handleDeleteRequest(habit: Habit) {
  deleteHabitName.value = habit.name
  deleteHabitId.value = habit.id
  showDeleteModal.value = true
}

function handleDeleteConfirm(id: string) {
  store.deleteHabit(id)
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%);
}

.app-header {
  background: #ffffff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  font-size: 32px;
}

.logo-title {
  font-size: 24px;
  font-weight: 700;
  color: #262626;
  margin: 0;
  background: linear-gradient(135deg, #1890ff, #52c41a);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.add-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #1890ff, #096dd9);
  color: white;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(24, 144, 255, 0.3);
}

.add-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(24, 144, 255, 0.4);
}

.add-btn:active {
  transform: translateY(0);
}

.add-icon {
  font-size: 20px;
  font-weight: bold;
}

.app-main {
  flex: 1;
  padding: 24px 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.app-footer {
  text-align: center;
  padding: 20px;
  color: #8c8c8c;
  font-size: 13px;
}

.app-footer p {
  margin: 0;
}

@media (max-width: 768px) {
  .header-content {
    padding: 12px 16px;
  }

  .logo-title {
    font-size: 20px;
  }

  .logo-icon {
    font-size: 28px;
  }

  .add-btn {
    padding: 10px 16px;
    font-size: 14px;
  }

  .container {
    padding: 0 16px;
  }

  .app-main {
    padding: 16px 0;
  }
}

@media (max-width: 480px) {
  .header-content {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .logo {
    justify-content: center;
  }

  .add-btn {
    justify-content: center;
    width: 100%;
  }
}
</style>
