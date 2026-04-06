<script setup>
/**
 * 文章列表（仅展示后端已发布文章）
 */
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
    const data = await fetchArticlePage({
      page: page.value,
      pageSize: pageSize.value,
      category: category.value || undefined
    })
    total.value = data.total
    records.value = data.records || []
  } catch (e) {
    err.value = e.message || '加载失败'
  } finally {
    loading.value = false
  }
}

function search() {
  page.value = appConfig.minPage
  load()
}

function goDetail(id) {
  router.push({ name: appConfig.routeNames.articleDetail, params: { id: String(id) } })
}

onMounted(load)
</script>

<template>
  <div class="sa-page">
    <header class="page-head">
      <div>
        <h1 class="sa-h1">文章</h1>
        <p class="sa-muted">热点、趣闻、科普与平台公告（编辑发布）</p>
      </div>
      <RouterLink class="sa-btn sa-btn--primary" :to="{ name: appConfig.routeNames.articleCreate }">
        写文章
      </RouterLink>
    </header>

    <section class="sa-card filter-bar">
      <div class="sa-field inline-field">
        <label>栏目</label>
        <select v-model="category">
          <option value="">全部</option>
          <option v-for="o in appConfig.formOptions.articleCategories" :key="o.value" :value="o.value">
            {{ o.label }}
          </option>
        </select>
      </div>
      <button type="button" class="sa-btn sa-btn--ghost" @click="search">筛选</button>
    </section>

    <p v-if="loading" class="sa-muted">加载中…</p>
    <p v-else-if="err" class="sa-err">{{ err }}</p>

    <ul v-else class="list">
      <li v-for="item in records" :key="item.id" class="sa-list-item article-item" @click="goDetail(item.id)">
        <strong class="article-title">{{ item.title }}</strong>
        <p class="article-sum">{{ item.summary }}</p>
      </li>
    </ul>

    <div v-if="!loading && records.length" class="sa-pager">
      <button type="button" class="sa-btn sa-btn--ghost" :disabled="page <= 1" @click="page--; load()">
        上一页
      </button>
      <button type="button" class="sa-btn sa-btn--ghost" :disabled="page * pageSize >= total" @click="page++; load()">
        下一页
      </button>
    </div>
  </div>
</template>

<style scoped>
.page-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.inline-field {
  margin: 0;
  min-width: 200px;
}

.list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.article-item {
  display: block;
}

.article-title {
  font-size: 1.05rem;
}

.article-sum {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--sa-ink-muted, #5a6560);
}
</style>
