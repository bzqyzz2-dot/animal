<script setup>
/**
 * 社区帖子列表：按类型筛选 + 分页
 */
import { ref, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { fetchCommunityPage } from '@/api/community.api.js'
import { appConfig } from '@/config/app.config.js'

const router = useRouter()
const records = ref([])
const total = ref(0)
const page = ref(1)
const pageSize = ref(appConfig.defaultPageSize)
const loading = ref(false)
const err = ref('')
const postType = ref('')

async function load() {
  loading.value = true
  err.value = ''
  try {
    const data = await fetchCommunityPage({
      page: page.value,
      pageSize: pageSize.value,
      postType: postType.value || undefined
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
  router.push({ name: appConfig.routeNames.communityDetail, params: { id: String(id) } })
}

onMounted(load)
</script>

<template>
  <div class="sa-page">
    <header class="page-head">
      <div>
        <h1 class="sa-h1">社区</h1>
        <p class="sa-muted">救助上报、宠物日记与经验分享</p>
      </div>
      <RouterLink class="sa-btn sa-btn--primary" :to="{ name: appConfig.routeNames.communityCreate }">
        发帖
      </RouterLink>
    </header>

    <section class="sa-card filter-bar">
      <div class="sa-field inline-field">
        <label>类型</label>
        <select v-model="postType">
          <option value="">全部</option>
          <option v-for="o in appConfig.formOptions.postTypes" :key="o.value" :value="o.value">
            {{ o.label }}
          </option>
        </select>
      </div>
      <button type="button" class="sa-btn sa-btn--ghost" @click="search">筛选</button>
    </section>

    <p v-if="loading" class="sa-muted">加载中…</p>
    <p v-else-if="err" class="sa-err">{{ err }}</p>

    <ul v-else class="list">
      <li
        v-for="item in records"
        :key="item.id"
        class="sa-list-item list-item"
        @click="goDetail(item.id)"
      >
        <span class="sa-tag">{{ item.postType }}</span>
        <strong class="list-title">{{ item.title }}</strong>
        <span class="list-time">{{ item.createdAt }}</span>
      </li>
    </ul>

    <div v-if="!loading && records.length" class="sa-pager">
      <button type="button" class="sa-btn sa-btn--ghost" :disabled="page <= 1" @click="page--; load()">
        上一页
      </button>
      <span>第 {{ page }} 页</span>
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
  align-items: flex-start;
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

.list-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.75rem;
}

.list-title {
  flex: 1;
  min-width: 140px;
}

.list-time {
  margin-left: auto;
  font-size: 0.8rem;
  color: var(--sa-ink-muted, #5a6560);
}
</style>
