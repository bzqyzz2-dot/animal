<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const post = ref(null)
const loading = ref(true)
const errorMsg = ref('')

onMounted(async () => {
  try {
    const id = route.params.id
    await new Promise(r => setTimeout(r, 500))
    post.value = {
      id,
      title: '街头救助小猫经历',
      author: '志愿者小红',
      date: '2026-05-02',
      content: '今天在街角发现一只受伤小猫，我先用毛毯轻轻包裹…'
    }
  } catch {
    errorMsg.value = '获取动态失败'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="sa-page detail-page">
    <section v-if="loading" class="skeleton-card" />
    <section v-else-if="errorMsg" class="sa-err">{{ errorMsg }}</section>
    <section v-else class="community-detail-card">
      <h1 class="community-detail-card__title">{{ post.title }}</h1>
      <div class="community-detail-card__meta">{{ post.author }} · {{ post.date }}</div>
      <p class="community-detail-card__content">{{ post.content }}</p>
    </section>
  </div>
</template>

<style scoped>
.detail-page {
  padding: var(--sa-space-lg) var(--sa-space-xl);
  display: grid;
  gap: var(--sa-space-xl);
}

.community-detail-card {
  display: grid;
  gap: 16px;
  border-radius: var(--sa-radius-xl);
  border: 1px solid var(--sa-border-light);
  background: var(--sa-surface);
  padding: 24px;
}

.community-detail-card__title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: var(--sa-ink);
}

.community-detail-card__meta {
  font-size: 13px;
  color: var(--sa-ink-muted);
}

.community-detail-card__content {
  font-size: 15px;
  line-height: 1.7;
  color: var(--sa-ink);
}

.skeleton-card {
  height: 300px;
  border-radius: var(--sa-radius-xl);
  background: var(--sa-surface-light);
}
</style>