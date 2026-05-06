<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getCloudPetDetail, getCloudDynamics, adoptCloudPet, payCallback } from '@/api/cloud.api.js'
import { appConfig } from '@/config/app.config.js'

const route = useRoute()
const router = useRouter()
const pet = ref({ name: '', story: '', avatar: '', dailyCost: 0 })
const dynamics = ref([])
const loading = ref(true)
const submitting = ref(false)
const form = ref({ duration: '1' })

const totalCost = computed(() => {
  const selectedDuration = appConfig.formOptions.cloudDuration.find(item => item.value === form.value.duration)
  const months = selectedDuration ? selectedDuration.months : 1
  return (Number(pet.value.dailyCost || 0) * months).toFixed(2)
})

onMounted(async () => {
  loading.value = true
  try {
    const [p, dlist] = await Promise.all([getCloudPetDetail(route.params.id), getCloudDynamics(route.params.id)])
    pet.value = p || {}
    dynamics.value = Array.isArray(dlist) ? dlist : []
  } catch (error) {
    ElMessage.error('加载失败')
  } finally { loading.value = false }
})

const adoptPet = async () => {
  const selectedDuration = appConfig.formOptions.cloudDuration.find(item => item.value === form.value.duration)
  const months = selectedDuration ? selectedDuration.months : 1
  submitting.value = true
  try {
    const adoption = await adoptCloudPet(route.params.id, months)
    const pay = await payCallback({ adoptionId: adoption.id })
    ElMessage.success('云养成功')
    router.push({ name: appConfig.routeNames.myCloudPets })
  } catch (error) {
    ElMessage.error(error.message || '云养申请失败')
  } finally { submitting.value = false }
}
</script>

<template>
  <div class="sa-page">
    <div v-if="loading" class="skeleton-detail">
      <div class="sa-skeleton sa-skeleton--image" style="aspect-ratio:16/9;" />
      <div style="max-width:720px;margin:24px auto 0;">
        <div class="sa-skeleton sa-skeleton--title" />
        <div class="sa-skeleton sa-skeleton--text" style="margin-top:8px;" />
        <div class="sa-skeleton sa-skeleton--text" style="margin-top:4px;width:70%;" />
      </div>
    </div>

    <template v-else>
      <div class="sa-detail__hero" style="max-height:480px;">
        <img :src="pet.avatar" :alt="pet.name" style="width:100%;max-height:480px;object-fit:cover;" />
      </div>
      <h1 class="sa-display" style="margin-top:var(--sa-space-xl);">{{ pet.name }}</h1>
      <p style="font-size:16px;color:var(--sa-ink-muted);margin:12px 0 0;line-height:1.65;max-width:720px;">{{ pet.story }}</p>
      <div style="display:flex;align-items:baseline;gap:4px;margin-top:16px;">
        <span style="font-size:28px;font-weight:700;color:var(--sa-primary);">¥{{ pet.dailyCost }}</span>
        <span style="font-size:14px;color:var(--sa-ink-light);">/ 天</span>
      </div>

      <div class="sa-card" style="margin-top:var(--sa-space-xl);max-width:640px;">
        <h2 class="sa-h2">申请云养</h2>
        <div class="sa-field">
          <label>云养时长</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button
              v-for="item in appConfig.formOptions.cloudDuration"
              :key="item.value"
              type="button"
              class="sa-btn"
              :class="form.duration === item.value ? 'sa-btn--primary' : 'sa-btn--pearl'"
              @click="form.duration = item.value"
            >
              {{ item.label }}
            </button>
          </div>
        </div>
        <div class="sa-field">
          <label>总费用</label>
          <div style="font-size:20px;font-weight:600;color:var(--sa-primary);">¥{{ totalCost }}</div>
        </div>
        <div class="sa-actions">
          <button type="button" class="sa-btn sa-btn--primary" :disabled="submitting" @click="adoptPet">
            {{ submitting ? '提交中…' : '申请云养' }}
          </button>
        </div>
      </div>

      <section style="margin-top:var(--sa-space-xxl);">
        <h2 class="sa-h2">宠物动态</h2>
        <div v-if="dynamics.length" style="display:flex;flex-direction:column;gap:var(--sa-space-md);margin-top:var(--sa-space-md);">
          <div v-for="(d, idx) in dynamics" :key="idx" class="sa-card">
            <div style="font-size:12px;color:var(--sa-ink-light);margin-bottom:6px;">{{ d.createdAt }}</div>
            <p style="margin:0;font-size:15px;color:var(--sa-ink-muted);line-height:1.6;">{{ d.content }}</p>
            <div v-if="d.images?.length" style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
              <img v-for="(img, i) in d.images" :key="i" :src="img" style="width:100px;height:100px;object-fit:cover;border-radius:var(--sa-radius-sm);" />
            </div>
          </div>
        </div>
        <div v-else class="sa-empty" style="padding:2rem 1rem;">
          <div class="sa-empty__icon">📋</div>
          <p class="sa-empty__text">暂无动态</p>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.skeleton-detail {
  max-width: 720px;
  margin: 0 auto;
}
</style>
