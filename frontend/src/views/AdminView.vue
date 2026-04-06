<template>
  <div class="admin">
    <el-container>
      <el-header height="60px">
        <h1 class="page-title">后台管理</h1>
      </el-header>
      <el-main>
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>用户管理</span>
            </div>
          </template>
          <div v-if="loading" class="loading">
            <el-skeleton :rows="10" animated />
          </div>
          <div v-else>
            <el-table :data="users" style="width: 100%">
              <el-table-column prop="id" label="ID" width="80" />
              <el-table-column prop="username" label="用户名" />
              <el-table-column prop="role" label="角色">
                <template #default="scope">
                  <el-select v-model="scope.row.role" @change="saveUser(scope.row)">
                    <el-option label="普通用户" value="USER" />
                    <el-option label="编辑" value="EDITOR" />
                    <el-option label="管理员" value="ADMIN" />
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column prop="status" label="状态">
                <template #default="scope">
                  <el-switch
                    v-model="scope.row.status"
                    active-value="ENABLED"
                    inactive-value="DISABLED"
                    @change="saveUser(scope.row)"
                  />
                </template>
              </el-table-column>
              <el-table-column prop="createdAt" label="创建时间" width="200">
                <template #default="scope">
                  {{ formatDate(scope.row.createdAt) }}
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-card>
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import * as adminApi from '@/api/admin.api.js'

const users = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const list = await adminApi.getUsers()
    users.value = Array.isArray(list) ? list : []
    users.value.forEach((u) => {
      if (!u.status) u.status = 'ENABLED'
    })
  } catch (error) {
    console.error('获取用户列表失败:', error)
    ElMessage.error('无权限或加载失败')
  } finally {
    loading.value = false
  }
})

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleString()
}

const saveUser = async (user) => {
  try {
    await adminApi.updateUser(user.id, {
      role: user.role,
      status: user.status
    })
    ElMessage.success('用户信息更新成功')
  } catch (error) {
    console.error('更新用户信息失败:', error)
    ElMessage.error(error.message || '更新失败')
  }
}
</script>

<style scoped>
.admin {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.page-title {
  margin: 0;
  line-height: 60px;
  color: #333;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.loading {
  margin: 20px 0;
}
</style>