<template>
  <div class="error-toast" v-if="show">
    <div class="toast-content">
      <div class="toast-icon">⚠️</div>
      <div class="toast-message">{{ message }}</div>
      <button class="toast-close" @click="close">✕</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed, onMounted } from 'vue'
const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  message: {
    type: String,
    default: '发生错误，请重试'
  }
})

const show = ref(props.show)
const message = ref(props.message)

const close = () => {
  show.value = false
}

watch(() => props.show, (newVal) => {
  show.value = newVal
})

watch(() => props.message, (newVal) => {
  message.value = newVal
})
</script>

<style scoped>
.error-toast {
  position: fixed;
  top: 20px;
  right: 20px;
  background-color: #fff;
  border: 1px solid var(--sa-border);
  border-radius: var(--sa-radius-sm);
  box-shadow: var(--sa-shadow);
  padding: 16px;
  display: flex;
  align-items: center;
  z-index: 9998;
  min-width: 300px;
  animation: slideIn 0.3s ease-out;
}

.toast-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.toast-icon {
  font-size: 20px;
  margin-right: 12px;
  color: #ff4d4f;
}

.toast-message {
  flex: 1;
  color: var(--sa-ink);
  font-size: 14px;
}

.toast-close {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  color: var(--sa-ink-muted);
  padding: 0 4px;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
</style>