<script setup>
import { ref, watch, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { fetchAdoptionById, deleteAdoption } from '@/api/adoption.api.js'
import { fetchComments, postComment } from '@/api/comment.api.js'
import { useAuthStore } from '@/stores/auth.store.js'
import { appConfig } from '@/config/app.config.js'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const detail = ref(null)
const comments = ref([])
const loading = ref(false)
const err = ref('')
const images = ref([])

const newComment = ref('')
const commentErr = ref('')
const posting = ref(false)
const actionLoading = ref(false)

function statusLabel(s) {
  const found = appConfig.formOptions.adoptionStatuses.find(o => o.value === s)
  return found ? found.label : s
}

function statusClass(s) {
  if (s === 'AVAILABLE') return 'sa-badge--success'
  if (s === 'ADOPTED') return 'sa-badge--info'
  return 'sa-badge--warning'
}

const canModify = computed(() => {
  if (!auth.isLoggedIn || !detail.value) return false
  return auth.user?.userId === detail.value.userId || auth.user?.role === 'ADMIN'
})

async function loadDetail() {
  const id = Number(route.params.id)
  if (!Number.isFinite(id)) { err.value = '无效的 ID'; return }
  loading.value = true; err.value = ''
  try {
    detail.value = await fetchAdoptionById(id)
    if (detail.value.imagesJson) {
      try { images.value = JSON.parse(detail.value.imagesJson) } catch { images.value = [] }
    }
    await loadComments(id)
  } catch (e) {
    err.value = e.message || '加载失败'; detail.value = null
  } finally { loading.value = false }
}

async function loadComments(targetId) {
  try {
    const list = await fetchComments({ module: appConfig.commentModules.adoption, targetId })
    comments.value = Array.isArray(list) ? list : []
  } catch { comments.value = [] }
}

async function submitComment() {
  commentErr.value = ''
  if (!auth.isLoggedIn) { commentErr.value = '请先登录'; return }
  const id = Number(route.params.id)
  if (!newComment.value.trim()) { commentErr.value = '请输入内容'; return }
  posting.value = true
  try {
    await postComment({ module: appConfig.commentModules.adoption, targetId: id, content: newComment.value.trim() })
    newComment.value = ''; await loadComments(id)
  } catch (e) { commentErr.value = e.message || '发送失败' } finally { posting.value = false }
}

onMounted(loadDetail)
watch(() => route.params.id, () => loadDetail())

async function handleDelete() {
  if (!confirm('确定删除这条领养信息吗？此操作不可撤销。')) return
  actionLoading.value = true
  try { await deleteAdoption(detail.value.id); router.push({ name: appConfig.routeNames.adoptionList }) }
  catch (e) { err.value = e.message || '删除失败' } finally { actionLoading.value = false }
}
</script>

<template>
  <div class="sa-page">
    <p v-if="loading" class="sa-muted">加载中…</p>
    <p v-else-if="err" class="sa-err">{{ err }}</p>

    <template v-else-if="detail">
      <div class="sa-detail">
        <div class="sa-detail__main">
          <div v-if="images.length" class="sa-detail__hero">
            <img :src="images[0]" :alt="detail.name" />
          </div>
          <div v-if="images.length > 1" class="sa-img-grid" style="margin-top:12px;">
            <img v-for="(src, idx) in images.slice(1)" :key="idx" :src="src" :alt="detail.name" />
          </div>
          <h1 class="sa-display" style="margin-top:24px;">{{ detail.name }}</h1>
          <p style="font-size:15px;color:var(--sa-ink-muted);margin:8px 0 0;">
            {{ detail.species }}<span v-if="detail.city"> · {{ detail.city }}</span><span v-if="detail.district"> {{ detail.district }}</span>
          </p>
          <p style="margin-top:20px;white-space:pre-wrap;line-height:1.7;color:var(--sa-ink-muted);">{{ detail.description || '暂无描述' }}</p>
        </div>

        <aside class="sa-detail__sidebar">
          <div class="sa-detail__sidebar-inner">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
              <span class="sa-badge" :class="statusClass(detail.status)">{{ statusLabel(detail.status) }}</span>
              <span style="font-size:13px;color:var(--sa-ink-light);">{{ detail.createdAt }}</span>
            </div>
            <div v-if="auth.isLoggedIn && detail.contactPhone" style="padding:12px;background:var(--sa-surface-warm);border-radius:var(--sa-radius-sm);margin-bottom:12px;">
              <span style="font-size:12px;color:var(--sa-ink-light);">联系方式</span>
              <p style="margin:4px 0 0;font-weight:600;color:var(--sa-ink);">{{ detail.contactPhone }}</p>
            </div>
            <p v-else-if="!auth.isLoggedIn" style="font-size:13px;color:var(--sa-ink-light);">登录后可查看联系方式</p>
            <div v-if="canModify" style="margin-top:12px;">
              <button type="button" class="sa-btn sa-btn--ghost sa-btn--sm" :disabled="actionLoading" @click="handleDelete" style="width:100%;">删除此信息</button>
            </div>
          </div>
        </aside>
      </div>

      <section style="margin-top:var(--sa-space-xxl);max-width:720px;">
        <h2 class="sa-h2">评论 ({{ comments.length }})</h2>
        <div v-for="c in comments" :key="c.id" class="sa-comment">
          <div class="sa-comment__meta">
            <span class="sa-comment__author">{{ c.nickname || '用户' + c.userId }}</span>
            <span class="sa-comment__time">{{ c.createdAt }}</span>
          </div>
          <p class="sa-comment__body">{{ c.content }}</p>
        </div>
        <div v-if="auth.isLoggedIn" style="margin-top:16px;">
          <textarea v-model="newComment" style="width:100%;min-height:80px;padding:10px 14px;border:1.5px solid var(--sa-border);border-radius:var(--sa-radius-md);font-family:inherit;font-size:14px;resize:vertical;background:var(--sa-bg-light);" placeholder="写点想对它说的话…" />
          <div style="display:flex;justify-content:flex-end;margin-top:8px;">
            <button type="button" class="sa-btn sa-btn--primary sa-btn--sm" :disabled="posting" @click="submitComment">{{ posting ? '发送中…' : '发表评论' }}</button>
          </div>
          <p v-if="commentErr" class="sa-err" style="margin-top:4px;">{{ commentErr }}</p>
        </div>
        <p v-else style="font-size:13px;color:var(--sa-ink-light);margin-top:16px;">登录后可发表评论</p>
      </section>
    </template>
  </div>
</template>

<style scoped>
.sa-detail__main {
  min-width: 0;
}
</style>
