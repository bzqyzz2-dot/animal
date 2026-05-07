<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { appConfig } from '@/config/app.config.js'

const posts = ref([])
const loading = ref(true)
const errorMsg = ref('')

onMounted(async () => {
  try {
    // 模拟 fetch
    await new Promise(r => setTimeout(r, 500))
    posts.value = [
      {
        id: 1,
        title: '街头救助小猫经历',
        author: '志愿者小红',
        date: '2026-05-02',
        summary: '分享了街头发现受伤小猫后的救助流程和注意事项。'
      },
      {
        id: 2,
        title: '社区流浪犬喂养经验',
        author: '志愿者小李',
        date: '2026-04-30',
        summary: '如何安全、持续地为社区流浪犬提供食物和水源。'
      },
      {
        id: 3,
        title: '救助站运作小记',
        author: '救助站管理员',
        date: '2026-04-28',
        summary: '记录了一个周末救助站的日常运作与志愿者协作。'
      }
    ]
  } catch (e) {
    errorMsg.value = '获取社区动态失败'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="sa-page content-page">
    <header class="content-page__head">
      <h1 class="sa-h1">社区动态</h1>
      <p class="sa-muted">志愿者和救助站的最新动态、经验分享和救助记录</p>
    </header>

    <section v-if="loading" class="skeleton-grid">
      <div v-for="n in 3" :key="n" class="skeleton-card"></div>
    </section>

    <section v-else-if="errorMsg" class="sa-err">{{ errorMsg }}</section>

    <section v-else class="community-grid">
      <RouterLink
          v-for="post in posts"
          :key="post.id"
          class="community-card"
          :to="{ name: appConfig.routeNames.communityDetail, params: { id: post.id } }"
      >
        <h3 class="community-card__title">{{ post.title }}</h3>
        <p class="community-card__summary">{{ post.summary }}</p>
        <div class="community-card__meta">
          <span>{{ post.author }}</span> · <span>{{ post.date }}</span>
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

.community-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.community-card {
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

.community-card:hover {
  transform: translateY(-2px);
  border-color: var(--sa-primary-soft);
}

.community-card__title {
  margin: 0;
  font-weight: 700;
  font-size: 16px;
}

.community-card__summary {
  margin: 0;
  font-size: 14px;
  color: var(--sa-ink-muted);
  line-height: 1.6;
}

.community-card__meta {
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

@media (max-width: 960px) {
  .community-grid {
    grid-template-columns: 1fr;
  }
}
</style>