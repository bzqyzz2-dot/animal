<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { fetchAlertPage } from '@/api/alert.api.js'
import { appConfig } from '@/config/app.config.js'

const router = useRouter()
const records = ref([])
const total = ref(0)
const page = ref(1)
const pageSize = ref(appConfig.defaultPageSize)
const loading = ref(false)
const err = ref('')
const alertType = ref('')
const city = ref('')

async function load() {
  loading.value = true
  err.value = ''
  try {
    const data = await fetchAlertPage({ page: page.value, pageSize: pageSize.value, alertType: alertType.value || undefined, city: city.value || undefined })
    total.value = data.total
    records.value = data.records || []
  } catch (e) {
    err.value = e.message || '加载失败'
  } finally {
    loading.value = false
  }
}

function search() { page.value = appConfig.minPage; load() }
function goDetail(id) { router.push({ name: appConfig.routeNames.alertDetail, params: { id: String(id) } }) }
function typeLabel(t) {
  const found = appConfig.formOptions.alertTypes.find(o => o.value === t)
  return found ? found.label : t
}
function urgencyClass(u) {
  if (u === 'HIGH') return 'sa-badge--danger'
  if (u === 'NORMAL') return 'sa-badge--warning'
  return 'sa-badge--info'
}
onMounted(load)
</script>

<template>
  <div class="sa-page">
    <header class="page-head">
      <div>
        <h1 class="sa-h1">寻宠启事</h1>
        <p class="sa-muted">走失寻宠与捡到寻主，每一条线索都可能让它们回家</p>
      </div>
      <RouterLink class="sa-btn sa-btn--primary" :to="{ name: appConfig.routeNames.alertCreate }">发布启事</RouterLink>
    </header>

    <div class="filter-row">
      <select v-model="alertType" class="filter-input">
        <option value="">全部类型</option>
        <option v-for="o in appConfig.formOptions.alertTypes" :key="o.value" :value="o.value">{{ o.label }}</option>
      </select>
      <input v-model="city" placeholder="城市" class="filter-input" />
      <button type="button" class="sa-btn sa-btn--primary sa-btn--sm" @click="search">筛选</button>
    </div>

    <p v-if="err" class="sa-err" style="margin:1rem 0">{{ err }}</p>

    <div v-if="loading" class="skeleton-list">
      <div class="sa-skeleton sa-skeleton--title" style="margin-bottom:8px" />
      <div class="sa-skeleton sa-skeleton--text" />
      <div class="sa-skeleton sa-skeleton--text" style="width:40%" />
    </div>

    <div v-else-if="!loading && !records.length" class="sa-empty">
      <div class="sa-empty__icon">🔍</div>
      <p class="sa-empty__text">目前没有寻宠启事</p>
      <RouterLink class="sa-btn sa-btn--primary sa-btn--sm sa-empty__action" :to="{ name: appConfig.routeNames.alertCreate }">发布第一则启事</RouterLink>
    </div>

    <div v-else class="alert-feed">
      <div
        v-for="item in records"
        :key="item.id"
        class="sa-card sa-card--hover alert-card"
        @click="goDetail(item.id)"
      >
        <div class="alert-card__header">
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="sa-badge sa-badge--primary">{{ typeLabel(item.alertType) }}</span>
            <span class="sa-badge" :class="urgencyClass(item.urgency)">{{ item.urgency }}</span>
          </div>
          <span class="alert-card__city">{{ item.city || '未知城市' }}</span>
        </div>
        <h3 class="alert-card__title">{{ item.petName || '未命名宠物' }}</h3>
        <p v-if="item.description" class="alert-card__desc">{{ item.description }}</p>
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
.alert-feed {
  display: flex;
  flex-direction: column;
  gap: var(--sa-space-sm);
}
.alert-card {
  cursor: pointer;
  padding: var(--sa-space-md) var(--sa-space-lg);
}
.alert-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.alert-card__city {
  font-size: 12px;
  color: var(--sa-ink-light);
}
.alert-card__title {
  font-size: 17px;
  font-weight: 600;
  color: var(--sa-ink);
  margin: 0 0 4px;
  line-height: 1.35;
}
.alert-card__desc {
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
@media (max-width: 640px) {
  .filter-input { max-width: 100%; }
}
</style>
