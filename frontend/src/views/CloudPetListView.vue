<template>
  <div class="cloud-pet-list">
    <el-container>
      <el-header height="60px">
        <h1 class="page-title">云养宠物</h1>
      </el-header>
      <el-main>
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12" :md="8" v-for="pet in cloudPets" :key="pet.id" class="mb-4">
            <el-card :body-style="{ padding: '0px' }" shadow="hover">
              <img :src="pet.avatar" class="card-img" :alt="pet.name" />
              <div class="card-body">
                <h3 class="card-title">{{ pet.name }}</h3>
                <p class="card-story">{{ pet.story }}</p>
                <div class="card-footer">
                  <span class="daily-cost">每日所需: ¥{{ pet.dailyCost }}</span>
                  <el-button type="primary" @click="goToDetail(pet.id)">了解详情</el-button>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>
        <div v-if="cloudPets.length === 0" class="empty-state">
          <el-empty description="暂无云养宠物" />
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getCloudPets } from '@/api/cloud.api.js'
import { appConfig } from '@/config/app.config.js'

const router = useRouter()
const cloudPets = ref([])

onMounted(async () => {
  try {
    const list = await getCloudPets()
    cloudPets.value = Array.isArray(list) ? list : []
  } catch (error) {
    console.error('获取云养宠物列表失败:', error)
  }
})

const goToDetail = (id) => {
  router.push({
    name: appConfig.routeNames.cloudPetDetail,
    params: { id }
  })
}
</script>

<style scoped>
.cloud-pet-list {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.page-title {
  margin: 0;
  line-height: 60px;
  color: #333;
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

.card-story {
  margin: 0 0 15px 0;
  font-size: 14px;
  color: #666;
  line-height: 1.4;
  height: 70px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.daily-cost {
  font-size: 14px;
  color: #ff6b6b;
  font-weight: bold;
}

.empty-state {
  margin-top: 50px;
  text-align: center;
}

.mb-4 {
  margin-bottom: 20px;
}
</style>