<script setup>
/**
 * 寻宠启事列表：走失 / 捡到，支持城市与紧急度筛选
 */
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
    const data = await fetchAlertPage({
      page: page.value,
      pageSize: pageSize.value,
      alertType: alertType.value || undefined,
      city: city.value || undefined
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
  router.push({ name: appConfig.routeNames.alertDetail, params: { id: String(id) } })
}

onMounted(load)
</script>

<template>
  <div class="sa-page">
    <header class="page-head">
      <div>
        <h1 class="sa-h1">寻宠启事</h1>
        <p class="sa-muted">走失寻宠与捡到寻主，列表按紧急度优先排序</p>
      </div>
      <RouterLink class="sa-btn sa-btn--primary" :to="{ name: appConfig.routeNames.alertCreate }">
        发布启事
      </RouterLink>
    </header>

    <section class="sa-card filter-bar">
      <div class="sa-field inline-field">
        <label>类型</label>
        <select v-model="alertType">
          <option value="">全部</option>
          <option v-for="o in appConfig.formOptions.alertTypes" :key="o.value" :value="o.value">
            {{ o.label }}
          </option>
        </select>
      </div>
      <div class="sa-field inline-field">
        <label>城市</label>
        <input v-model="city" placeholder="如：上海" />
      </div>
      <button type="button" class="sa-btn sa-btn--ghost" @click="search">筛选</button>
    </section>

    <p v-if="loading" class="sa-muted">加载中…</p>
    <p v-else-if="err" class="sa-err">{{ err }}</p>

    <ul v-else class="list">
      <li v-for="item in records" :key="item.id" class="sa-list-item alert-row" @click="goDetail(item.id)">
        <span class="urg-tag">{{ item.urgency }}</span>
        <div class="alert-main">
          <strong>{{ item.alertType }} · {{ item.petName || '未命名' }}</strong>
        </div>
        <span class="alert-city">{{ item.city || '—' }}</span>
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
  min-width: 140px;
}

.list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.alert-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.urg-tag {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  background: #ffebee;
  color: #c62828;
}

.alert-main {
  flex: 1;
  min-width: 160px;
}

.alert-city {
  margin-left: auto;
  font-size: 0.86rem;
  color: var(--sa-ink-muted, #5a6560);
}
</style>
