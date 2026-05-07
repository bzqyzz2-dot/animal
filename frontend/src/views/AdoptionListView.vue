<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { appConfig } from '@/config/app.config.js'

const pets = ref([])
const loading = ref(true)
const errorMsg = ref('')

onMounted(async () => {
  try {
    // 模拟接口获取数据
    await new Promise(r => setTimeout(r, 500))
    pets.value = [
      {
        id: 1,
        name: 'Mimi',
        age: '1 岁',
        city: '上海',
        health: '已免疫 · 已驱虫',
        tags: ['亲人', '安静', '适合公寓'],
        image: 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 2,
        name: 'Coco',
        age: '2 岁',
        city: '北京',
        health: '恢复良好 · 可领养',
        tags: ['活泼', '爱互动', '适合家庭'],
        image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80'
      },
      {
        id: 3,
        name: 'Nana',
        age: '8 个月',
        city: '杭州',
        health: '待复查 · 已绝育',
        tags: ['黏人', '温顺', '新手友好'],
        image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=1200&q=80'
      }
    ]
  } catch (e) {
    errorMsg.value = '获取待领养动物失败'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="sa-page content-page">
    <header class="content-page__head">
      <h1 class="sa-h1">待领养动物</h1>
      <p class="sa-muted">连接救助者与领养家庭，让更多生命被看见</p>
    </header>

    <section v-if="loading" class="pet-scroll">
      <div v-for="n in 3" :key="n" class="skeleton-card"></div>
    </section>

    <section v-else-if="errorMsg" class="sa-err">{{ errorMsg }}</section>

    <section v-else class="pet-scroll">
      <article v-for="pet in pets" :key="pet.id" class="pet-card">
        <div class="pet-card__media">
          <img :src="pet.image" :alt="pet.name" class="pet-card__image" />
          <button class="pet-card__save" type="button">收藏</button>
        </div>

        <div class="pet-card__body">
          <div class="pet-card__row">
            <h3 class="pet-card__name">{{ pet.name }}</h3>
            <span class="pet-card__age">{{ pet.age }}</span>
          </div>

          <p class="pet-card__meta">{{ pet.city }} · {{ pet.health }}</p>

          <div class="pet-card__tags">
            <span v-for="tag in pet.tags" :key="tag" class="pet-card__tag">
              {{ tag }}
            </span>
          </div>

          <RouterLink
              class="sa-btn sa-btn--primary pet-card__button"
              :to="{ name: appConfig.routeNames.adoptionDetail, params: { id: pet.id } }"
          >
            申请领养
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

.pet-scroll {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(280px, 360px);
  gap: 18px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.pet-card {
  overflow: hidden;
  border-radius: var(--sa-radius-xl);
  border: 1px solid var(--sa-border-light);
  background: var(--sa-surface);
  transition: transform 0.18s ease;
}

.pet-card:hover {
  transform: translateY(-2px);
}

.pet-card__media {
  position: relative;
  aspect-ratio: 4 / 3;
}

.pet-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pet-card__save {
  position: absolute;
  top: 14px;
  right: 14px;
  border: none;
  border-radius: 999px;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.92);
  color: var(--sa-ink);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.pet-card__body {
  display: grid;
  gap: 10px;
  padding: 18px;
}

.pet-card__row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: baseline;
}

.pet-card__name {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: var(--sa-ink);
}

.pet-card__age {
  font-size: 14px;
  color: var(--sa-ink-light);
}

.pet-card__meta {
  margin: 0;
  color: var(--sa-ink-muted);
  line-height: 1.6;
}

.pet-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pet-card__tag {
  display: inline-flex;
  align-items: center;
  padding: 6px 10px;
  border-radius: 999px;
  background: var(--sa-surface-warm);
  color: var(--sa-ink);
  font-size: 12px;
  font-weight: 600;
}

.pet-card__button {
  margin-top: 4px;
}

.skeleton-card {
  height: 260px;
  border-radius: var(--sa-radius-xl);
  background: var(--sa-surface-light);
}
</style>