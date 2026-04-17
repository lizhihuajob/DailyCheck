<template>
  <Teleport to="body">
    <div v-if="visible" class="modal-overlay" @click.self="handleCancel">
      <div class="modal-content">
        <div class="modal-header">
          <h2>新增习惯</h2>
          <button class="close-btn" @click="handleCancel">×</button>
        </div>

        <form @submit.prevent="handleSubmit" class="habit-form">
          <div class="form-group">
            <label for="habit-name" class="form-label">
              习惯名称 <span class="required">*</span>
            </label>
            <input
              id="habit-name"
              v-model="form.name"
              type="text"
              class="form-input"
              :class="{ error: errors.name }"
              placeholder="请输入习惯名称（如：跑步、阅读）"
              maxlength="20"
              autocomplete="off"
            />
            <div v-if="errors.name" class="form-error">{{ errors.name }}</div>
            <div class="char-count">{{ form.name.length }} / 20</div>
          </div>

          <div class="form-group">
            <label class="form-label">选择图标</label>
            <div class="icon-selector">
              <button
                v-for="icon in availableIcons"
                :key="icon"
                type="button"
                class="icon-btn"
                :class="{ selected: form.icon === icon }"
                @click="form.icon = icon"
              >
                {{ icon }}
              </button>
            </div>
          </div>

          <div class="form-group">
            <label for="reminder-time" class="form-label">
              提醒时间 <span class="optional">（可选）</span>
            </label>
            <input
              id="reminder-time"
              v-model="form.reminderTime"
              type="time"
              class="form-input"
            />
          </div>

          <div class="form-actions">
            <button type="button" class="cancel-btn" @click="handleCancel">
              取消
            </button>
            <button type="submit" class="submit-btn">
              添加习惯
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import type { AddHabitForm } from '../types'

interface Props {
  visible: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'update:visible', visible: boolean): void
  (e: 'submit', form: AddHabitForm): void
}>()

const availableIcons = [
  '📝', '📚', '🏃', '🧘', '💪', '🍎',
  '💧', '🎯', '🎨', '🎵', '✈️', '💰',
  '🌱', '☀️', '🌙', '💤', '🔥', '✨'
]

const form = reactive<AddHabitForm>({
  name: '',
  icon: '📝',
  reminderTime: null
})

const errors = reactive<{ name: string | null }>({
  name: null
})

watch(() => props.visible, (newVal) => {
  if (!newVal) {
    resetForm()
  }
})

function resetForm() {
  form.name = ''
  form.icon = '📝'
  form.reminderTime = null
  errors.name = null
}

function validate(): boolean {
  errors.name = null

  if (!form.name.trim()) {
    errors.name = '请输入习惯名称'
    return false
  }

  if (form.name.trim().length < 1) {
    errors.name = '习惯名称至少需要1个字符'
    return false
  }

  if (form.name.trim().length > 20) {
    errors.name = '习惯名称不能超过20个字符'
    return false
  }

  return true
}

function handleSubmit() {
  if (!validate()) return

  emit('submit', {
    name: form.name.trim(),
    icon: form.icon,
    reminderTime: form.reminderTime || null
  })

  closeModal()
}

function handleCancel() {
  closeModal()
}

function closeModal() {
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
  z-index: 1000;
  padding: 20px;
  animation: fadeIn 0.2s ease;
}

.modal-content {
  background: #ffffff;
  border-radius: 16px;
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  animation: slideUp 0.3s ease;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #f0f0f0;
}

.modal-header h2 {
  font-size: 20px;
  font-weight: 600;
  color: #262626;
  margin: 0;
}

.close-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: #f5f5f5;
  border-radius: 8px;
  font-size: 20px;
  color: #8c8c8c;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: #ff4d4f;
  color: white;
}

.habit-form {
  padding: 24px;
}

.form-group {
  margin-bottom: 24px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #262626;
  margin-bottom: 8px;
}

.required {
  color: #ff4d4f;
}

.optional {
  color: #8c8c8c;
  font-weight: 400;
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  font-size: 15px;
  color: #262626;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #1890ff;
  box-shadow: 0 0 0 3px rgba(24, 144, 255, 0.1);
}

.form-input.error {
  border-color: #ff4d4f;
}

.form-input.error:focus {
  box-shadow: 0 0 0 3px rgba(255, 77, 79, 0.1);
}

.form-error {
  font-size: 12px;
  color: #ff4d4f;
  margin-top: 4px;
}

.char-count {
  font-size: 12px;
  color: #8c8c8c;
  text-align: right;
  margin-top: 4px;
}

.icon-selector {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
}

.icon-btn {
  width: 100%;
  aspect-ratio: 1;
  border: 2px solid #e8e8e8;
  border-radius: 10px;
  background: #ffffff;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-btn:hover {
  border-color: #1890ff;
  transform: scale(1.05);
}

.icon-btn.selected {
  border-color: #1890ff;
  background: #e6f7ff;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 32px;
}

.cancel-btn,
.submit-btn {
  flex: 1;
  padding: 14px 24px;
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

.submit-btn {
  border: none;
  background: linear-gradient(135deg, #1890ff, #096dd9);
  color: white;
}

.submit-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(24, 144, 255, 0.4);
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
  .modal-overlay {
    padding: 10px;
  }

  .modal-header {
    padding: 16px 20px;
  }

  .habit-form {
    padding: 20px;
  }

  .icon-selector {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
