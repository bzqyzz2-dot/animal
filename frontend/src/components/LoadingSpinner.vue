<template>
  <div class="loading-spinner" v-if="show">
    <div class="spinner"></div>
    <div class="loading-text" v-if="text">{{ text }}</div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  },
  text: {
    type: String,
    default: '加载中...'
  }
})

const show = ref(props.show)
const text = ref(props.text)

watch(() => props.show, (newVal) => {
  show.value = newVal
})

watch(() => props.text, (newVal) => {
  text.value = newVal
})
</script>

<style scoped>
.loading-spinner {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.8);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 5px solid var(--sa-primary-soft);
  border-top: 5px solid var(--sa-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.loading-text {
  margin-top: 20px;
  color: var(--sa-ink);
  font-size: 16px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>