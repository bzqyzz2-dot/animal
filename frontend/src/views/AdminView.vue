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
    users.value.forEach((u) => { if (!u.status) u.status = 'ENABLED' })
  } catch (error) {
    ElMessage.error('无权限或加载失败')
  } finally { loading.value = false }
})

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleString()
}

const roleLabel = (r) => {
  if (r === 'ADMIN') return '管理员'
  if (r === 'EDITOR') return '编辑'
  return '普通用户'
}

const saveUser = async (user) => {
  try {
    await adminApi.updateUser(user.id, { role: user.role, status: user.status })
    ElMessage.success('用户信息更新成功')
  } catch (error) {
    ElMessage.error(error.message || '更新失败')
  }
}
</script>

<template>
  <div class="sa-page">
    <h1 class="sa-h1">后台管理</h1>
    <p class="sa-muted">用户管理与权限分配</p>

    <div v-if="loading" style="margin-top:var(--sa-space-lg);">
      <div v-for="n in 5" :key="n" style="display:flex;gap:var(--sa-space-md);padding:12px 0;border-bottom:1px solid var(--sa-border-light);">
        <div class="sa-skeleton" style="width:60px;height:32px;" />
        <div class="sa-skeleton sa-skeleton--text" style="flex:1;" />
        <div class="sa-skeleton sa-skeleton--text" style="width:80px;" />
        <div class="sa-skeleton sa-skeleton--text" style="width:60px;" />
      </div>
    </div>

    <div v-else class="sa-card" style="margin-top:var(--sa-space-lg);padding:0;overflow:hidden;">
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <thead>
            <tr style="background:var(--sa-surface-warm);text-align:left;">
              <th style="padding:12px 16px;font-weight:600;color:var(--sa-ink);">ID</th>
              <th style="padding:12px 16px;font-weight:600;color:var(--sa-ink);">用户名</th>
              <th style="padding:12px 16px;font-weight:600;color:var(--sa-ink);">角色</th>
              <th style="padding:12px 16px;font-weight:600;color:var(--sa-ink);">状态</th>
              <th style="padding:12px 16px;font-weight:600;color:var(--sa-ink);">创建时间</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in users" :key="user.id" style="border-top:1px solid var(--sa-border-light);">
              <td style="padding:10px 16px;color:var(--sa-ink-light);font-size:13px;">{{ user.id }}</td>
              <td style="padding:10px 16px;font-weight:500;color:var(--sa-ink);">{{ user.username }}</td>
              <td style="padding:10px 16px;">
                <select :value="user.role" @change="user.role = ($event.target).value; saveUser(user)" style="padding:6px 10px;border:1.5px solid var(--sa-border);border-radius:var(--sa-radius-sm);font-size:13px;font-family:var(--sa-font-text);background:var(--sa-surface);">
                  <option value="USER">普通用户</option>
                  <option value="EDITOR">编辑</option>
                  <option value="ADMIN">管理员</option>
                </select>
              </td>
              <td style="padding:10px 16px;">
                <button
                  type="button"
                  class="sa-badge"
                  :class="user.status === 'ENABLED' ? 'sa-badge--success' : 'sa-badge--danger'"
                  style="border:none;cursor:pointer;font-family:inherit;"
                  @click="user.status = user.status === 'ENABLED' ? 'DISABLED' : 'ENABLED'; saveUser(user)"
                >
                  {{ user.status === 'ENABLED' ? '启用' : '禁用' }}
                </button>
              </td>
              <td style="padding:10px 16px;color:var(--sa-ink-light);font-size:13px;">{{ formatDate(user.createdAt) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
