<script setup>
import {ref, onMounted} from 'vue'
import {RouterLink} from 'vue-router'
import {appConfig} from '@/config/app.config.js'

const alerts = ref([])
const loading = ref(true)
const errorMsg = ref('')

onMounted(async () => {
  try {
    await new Promise(r => setTimeout(r, 500))
    alerts.value = [
      {
        id: 1,
        title: '寻狗启事：黑色拉布拉多',
        city: '上海',
        date: '2026-05-04',
        desc: '名字叫旺财，走失于徐汇区，性格温顺，见到请联系 138xxxxxxx',
        image: 'https://images.unsplash.com/photo-1601758123927-0a6a0e6f84d1?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 2,
        title: '寻猫启事：橘猫“小橙”',
        city: '北京',
        date: '2026-05-02',
        desc: '失踪于朝阳区，性格黏人，见到请联系 139xxxxxxx',
        image: 'https://images.unsplash.com/photo-1604076913837-33ee9351a68f?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 3,
        title: '寻狗启事：小型博美犬',
        city: '杭州',
        date: '2026-05-01',
        desc: '走失于西湖区，白色毛发，带红色牵引绳，请联系 137xxxxxxx',
        image: 'https://images.unsplash.com/photo-1611095564986-88fcfbbef8e1?auto=format&fit=crop&w=800&q=80'
      }
    ]
  } catch (e) {
    errorMsg.value = '获取寻宠启事失败'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="sa-page content-page">
    <header class="content-page__head">
      <h1 class="sa-h1">寻宠启事</h1>
      <p class="sa-muted">平台收集的走失宠物信息，让更多人能及时发现并联系</p>
    </header>

    <section v-if="loading" class="alert-scroll">
      <div v-for="n in 3" :key="n" class="skeleton-card"></div>
    </section>

    <section v-else-if="errorMsg" class="sa-err">{{ errorMsg }}</section>

    <section v-else class="alert-scroll">
      <article v-for="alert in alerts" :key="alert.id" class="alert-card">
        <div class="alert-card__media">
          <img :src="alert.image" :alt="alert.title"/>
        </div>
        <div class="alert-card__body">
          <h3 class="alert-card__title">{{ alert.title }}</h3>
          <p class="alert-card__meta">{{ alert.city }} · {{ alert.date }}</p>
          <p class="alert-card__desc">{{ alert.desc }}</p>
          <RouterLink
              class="sa-btn sa-btn--primary alert-card__button"
              :to="{ name: appConfig.routeNames.alertDetail, params: { id: alert.id } }"
          >
            查看详情
          </RouterLink>
        </div>
      </article>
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

.alert-scroll {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(280px, 360px);
  gap: 18px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.alert-card {
  display: grid;
  gap: 8px;
  border-radius: var(--sa-radius-xl);
  border: 1px solid var(--sa-border-light);
  background: var(--sa-surface);
  transition: transform 0.18s ease;
}

.alert-card:hover {
  transform: translateY(-2px);
}

.alert-card__media img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-top-left-radius: var(--sa-radius-xl);
  border-top-right-radius: var(--sa-radius-xl);
}

.alert-card__body {
  padding: 12px 14px;
  display: grid;
  gap: 6px;
}

.alert-card__title {
  margin: 0;
  font-weight: 700;
  font-size: 16px;
  color: var(--sa-ink);
}

.alert-card__meta {
  font-size: 12px;
  color: var(--sa-ink-light);
}

.alert-card__desc {
  font-size: 14px;
  color: var(--sa-ink-muted);
  line-height: 1.6;
}

.alert-card__button {
  margin-top: 4px;
}

.skeleton-card {
  height: 260px;
  border-radius: var(--sa-radius-xl);
  background: var(--sa-surface-light);
}
</style>