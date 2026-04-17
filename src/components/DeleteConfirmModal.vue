<template>
  <Teleport to="body">
    <div v-if="visible" class="modal-overlay" @click.self="handleCancel">
      <div class="modal-content">
        <div class="modal-icon">🗑️</div>
        <h3 class="modal-title">确认删除</h3>
        <p class="modal-message">
          确定要删除习惯 "<span class="habit-name">{{ habitName }}</span>" 吗？
        </p>
        <p class="modal-warning">
          此操作将永久删除该习惯的所有记录，且无法恢复。
        </p>
        <div class="modal-actions">
          <button class="cancel-btn" @click="handleCancel">
            取消
          </button>
          <button class="confirm-btn" @click="handleConfirm">
            确认删除
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
interface Props {
  visible: boolean
  habitName: string
  habitId: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'update:visible', visible: boolean): void
  (e: 'confirm', id: string): void
}>()

function handleCancel() {
  emit('update:visible', false)
}

function handleConfirm() {
  emit('confirm', props.habitId)
  emit('update:visible', false)
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1001;
  padding: 20px;
  animation: fadeIn 0.2s ease;
}

.modal-content {
  background: #ffffff;
  border-radius: 16px;
  width: 100%;
  max-width: 400px;
  padding: 32px;
  text-align: center;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  animation: slideUp 0.3s ease;
}

.modal-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.modal-title {
  font-size: 20px;
  font-weight: 600;
  color: #262626;
  margin: 0 0 12px 0;
}

.modal-message {
  font-size: 14px;
  color: #595959;
  margin: 0 0 8px 0;
  line-height: 1.6;
}

.habit-name {
  color: #ff4d4f;
  font-weight: 600;
}

.modal-warning {
  font-size: 13px;
  color: #fa8c16;
  margin: 0 0 24px 0;
  padding: 8px 12px;
  background: #fffbe6;
  border-radius: 6px;
}

.modal-actions {
  display: flex;
  gap: 12px;
}

.cancel-btn,
.confirm-btn {
  flex: 1;
  padding: 12px 24px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cancel-btn {
  border: 1px solid #d9d9d9;
  background: #ffffff;
  color: #595959;
}

.cancel-btn:hover {
  border-color: #1890ff;
  color: #1890ff;
}

.confirm-btn {
  border: none;
  background: #ff4d4f;
  color: white;
}

.confirm-btn:hover {
  background: #ff7875;
  transform: translateY(-1px);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 480px) {
  .modal-content {
    padding: 24px;
  }
}
</style>
