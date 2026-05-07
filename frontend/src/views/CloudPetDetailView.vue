<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const pet = ref(null)
const loading = ref(true)
const errorMsg = ref('')

onMounted(async () => {
  try {
    const id = route.params.id
    // 模拟 fetch
    await new Promise(r => setTimeout(r, 500))
    pet.value = {
      id,
      name: 'Momo',
      age: '1岁',
      status: '活跃',
      description: 'Momo 是一只活泼好动的小猫，非常喜欢互动，适合云养和长期陪伴。',
      image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=800&q=80'
    }
  } catch {
    errorMsg.value = '获取云养宠物详情失败'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="sa-page detail-page">
    <section v-if="loading" class="skeleton-card"/>
    <section v-else-if="errorMsg" class="sa-err">{{ errorMsg }}</section>
    <section v-else class="cloudpet-detail-card">
      <div class="cloudpet-detail-card__media">
        <img :src="pet.image" :alt="pet.name"/>
      </div>
      <div class="cloudpet-detail-card__body">
        <h1>{{ pet.name }}</h1>
        <p>{{ pet.age }} · {{ pet.status }}</p>
        <p class="cloudpet-detail-card__desc">{{ pet.description }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.detail-page {
  padding: var(--sa-space-lg) var(--sa-space-xl);
  display: grid;
  gap: var(--sa-space-xl);
}

.cloudpet-detail-card {
  display: grid;
  gap: 16px;
  border-radius: var(--sa-radius-xl);
  border: 1px solid var(--sa-border-light);
  background: var(--sa-surface);
  padding: 20px;
}

.cloudpet-detail-card__media img {
  width: 60%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--sa-radius-lg);
  margin: 0 auto;
  display: block;
}

.cloudpet-detail-card__body h1 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: var(--sa-ink);
}

.cloudpet-detail-card__body p {
  margin: 4px 0 0;
  color: var(--sa-ink-muted);
}

.cloudpet-detail-card__desc {
  margin-top: 12px;
  line-height: 1.6;
  color: var(--sa-ink);
}

.skeleton-card {
  height: 300px;
  border-radius: var(--sa-radius-xl);
  background: var(--sa-surface-light);
}
</style>