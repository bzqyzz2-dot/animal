<template>
  <div class="cloud-interaction">
    <el-container>
      <el-header height="60px">
        <h1 class="page-title">云养互动</h1>
      </el-header>
      <el-main>
        <div v-if="loading" class="loading">
          <el-skeleton :rows="10" animated />
        </div>
        <div v-else>
          <el-alert
            v-if="adoption.payStatus && adoption.payStatus !== 'PAID'"
            type="warning"
            :closable="false"
            title="该云养订单尚未完成模拟支付，请回到宠物详情页完成支付流程后再互动。"
            class="mb-4"
          />
          <el-card shadow="hover">
            <div class="pet-info">
              <el-image :src="pet.avatar || ''" fit="cover" class="pet-avatar" />
              <div class="pet-details">
                <h2 class="pet-name">{{ pet.name || '云养宠物' }}</h2>
                <div class="pet-stats">
                  <el-statistic title="成长值" :value="adoption.growthValue" />
                  <el-statistic title="剩余天数" :value="remainingDays" />
                </div>
              </div>
            </div>
          </el-card>
          
          <el-card shadow="hover" class="mt-4">
            <template #header>
              <div class="card-header">
                <span>每日互动</span>
                <span class="interaction-count">今日剩余互动次数: {{ remainingInteractions }}</span>
              </div>
            </template>
            <el-row :gutter="20">
              <el-col :xs="24" :sm="8" v-for="action in appConfig.formOptions.cloudActions" :key="action.value" class="mb-4">
                <el-card shadow="hover" class="action-card" @click="interact(action.value)">
                  <div class="action-content">
                    <el-icon class="action-icon">{{ getActionIcon(action.value) }}</el-icon>
                    <h3 class="action-title">{{ action.label }}</h3>
                    <p class="action-desc">增加成长值: 10-30</p>
                  </div>
                </el-card>
              </el-col>
            </el-row>
          </el-card>
          
          <el-card shadow="hover" class="mt-4">
            <template #header>
              <div class="card-header">
                <span>互动记录</span>
              </div>
            </template>
            <div v-if="interactions.length > 0">
              <el-timeline>
                <el-timeline-item
                  v-for="(interaction, index) in interactions"
                  :key="index"
                  :timestamp="formatDate(interaction.createdAt)"
                  placement="top"
                >
                  <el-card>
                    <div class="interaction-content">
                      <span class="action-type">{{ getActionLabel(interaction.actionType) }}</span>
                      <span class="growth-delta">+{{ interaction.growthDelta }} 成长值</span>
                    </div>
                  </el-card>
                </el-timeline-item>
              </el-timeline>
            </div>
            <div v-else>
              <el-empty description="暂无互动记录" />
            </div>
          </el-card>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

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
  const diffTime = Math.abs(endDate - today)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
})

onMounted(async () => {
  const adoptionId = Number(route.params.id)
  try {
    const list = await getMyCloudPets()
    const row = Array.isArray(list) ? list.find((item) => item.id === adoptionId) : null
    if (!row) {
      ElMessage.error('未找到云养记录')
      loading.value = false
      return
    }
    adoption.value = row
    if (row.petId) {
      pet.value = await getCloudPetDetail(row.petId)
    }
    interactions.value = []
  } catch (error) {
    console.error('获取云养信息失败:', error)
    ElMessage.error('加载失败')
  } finally {
    loading.value = false
  }
})

const getActionIcon = (actionType) => {
  switch (actionType) {
    case 'FEED':
      return 'el-icon-s-food'
    case 'CLEAN':
      return 'el-icon-s-flag'
    case 'PLAY':
      return 'el-icon-s-unfold'
    default:
      return 'el-icon-s-operation'
  }
}

const getActionLabel = (actionType) => {
  const action = appConfig.formOptions.cloudActions.find(item => item.value === actionType)
  return action ? action.label : actionType
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleString()
}

const interact = async (actionType) => {
  const adoptionId = Number(route.params.id)
  try {
    const res = await interactWithCloudPet(adoptionId, actionType)
    interactions.value.unshift({
      actionType,
      growthDelta: res.growthDelta,
      createdAt: new Date().toISOString()
    })
    adoption.value.growthValue = (adoption.value.growthValue || 0) + res.growthDelta
    remainingInteractions.value = Math.max(0, remainingInteractions.value - 1)
    ElMessage.success(`互动成功！+${res.growthDelta} 成长值`)
  } catch (error) {
    console.error('互动失败:', error)
    ElMessage.error(error.message || '互动失败')
  }
}
</script>

<style scoped>
.cloud-interaction {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.page-title {
  margin: 0;
  line-height: 60px;
  color: #333;
}

.loading {
  margin: 20px 0;
}

.pet-info {
  display: flex;
  gap: 20px;
}

.pet-avatar {
  width: 200px;
  height: 200px;
  border-radius: 8px;
}

.pet-details {
  flex: 1;
}

.pet-name {
  margin: 0 0 20px 0;
  font-size: 24px;
  font-weight: bold;
  color: #333;
}

.pet-stats {
  display: flex;
  gap: 30px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.interaction-count {
  font-size: 14px;
  color: #666;
}

.action-card {
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.action-content {
  text-align: center;
  padding: 20px;
}

.action-icon {
  font-size: 48px;
  color: #409eff;
  margin-bottom: 10px;
}

.action-title {
  margin: 0 0 5px 0;
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.action-desc {
  margin: 0;
  font-size: 14px;
  color: #666;
}

.mt-4 {
  margin-top: 20px;
}

.mb-4 {
  margin-bottom: 20px;
}

.interaction-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.action-type {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.growth-delta {
  font-size: 16px;
  font-weight: bold;
  color: #67c23a;
}
</style>