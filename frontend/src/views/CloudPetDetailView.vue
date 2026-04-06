<template>
  <div class="cloud-pet-detail">
    <el-container>
      <el-header height="60px">
        <h1 class="page-title">{{ pet.name }}</h1>
      </el-header>
      <el-main>
        <div v-if="loading" class="loading">
          <el-skeleton :rows="10" animated />
        </div>
        <div v-else>
          <el-card shadow="hover">
            <div class="pet-info">
              <el-image :src="pet.avatar || ''" fit="cover" class="pet-avatar" />
              <div class="pet-details">
                <h2 class="pet-name">{{ pet.name }}</h2>
                <p class="pet-story">{{ pet.story }}</p>
                <div class="pet-stats">
                  <el-statistic title="每日所需" :value="pet.dailyCost" suffix="元" />
                </div>
              </div>
            </div>
          </el-card>
          
          <el-card shadow="hover" class="mt-4">
            <template #header>
              <div class="card-header">
                <span>申请云养</span>
              </div>
            </template>
            <el-form :model="form" label-width="100px">
              <el-form-item label="云养时长">
                <el-radio-group v-model="form.duration">
                  <el-radio-button
                    v-for="item in appConfig.formOptions.cloudDuration"
                    :key="item.value"
                    :label="item.value"
                  >
                    {{ item.label }}
                  </el-radio-button>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="总费用">
                <el-input
                  v-model="totalCost"
                  readonly
                  type="number"
                  prefix-icon="el-icon-s-finance"
                />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="adoptPet" :loading="submitting">
                  {{ submitting ? '提交中...' : '申请云养' }}
                </el-button>
              </el-form-item>
            </el-form>
          </el-card>
          
          <el-card shadow="hover" class="mt-4">
            <template #header>
              <div class="card-header">
                <span>宠物动态</span>
              </div>
            </template>
            <div v-if="dynamics.length > 0">
              <el-timeline>
                <el-timeline-item
                  v-for="(dynamic, index) in dynamics"
                  :key="index"
                  :timestamp="dynamic.createdAt"
                  placement="top"
                >
                  <el-card>
                    <h4>{{ dynamic.content }}</h4>
                    <div v-if="dynamic.images && dynamic.images.length > 0" class="dynamic-images">
                      <el-image
                        v-for="(image, imgIndex) in dynamic.images"
                        :key="imgIndex"
                        :src="image"
                        fit="cover"
                        class="dynamic-image"
                      />
                    </div>
                  </el-card>
                </el-timeline-item>
              </el-timeline>
            </div>
            <div v-else>
              <el-empty description="暂无动态" />
            </div>
          </el-card>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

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
const form = ref({
  duration: '1'
})

const totalCost = computed(() => {
  const selectedDuration = appConfig.formOptions.cloudDuration.find(
    item => item.value === form.value.duration
  )
  const months = selectedDuration ? selectedDuration.months : 1
  const daily = Number(pet.value.dailyCost || 0)
  return (daily * months).toFixed(2)
})

onMounted(async () => {
  const id = route.params.id
  loading.value = true
  try {
    const [p, dlist] = await Promise.all([getCloudPetDetail(id), getCloudDynamics(id)])
    pet.value = p || {}
    dynamics.value = Array.isArray(dlist) ? dlist : []
  } catch (error) {
    console.error('获取云养宠物详情失败:', error)
    ElMessage.error('加载失败')
  } finally {
    loading.value = false
  }
})

const adoptPet = async () => {
  const id = route.params.id
  const selectedDuration = appConfig.formOptions.cloudDuration.find(
    item => item.value === form.value.duration
  )
  const months = selectedDuration ? selectedDuration.months : 1
  submitting.value = true
  try {
    const adoption = await adoptCloudPet(id, months)
    const pay = await payCallback({ adoptionId: adoption.id })
    ElMessage.success(`云养成功（模拟支付）证书：${pay.certificateNo || ''}`)
    router.push({
      name: appConfig.routeNames.myCloudPets
    })
  } catch (error) {
    console.error('云养申请失败:', error)
    ElMessage.error(error.message || '云养申请失败')
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.cloud-pet-detail {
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
  width: 300px;
  height: 300px;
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

.pet-story {
  margin: 0 0 20px 0;
  font-size: 16px;
  color: #666;
  line-height: 1.5;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.mt-4 {
  margin-top: 20px;
}

.dynamic-images {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.dynamic-image {
  width: 100px;
  height: 100px;
  border-radius: 4px;
}
</style>