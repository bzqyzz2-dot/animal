<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const article = ref(null)
const loading = ref(true)
const errorMsg = ref('')

onMounted(async () => {
  try {
    const id = route.params.id
    await new Promise(r => setTimeout(r, 500))
    article.value = {
      id,
      title: '如何安全救助流浪猫',
      author: '志愿者小明',
      date: '2026-05-01',
      content: '本文详细介绍了识别流浪猫健康状况、临时收容的方法和注意事项…'
    }
  } catch {
    errorMsg.value = '获取文章失败'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="sa-page detail-page">
    <section v-if="loading" class="skeleton-card" />
    <section v-else-if="errorMsg" class="sa-err">{{ errorMsg }}</section>
    <section v-else class="article-detail-card">
      <h1 class="article-detail-card__title">{{ article.title }}</h1>
      <div class="article-detail-card__meta">{{ article.author }} · {{ article.date }}</div>
      <p class="article-detail-card__content">{{ article.content }}</p>
    </section>
  </div>
</template>

<style scoped>
.detail-page {
  padding: var(--sa-space-lg) var(--sa-space-xl);
  display: grid;
  gap: var(--sa-space-xl);
}

.article-detail-card {
  display: grid;
  gap: 16px;
  border-radius: var(--sa-radius-xl);
  border: 1px solid var(--sa-border-light);
  background: var(--sa-surface);
  padding: 24px;
}

.article-detail-card__title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: var(--sa-ink);
}

.article-detail-card__meta {
  font-size: 13px;
  color: var(--sa-ink-muted);
}

.article-detail-card__content {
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