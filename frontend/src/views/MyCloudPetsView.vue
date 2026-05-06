<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getMyCloudPets, getCloudPetDetail, submitCloudRealApply } from '@/api/cloud.api.js'
import { appConfig } from '@/config/app.config.js'

const router = useRouter()
const cloudPets = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const list = await getMyCloudPets()
    const base = Array.isArray(list) ? list : []
    const rows = []
    for (const a of base) {
      let pet = {}
      try { pet = await getCloudPetDetail(a.petId) } catch { pet = { name: '宠物', avatar: '' } }
      rows.push({ ...a, pet })
    }
    cloudPets.value = rows
  } catch (error) {
    ElMessage.error('请先登录')
  } finally { loading.value = false }
})

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString()
}

const goToInteraction = (adoptionId) => {
  router.push({ name: appConfig.routeNames.cloudInteraction, params: { id: adoptionId } })
}

const applyAdoption = async (adoptionId) => {
  try {
    const { value } = await ElMessageBox.prompt('请填写家庭情况与领养动机', '申请真实领养', {
      inputType: 'textarea',
      confirmButtonText: '提交',
      cancelButtonText: '取消'
    })
    await submitCloudRealApply(adoptionId, { applicantName: '云养用户', phone: '待管理员联系确认', familyInfo: value || '' })
    ElMessage.success('意向已提交，请等待工作人员联系')
  } catch (e) {
    if (e !== 'cancel') ElMessage.error(e.message || '提交失败')
  }
}

const goToCloudPetList = () => router.push({ name: appConfig.routeNames.cloudPetList })
</script>

<template>
  <div class="sa-page">
    <h1 class="sa-h1">我的云养</h1>
    <p class="sa-muted">查看你正在云养的动物，继续每日互动</p>

    <div v-if="loading" class="skeleton-grid" style="margin-top:var(--sa-space-lg);">
      <div v-for="n in 6" :key="n">
        <div class="sa-skeleton sa-skeleton--image" />
        <div style="padding:12px 0;"><div class="sa-skeleton sa-skeleton--text" /><div class="sa-skeleton sa-skeleton--text" style="width:60%;margin-top:4px;" /></div>
      </div>
    </div>

    <div v-else-if="!loading && !cloudPets.length" class="sa-empty" style="margin-top:var(--sa-space-xxl);">
      <div class="sa-empty__icon">☁️</div>
      <p class="sa-empty__text">暂无云养宠物</p>
      <button type="button" class="sa-btn sa-btn--primary sa-btn--sm sa-empty__action" @click="goToCloudPetList">去云养</button>
    </div>

    <div v-else class="photo-grid" style="margin-top:var(--sa-space-lg);">
      <div v-for="item in cloudPets" :key="item.id" class="sa-photo-card">
        <div class="sa-photo-card__img">
          <img :src="item.pet?.avatar || ''" :alt="item.pet?.name || ''" />
        </div>
        <div class="sa-photo-card__body">
          <h3 class="sa-photo-card__title">{{ item.pet?.name || '加载中…' }}</h3>
          <div style="display:flex;align-items:center;gap:8px;margin:4px 0;">
            <span class="sa-badge" :class="item.payStatus === 'PAID' ? 'sa-badge--success' : 'sa-badge--warning'">{{ item.payStatus === 'PAID' ? '已支付' : '待支付' }}</span>
          </div>
          <p class="sa-photo-card__sub">{{ formatDate(item.startDate) }} - {{ formatDate(item.endDate) }}</p>
          <p class="sa-photo-card__sub">成长值：{{ item.growthValue }}</p>
          <div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap;">
            <button type="button" class="sa-btn sa-btn--primary sa-btn--sm" :disabled="item.payStatus !== 'PAID'" @click.stop="goToInteraction(item.id)">互动</button>
            <button v-if="item.payStatus === 'PAID' && item.growthValue >= 1000" type="button" class="sa-btn sa-btn--pearl sa-btn--sm" @click.stop="applyAdoption(item.id)">申请真实领养</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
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
