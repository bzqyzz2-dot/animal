<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getMyCloudPets, interactWithCloudPet, getCloudPetDetail } from '@/api/cloud.api.js'
import { appConfig } from '@/config/app.config.js'

const route = useRoute()
const adoption = ref({ growthValue: 0, petId: null, payStatus: '' })
const pet = ref({ name: '', avatar: '' })
const interactions = ref([])
const loading = ref(true)
const remainingInteractions = ref(9)

const remainingDays = computed(() => {
  if (!adoption.value.endDate) return 0
  const endDate = new Date(adoption.value.endDate)
  const today = new Date()
  return Math.ceil(Math.abs(endDate - today) / (1000 * 60 * 60 * 24))
})

onMounted(async () => {
  const adoptionId = Number(route.params.id)
  try {
    const list = await getMyCloudPets()
    const row = Array.isArray(list) ? list.find((item) => item.id === adoptionId) : null
    if (!row) { ElMessage.error('未找到云养记录'); loading.value = false; return }
    adoption.value = row
    if (row.petId) pet.value = await getCloudPetDetail(row.petId)
    interactions.value = []
  } catch (error) { ElMessage.error('加载失败') } finally { loading.value = false }
})

const getActionLabel = (actionType) => {
  const action = appConfig.formOptions.cloudActions.find(item => item.value === actionType)
  return action ? action.label : actionType
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleString()
}

const interact = async (actionType) => {
  const adoptionId = Number(route.params.id)
  try {
    const res = await interactWithCloudPet(adoptionId, actionType)
    interactions.value.unshift({ actionType, growthDelta: res.growthDelta, createdAt: new Date().toISOString() })
    adoption.value.growthValue = (adoption.value.growthValue || 0) + res.growthDelta
    remainingInteractions.value = Math.max(0, remainingInteractions.value - 1)
    ElMessage.success(`互动成功！+${res.growthDelta} 成长值`)
  } catch (error) { ElMessage.error(error.message || '互动失败') }
}
</script>

<template>
  <div class="sa-page">
    <h1 class="sa-h1">云养互动</h1>

    <div v-if="loading" style="margin-top:var(--sa-space-lg);">
      <div class="sa-skeleton sa-skeleton--image" style="aspect-ratio:16/9;max-width:480px;" />
      <div class="sa-skeleton sa-skeleton--title" style="margin-top:16px;max-width:320px;" />
    </div>

    <template v-else>
      <div v-if="adoption.payStatus && adoption.payStatus !== 'PAID'" class="sa-card" style="margin-top:var(--sa-space-lg);background:var(--sa-warning-bg);border-color:transparent;">
        <p style="margin:0;font-size:14px;color:var(--sa-warning-text);">该云养订单尚未完成支付，请回到宠物详情页完成支付后再互动。</p>
      </div>

      <div style="display:flex;gap:var(--sa-space-xl);margin-top:var(--sa-space-lg);flex-wrap:wrap;">
        <div style="flex-shrink:0;">
          <img :src="pet.avatar" :alt="pet.name" style="width:200px;height:200px;object-fit:cover;border-radius:var(--sa-radius-lg);" />
        </div>
        <div style="flex:1;min-width:200px;">
          <h2 style="font-size:24px;font-weight:700;margin:0;">{{ pet.name || '云养宠物' }}</h2>
          <div style="display:flex;gap:var(--sa-space-xl);margin-top:var(--sa-space-md);">
            <div><span style="font-size:12px;color:var(--sa-ink-light);">成长值</span><p style="font-size:24px;font-weight:700;color:var(--sa-primary);margin:0;">{{ adoption.growthValue }}</p></div>
            <div><span style="font-size:12px;color:var(--sa-ink-light);">剩余天数</span><p style="font-size:24px;font-weight:700;color:var(--sa-ink);margin:0;">{{ remainingDays }}</p></div>
          </div>
        </div>
      </div>

      <section style="margin-top:var(--sa-space-xxl);">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--sa-space-md);">
          <h2 class="sa-h2" style="margin:0;">每日互动</h2>
          <span style="font-size:13px;color:var(--sa-ink-light);">今日剩余 {{ remainingInteractions }} 次</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:var(--sa-space-md);">
          <div
            v-for="action in appConfig.formOptions.cloudActions"
            :key="action.value"
            class="sa-card sa-card--hover"
            style="text-align:center;cursor:pointer;padding:var(--sa-space-xl) var(--sa-space-md);"
            @click="interact(action.value)"
          >
            <div style="font-size:36px;margin-bottom:8px;">{{ action.value === 'FEED' ? '🍖' : action.value === 'CLEAN' ? '🧹' : '⚽' }}</div>
            <h3 style="font-size:16px;font-weight:600;color:var(--sa-ink);margin:0 0 4px;">{{ action.label }}</h3>
            <p style="font-size:12px;color:var(--sa-ink-light);margin:0;">增加成长值 10-30</p>
          </div>
        </div>
      </section>

      <section style="margin-top:var(--sa-space-xxl);">
        <h2 class="sa-h2">互动记录</h2>
        <div v-if="interactions.length" style="display:flex;flex-direction:column;gap:var(--sa-space-sm);margin-top:var(--sa-space-md);">
          <div v-for="(item, idx) in interactions" :key="idx" class="sa-card" style="display:flex;align-items:center;justify-content:space-between;padding:var(--sa-space-sm) var(--sa-space-md);">
            <div>
              <span style="font-size:15px;font-weight:600;color:var(--sa-ink);">{{ getActionLabel(item.actionType) }}</span>
              <span style="font-size:12px;color:var(--sa-ink-light);margin-left:8px;">{{ formatDate(item.createdAt) }}</span>
            </div>
            <span style="font-size:16px;font-weight:600;color:var(--sa-ok);">+{{ item.growthDelta }}</span>
          </div>
        </div>
        <div v-else class="sa-empty" style="padding:2rem 1rem;">
          <div class="sa-empty__icon">📋</div>
          <p class="sa-empty__text">暂无互动记录</p>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
@media (max-width: 640px) {
  .sa-h2 { font-size: 20px; }
}
</style>
