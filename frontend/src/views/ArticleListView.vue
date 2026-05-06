<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { fetchArticlePage } from '@/api/article.api.js'
import { appConfig } from '@/config/app.config.js'

const router = useRouter()
const records = ref([])
const total = ref(0)
const page = ref(1)
const pageSize = ref(appConfig.defaultPageSize)
const loading = ref(false)
const err = ref('')
const category = ref('')

async function load() {
  loading.value = true
  err.value = ''
  try {
    const data = await fetchArticlePage({ page: page.value, pageSize: pageSize.value, category: category.value || undefined })
    total.value = data.total
    records.value = data.records || []
  } catch (e) {
    err.value = e.message || '加载失败'
  } finally {
    loading.value = false
  }
}

function search() { page.value = appConfig.minPage; load() }
function goDetail(id) { router.push({ name: appConfig.routeNames.articleDetail, params: { id: String(id) } }) }
function catLabel(c) {
  const found = appConfig.formOptions.articleCategories.find(o => o.value === c)
  return found ? found.label : c
}
onMounted(load)
</script>

<template>
  <div class="sa-page">
    <header class="page-head">
      <div>
        <h1 class="sa-h1">文章</h1>
        <p class="sa-muted">热点、趣闻、科普与平台公告</p>
      </div>
      <RouterLink class="sa-btn sa-btn--primary" :to="{ name: appConfig.routeNames.articleCreate }">写文章</RouterLink>
    </header>

    <div class="filter-row">
      <select v-model="category" class="filter-input">
        <option value="">全部栏目</option>
        <option v-for="o in appConfig.formOptions.articleCategories" :key="o.value" :value="o.value">{{ o.label }}</option>
      </select>
      <button type="button" class="sa-btn sa-btn--primary sa-btn--sm" @click="search">筛选</button>
    </div>

    <p v-if="err" class="sa-err" style="margin:1rem 0">{{ err }}</p>

    <div v-if="loading" class="skeleton-list">
      <div class="sa-skeleton sa-skeleton--title" style="margin-bottom:8px" />
      <div class="sa-skeleton sa-skeleton--text" />
      <div class="sa-skeleton sa-skeleton--text" style="width:60%" />
    </div>

    <div v-else-if="!loading && !records.length" class="sa-empty">
      <div class="sa-empty__icon">📰</div>
      <p class="sa-empty__text">还没有文章</p>
      <RouterLink class="sa-btn sa-btn--primary sa-btn--sm sa-empty__action" :to="{ name: appConfig.routeNames.articleCreate }">写第一篇文章</RouterLink>
    </div>

    <div v-else class="article-feed">
      <article
        v-for="item in records"
        :key="item.id"
        class="sa-card sa-card--hover article-card"
        @click="goDetail(item.id)"
      >
        <div class="article-card__header">
          <span class="sa-badge sa-badge--primary">{{ catLabel(item.category) }}</span>
        </div>
        <h3 class="article-card__title">{{ item.title }}</h3>
        <p class="article-card__summary">{{ item.summary }}</p>
      </article>
    </div>

    <div v-if="!loading && records.length" class="sa-pager">
      <button type="button" class="sa-btn sa-btn--pearl" :disabled="page <= 1" @click="page--; load()">上一页</button>
      <span>第 {{ page }} / {{ Math.ceil(total / pageSize) || 1 }} 页</span>
      <button type="button" class="sa-btn sa-btn--pearl" :disabled="page * pageSize >= total" @click="page++; load()">下一页</button>
    </div>
  </div>
</template>

<style scoped>
.page-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: var(--sa-space-lg);
}
.filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: var(--sa-space-lg);
}
.filter-input {
  padding: 8px 14px;
  border: 1.5px solid var(--sa-border);
  border-radius: var(--sa-radius-pill);
  font-size: 13px;
  font-family: var(--sa-font-text);
  background: var(--sa-surface);
  color: var(--sa-ink);
  min-width: 140px;
}
.filter-input:focus {
  outline: none;
  border-color: var(--sa-primary);
  box-shadow: 0 0 0 3px var(--sa-primary-soft);
}
.article-feed {
  display: flex;
  flex-direction: column;
  gap: var(--sa-space-sm);
}
.article-card {
  cursor: pointer;
  padding: var(--sa-space-md) var(--sa-space-lg);
}
.article-card__header {
  margin-bottom: 8px;
}
.article-card__title {
  font-size: 17px;
  font-weight: 600;
  color: var(--sa-ink);
  margin: 0 0 6px;
  line-height: 1.35;
}
.article-card__summary {
  font-size: 14px;
  color: var(--sa-ink-light);
  margin: 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.skeleton-list {
  padding: var(--sa-space-lg);
  background: var(--sa-surface);
  border-radius: var(--sa-radius-lg);
  border: 1px solid var(--sa-border);
}
</style>
