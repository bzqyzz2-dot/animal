<script setup>
import { ref, watch, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { fetchArticleById, deleteArticle } from '@/api/article.api.js'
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
const newComment = ref('')
const commentErr = ref('')
const posting = ref(false)
const actionLoading = ref(false)

const canModify = computed(() => {
  if (!auth.isLoggedIn || !detail.value) return false
  return auth.user?.userId === detail.value.userId || auth.user?.role === 'ADMIN'
})

const categoryLabel = (cat) => {
  const found = appConfig.formOptions.articleCategories.find(c => c.value === cat)
  return found ? found.label : cat
}

async function load() {
  const id = Number(route.params.id)
  loading.value = true; err.value = ''
  try {
    detail.value = await fetchArticleById(id)
    const list = await fetchComments({ module: appConfig.commentModules.article, targetId: id })
    comments.value = Array.isArray(list) ? list : []
  } catch (e) { err.value = e.message || '加载失败' } finally { loading.value = false }
}

async function submitComment() {
  commentErr.value = ''
  if (!auth.isLoggedIn) { commentErr.value = '请先登录'; return }
  const id = Number(route.params.id)
  if (!newComment.value.trim()) return
  posting.value = true
  try {
    await postComment({ module: appConfig.commentModules.article, targetId: id, content: newComment.value.trim() })
    newComment.value = ''
    const list = await fetchComments({ module: appConfig.commentModules.article, targetId: id })
    comments.value = Array.isArray(list) ? list : []
  } catch (e) { commentErr.value = e.message || '失败' } finally { posting.value = false }
}

onMounted(load)
watch(() => route.params.id, load)

async function handleDelete() {
  if (!confirm('确定删除这篇文章吗？此操作不可撤销。')) return
  actionLoading.value = true
  try { await deleteArticle(detail.value.id); router.push({ name: appConfig.routeNames.articleList }) }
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
          <span class="sa-badge sa-badge--primary" style="margin-bottom:12px;display:inline-block;">{{ categoryLabel(detail.category) }}</span>
          <h1 class="sa-display">{{ detail.title }}</h1>
          <p style="font-size:13px;color:var(--sa-ink-light);margin:8px 0 0;">{{ detail.publishedAt }}</p>
          <p v-if="detail.summary" style="margin-top:16px;padding:14px 18px;background:var(--sa-surface-warm);border-radius:var(--sa-radius-md);font-size:15px;color:var(--sa-ink-muted);line-height:1.6;">{{ detail.summary }}</p>
          <div style="margin-top:24px;white-space:pre-wrap;line-height:1.75;font-size:15px;color:var(--sa-ink-muted);">{{ detail.content }}</div>
        </div>

        <aside class="sa-detail__sidebar" v-if="canModify">
          <div class="sa-detail__sidebar-inner">
            <button type="button" class="sa-btn sa-btn--ghost sa-btn--sm" :disabled="actionLoading" @click="handleDelete" style="width:100%;">删除此文章</button>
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
          <textarea v-model="newComment" style="width:100%;min-height:80px;padding:10px 14px;border:1.5px solid var(--sa-border);border-radius:var(--sa-radius-md);font-family:inherit;font-size:14px;resize:vertical;background:var(--sa-bg-light);" placeholder="写点想法…" />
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
.sa-detail__main { min-width: 0; }
</style>
