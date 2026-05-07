<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { appConfig } from '@/config/app.config.js'

const pets = ref([])
const loading = ref(true)
const errorMsg = ref('')

onMounted(async () => {
  try {
    await new Promise(r => setTimeout(r, 500))
    pets.value = [
      {
        id: 1,
        name: 'Momo',
        age: '1岁',
        status: '活跃',
        image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 2,
        name: 'Kiki',
        age: '2岁',
        status: '待领养',
        image: 'https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=800&q=80'
      }
    ]
  } catch (e) {
    errorMsg.value = '获取云养宠物失败'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="sa-page content-page">
    <header class="content-page__head">
      <h1 class="sa-h1">云养宠物</h1>
      <p class="sa-muted">查看可参与云养的流浪动物记录</p>
    </header>

    <section v-if="loading" class="skeleton-grid">
      <div v-for="n in 3" :key="n" class="skeleton-card"></div>
    </section>

    <section v-else-if="errorMsg" class="sa-err">{{ errorMsg }}</section>

    <section v-else class="cloudpet-grid">
      <RouterLink
          v-for="pet in pets"
          :key="pet.id"
          class="cloudpet-card"
          :to="{ name: appConfig.routeNames.cloudPetDetail, params: { id: pet.id } }"
      >
        <div class="cloudpet-card__media">
          <img :src="pet.image" :alt="pet.name"/>
        </div>
        <div class="cloudpet-card__body">
          <h3>{{ pet.name }}</h3>
          <p>{{ pet.age }} · {{ pet.status }}</p>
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

.cloudpet-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

.cloudpet-card {
  display: grid;
  gap: 8px;
  border-radius: var(--sa-radius-lg);
  border: 1px solid var(--sa-border-light);
  background: var(--sa-surface);
  text-decoration: none;
  color: var(--sa-ink);
  transition: transform 0.16s ease, border-color 0.16s ease;
}

.cloudpet-card:hover {
  transform: translateY(-2px);
  border-color: var(--sa-primary-soft);
}

.cloudpet-card__media img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-top-left-radius: var(--sa-radius-lg);
  border-top-right-radius: var(--sa-radius-lg);
}

.cloudpet-card__body {
  padding: 12px 14px;
  display: grid;
  gap: 4px;
}

.cloudpet-card__body h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
}

.cloudpet-card__body p {
  margin: 0;
  font-size: 13px;
  color: var(--sa-ink-muted);
}

.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

.skeleton-card {
  height: 140px;
  border-radius: var(--sa-radius-lg);
  background: var(--sa-surface-light);
}
</style>