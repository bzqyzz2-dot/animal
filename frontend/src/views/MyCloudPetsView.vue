<template>
  <div class="my-cloud-pets">
    <el-container>
      <el-header height="60px">
        <h1 class="page-title">我的云养</h1>
      </el-header>
      <el-main>
        <div v-if="loading" class="loading">
          <el-skeleton :rows="10" animated />
        </div>
        <div v-else>
          <el-row :gutter="20">
            <el-col :xs="24" :sm="12" :md="8" v-for="adoption in cloudPets" :key="adoption.id" class="mb-4">
              <el-card :body-style="{ padding: '0px' }" shadow="hover">
                <img :src="adoption.pet?.avatar || ''" class="card-img" :alt="adoption.pet?.name || ''" />
                <div class="card-body">
                  <h3 class="card-title">{{ adoption.pet?.name || '加载中…' }}</h3>
                  <el-tag size="small" class="mb-2" :type="adoption.payStatus === 'PAID' ? 'success' : 'warning'">
                    {{ adoption.payStatus === 'PAID' ? '已支付' : '待支付' }}
                  </el-tag>
                  <div class="card-info">
                    <p class="info-item">开始时间: {{ formatDate(adoption.startDate) }}</p>
                    <p class="info-item">结束时间: {{ formatDate(adoption.endDate) }}</p>
                    <p class="info-item">成长值: {{ adoption.growthValue }}</p>
                  </div>
                  <div class="card-footer">
                    <el-button type="primary" :disabled="adoption.payStatus !== 'PAID'" @click="goToInteraction(adoption.id)">
                      互动
                    </el-button>
                    <el-button
                      v-if="adoption.payStatus === 'PAID' && adoption.growthValue >= 1000"
                      type="success"
                      @click="applyAdoption(adoption.id)"
                    >
                      申请真实领养
                    </el-button>
                  </div>
                </div>
              </el-card>
            </el-col>
          </el-row>
          <div v-if="cloudPets.length === 0" class="empty-state">
            <el-empty description="暂无云养宠物" />
            <el-button type="primary" @click="goToCloudPetList">去云养</el-button>
          </div>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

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
      try {
        pet = await getCloudPetDetail(a.petId)
      } catch {
        pet = { name: '宠物', avatar: '' }
      }
      rows.push({ ...a, pet })
    }
    cloudPets.value = rows
  } catch (error) {
    console.error('获取我的云养宠物失败:', error)
    ElMessage.error('请先登录')
  } finally {
    loading.value = false
  }
})

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString()
}

const goToInteraction = (adoptionId) => {
  router.push({
    name: appConfig.routeNames.cloudInteraction,
    params: { id: adoptionId }
  })
}

const applyAdoption = async (adoptionId) => {
  try {
    const { value } = await ElMessageBox.prompt('请填写家庭情况与领养动机', '申请真实领养', {
      inputType: 'textarea',
      confirmButtonText: '提交',
      cancelButtonText: '取消'
    })
    await submitCloudRealApply(adoptionId, {
      applicantName: '云养用户',
      phone: '待管理员联系确认',
      familyInfo: value || ''
    })
    ElMessage.success('意向已提交，请等待工作人员联系')
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error(e.message || '提交失败')
    }
  }
}

const goToCloudPetList = () => {
  router.push({
    name: appConfig.routeNames.cloudPetList
  })
}
</script>

<style scoped>
.my-cloud-pets {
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

.card-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.card-body {
  padding: 15px;
}

.card-title {
  margin: 0 0 10px 0;
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.card-info {
  margin: 0 0 15px 0;
}

.info-item {
  margin: 5px 0;
  font-size: 14px;
  color: #666;
}

.card-footer {
  display: flex;
  gap: 10px;
}

.empty-state {
  margin-top: 50px;
  text-align: center;
}

.mb-4 {
  margin-bottom: 20px;
}
</style>