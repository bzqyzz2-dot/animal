<script setup>
import {ref, onMounted} from 'vue'
import {RouterLink} from 'vue-router'
import {appConfig} from '@/config/app.config.js'

// 假设这里你有 api 获取文章列表
const articles = ref([])
const loading = ref(true)
const errorMsg = ref('')

onMounted(async () => {
  try {
    // 模拟 fetch
    await new Promise(r => setTimeout(r, 500))
    articles.value = [
      {
        id: 1,
        title: '如何安全救助流浪猫',
        summary: '从识别健康状态到临时收容，一步步教你安全处理流浪猫。',
        author: '志愿者小明',
        date: '2026-05-01'
      },
      {
        id: 2,
        title: '狗狗领养流程指南',
        summary: '整理了从领养申请到签约流程的完整指南，让领养更顺畅。',
        author: '救助站管理员',
        date: '2026-04-28'
      }
    ]
  } catch (e) {
    errorMsg.value = '获取文章失败'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="sa-page content-page">
    <header class="content-page__head">
      <h1 class="sa-h1">文章与公告</h1>
      <p class="sa-muted">平台发布的救助科普、志愿经验和社区文章</p>
    </header>

    <section v-if="loading" class="skeleton-grid">
      <div v-for="n in 4" :key="n" class="skeleton-card"></div>
    </section>

    <section v-else-if="errorMsg" class="sa-err">{{ errorMsg }}</section>

    <section v-else class="article-grid">
      <RouterLink
          v-for="item in articles"
          :key="item.id"
          class="article-card"
          :to="{ name: appConfig.routeNames.articleDetail, params: { id: item.id } }"
      >
        <h3 class="article-card__title">{{ item.title }}</h3>
        <p class="article-card__summary">{{ item.summary }}</p>
        <div class="article-card__meta">
          <span>{{ item.author }}</span> · <span>{{ item.date }}</span>
        </div>
      </RouterLink>
    </section>
  </div>
</template>

<style scoped>
.content-page {
  display: grid;
  gap: var(--sa-space-xl);
  padding-top: var(--sa-space-lg);
  padding-bottom: var(--sa-space-xl);
}

.content-page__head {
  display: grid;
  gap: 6px;
}

.article-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.article-card {
  display: grid;
  gap: 8px;
  padding: 20px;
  border-radius: var(--sa-radius-lg);
  border: 1px solid var(--sa-border-light);
  background: var(--sa-surface);
  color: var(--sa-ink);
  text-decoration: none;
  transition: transform 0.16s ease, border-color 0.16s ease;
}

.article-card:hover {
  transform: translateY(-2px);
  border-color: var(--sa-primary-soft);
}

.article-card__title {
  margin: 0;
  font-weight: 700;
  font-size: 16px;
}

.article-card__summary {
  margin: 0;
  font-size: 14px;
  color: var(--sa-ink-muted);
  line-height: 1.6;
}

.article-card__meta {
  font-size: 12px;
  color: var(--sa-ink-light);
}

.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.skeleton-card {
  height: 140px;
  border-radius: var(--sa-radius-lg);
  background: var(--sa-surface-light);
}
</style>