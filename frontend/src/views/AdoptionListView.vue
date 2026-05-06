<script setup>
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

function statusLabel(s) {
  const found = appConfig.formOptions.adoptionStatuses.find(o => o.value === s)
  return found ? found.label : s
}
function onSearch() { page.value = appConfig.minPage; load() }
function goDetail(id) { router.push({ name: appConfig.routeNames.adoptionDetail, params: { id: String(id) } }) }
onMounted(load)
</script>

<template>
  <div class="sa-page">
    <header class="page-head">
      <div>
        <h1 class="sa-h1">待领养</h1>
        <p class="sa-muted">浏览等待领养的动物，为它们开启新生活</p>
      </div>
      <RouterLink class="sa-btn sa-btn--primary" :to="{ name: appConfig.routeNames.adoptionCreate }">发布待领养</RouterLink>
    </header>

    <div class="filter-row">
      <input v-model="filterSpecies" placeholder="物种：猫、犬" class="filter-input" />
      <input v-model="filterCity" placeholder="城市：上海" class="filter-input" />
      <select v-model="filterStatus" class="filter-input">
        <option value="">全部状态</option>
        <option value="AVAILABLE">可领养</option>
        <option value="ADOPTED">已领养</option>
        <option value="CLOSED">已关闭</option>
      </select>
      <button type="button" class="sa-btn sa-btn--primary sa-btn--sm" @click="onSearch">筛选</button>
    </div>

    <p v-if="err" class="sa-err" style="margin:1rem 0">{{ err }}</p>

    <div v-if="loading" class="skeleton-grid">
      <div class="sa-skeleton sa-skeleton--image" />
      <div class="sa-skeleton sa-skeleton--image" />
      <div class="sa-skeleton sa-skeleton--image" />
    </div>

    <div v-else-if="!loading && !records.length" class="sa-empty">
      <div class="sa-empty__icon">🐾</div>
      <p class="sa-empty__text">还没有待领养的动物</p>
      <RouterLink class="sa-btn sa-btn--primary sa-btn--sm sa-empty__action" :to="{ name: appConfig.routeNames.adoptionCreate }">发布第一则领养</RouterLink>
    </div>

    <div v-else class="photo-grid">
      <div
        v-for="(item, idx) in records"
        :key="item.id"
        class="sa-photo-card"
        :class="{ 'sa-photo-card--hero': idx === 0 }"
        @click="goDetail(item.id)"
      >
        <div class="sa-photo-card__img">
          <img :src="item.coverImage || item.images?.[0]" :alt="item.name" />
        </div>
        <div class="sa-photo-card__body">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 class="sa-photo-card__title">{{ item.name }}</h3>
            <span class="sa-badge" :class="item.status === 'AVAILABLE' ? 'sa-badge--success' : item.status === 'ADOPTED' ? 'sa-badge--info' : 'sa-badge--warning'">{{ statusLabel(item.status) }}</span>
          </div>
          <p class="sa-photo-card__sub">{{ item.species }} · {{ item.city || '未知城市' }}</p>
        </div>
      </div>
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
  min-width: 120px;
  flex: 1;
  max-width: 180px;
}
.filter-input:focus {
  outline: none;
  border-color: var(--sa-primary);
  box-shadow: 0 0 0 3px var(--sa-primary-soft);
}
.photo-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--sa-space-md);
}
.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--sa-space-md);
}
@media (max-width: 833px) {
  .photo-grid, .skeleton-grid { grid-template-columns: repeat(2, 1fr); }
  .filter-input { max-width: 100%; }
}
@media (max-width: 640px) {
  .photo-grid, .skeleton-grid { grid-template-columns: 1fr; }
}
</style>
