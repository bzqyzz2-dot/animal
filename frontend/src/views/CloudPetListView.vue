<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getCloudPets } from '@/api/cloud.api.js'
import { appConfig } from '@/config/app.config.js'

const router = useRouter()
const records = ref([])
const loading = ref(true)
const err = ref('')

onMounted(async () => {
  loading.value = true
  try {
    const list = await getCloudPets()
    records.value = Array.isArray(list) ? list : []
  } catch (e) {
    err.value = e.message || '加载失败'
  } finally {
    loading.value = false
  }
})

function goDetail(id) {
  router.push({ name: appConfig.routeNames.cloudPetDetail, params: { id: String(id) } })
}
</script>

<template>
  <div class="sa-page">
    <header class="page-head">
      <div>
        <h1 class="sa-h1">云养宠物</h1>
        <p class="sa-muted">远程关爱流浪动物，每日互动见证成长</p>
      </div>
    </header>

    <p v-if="err" class="sa-err" style="margin:1rem 0">{{ err }}</p>

    <div v-if="loading" class="skeleton-grid">
      <div v-for="n in 6" :key="n">
        <div class="sa-skeleton sa-skeleton--image" />
        <div style="padding:12px 0;">
          <div class="sa-skeleton sa-skeleton--title" style="margin-bottom:4px" />
          <div class="sa-skeleton sa-skeleton--text" />
        </div>
      </div>
    </div>

    <div v-else-if="!loading && !records.length" class="sa-empty">
      <div class="sa-empty__icon">☁️</div>
      <p class="sa-empty__text">暂无云养宠物</p>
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
          <img :src="item.avatar" :alt="item.name" />
        </div>
        <div class="sa-photo-card__body">
          <h3 class="sa-photo-card__title">{{ item.name }}</h3>
          <p class="sa-photo-card__sub">{{ item.story }}</p>
          <div style="margin-top:8px;display:flex;align-items:center;justify-content:space-between;">
            <span style="font-size:14px;font-weight:600;color:var(--sa-primary);">¥{{ item.dailyCost }}/天</span>
            <span class="sa-btn sa-btn--primary sa-btn--sm" style="font-size:12px;padding:4px 12px;">了解详情</span>
          </div>
        </div>
      </div>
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
}
@media (max-width: 640px) {
  .photo-grid, .skeleton-grid { grid-template-columns: 1fr; }
}
</style>
