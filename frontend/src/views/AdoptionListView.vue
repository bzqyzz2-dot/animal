<script setup>
/**
 * 待领养列表：分页 + 筛选（物种、城市等），数据来自后端
 */
import { ref, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { fetchAdoptionPage } from '@/api/adoption.api.js'
import { appConfig } from '@/config/app.config.js'

const router = useRouter()

const records = ref([])
const total = ref(0)
const page = ref(appConfig.minPage)
const pageSize = ref(appConfig.defaultPageSize)
const loading = ref(false)
const err = ref('')

const filterSpecies = ref('')
const filterCity = ref('')
const filterStatus = ref('')

async function load() {
  loading.value = true
  err.value = ''
  try {
    const data = await fetchAdoptionPage({
      page: page.value,
      pageSize: pageSize.value,
      species: filterSpecies.value || undefined,
      city: filterCity.value || undefined,
      status: filterStatus.value || undefined
    })
    total.value = data.total
    records.value = data.records || []
  } catch (e) {
    err.value = e.message || '加载失败'
    records.value = []
  } finally {
    loading.value = false
  }
}

function onSearch() {
  page.value = appConfig.minPage
  load()
}

function goDetail(id) {
  router.push({ name: appConfig.routeNames.adoptionDetail, params: { id: String(id) } })
}

onMounted(load)
</script>

<template>
  <div class="sa-page">
    <header class="page-head">
      <div>
        <h1 class="sa-h1">待领养</h1>
        <p class="sa-muted">筛选物种、城市与状态，点击卡片查看详情</p>
      </div>
      <RouterLink class="sa-btn sa-btn--primary" :to="{ name: appConfig.routeNames.adoptionCreate }">
        发布待领养
      </RouterLink>
    </header>

    <section class="sa-card filter-card">
      <div class="filters">
        <div class="sa-field filter-field">
          <label>物种</label>
          <input v-model="filterSpecies" placeholder="如：猫、犬" />
        </div>
        <div class="sa-field filter-field">
          <label>城市</label>
          <input v-model="filterCity" placeholder="如：上海" />
        </div>
        <div class="sa-field filter-field">
          <label>状态</label>
          <select v-model="filterStatus">
            <option value="">全部</option>
            <option value="AVAILABLE">可领养</option>
            <option value="ADOPTED">已领养</option>
            <option value="CLOSED">已关闭</option>
          </select>
        </div>
        <button type="button" class="sa-btn sa-btn--primary filter-btn" @click="onSearch">应用筛选</button>
      </div>
    </section>

    <p v-if="loading" class="sa-muted state-msg">加载中…</p>
    <p v-else-if="err" class="sa-err state-msg">{{ err }}</p>

    <ul v-else class="list">
      <li v-for="item in records" :key="item.id" class="sa-list-item list-row" @click="goDetail(item.id)">
        <div class="list-row__main">
          <strong class="list-row__name">{{ item.name }}</strong>
          <span class="list-row__meta">{{ item.species }} · {{ item.city || '未知城市' }}</span>
        </div>
        <span class="sa-tag">{{ item.status }}</span>
      </li>
    </ul>

    <div v-if="!loading && records.length" class="sa-pager">
      <button type="button" class="sa-btn sa-btn--ghost" :disabled="page <= 1" @click="page--; load()">
        上一页
      </button>
      <span>第 {{ page }} / {{ Math.ceil(total / pageSize) || 1 }} 页</span>
      <button
        type="button"
        class="sa-btn sa-btn--ghost"
        :disabled="page * pageSize >= total"
        @click="page++; load()"
      >
        下一页
      </button>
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
  margin-bottom: 1.25rem;
}

.filter-card {
  margin-bottom: 1.25rem;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: flex-end;
}

.filter-field {
  margin-bottom: 0;
  min-width: 140px;
}

.filter-btn {
  margin-bottom: 0.15rem;
}

.list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.list-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.list-row__name {
  font-size: 1.05rem;
}

.list-row__meta {
  display: block;
  margin-top: 0.25rem;
  font-size: 0.86rem;
  color: var(--sa-ink-muted, #5a6560);
}

.state-msg {
  margin: 1rem 0;
}
</style>
