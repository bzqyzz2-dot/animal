<script setup>
/**
 * 领养详情 + 评论
 */
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { fetchAdoptionById } from '@/api/adoption.api.js'
import { fetchComments, postComment } from '@/api/comment.api.js'
import { useAuthStore } from '@/stores/auth.store.js'
import { appConfig } from '@/config/app.config.js'

const route = useRoute()
const auth = useAuthStore()

const detail = ref(null)
const comments = ref([])
const loading = ref(false)
const err = ref('')

const newComment = ref('')
const commentErr = ref('')
const posting = ref(false)

async function loadDetail() {
  const id = Number(route.params.id)
  if (!Number.isFinite(id)) {
    err.value = '无效的 ID'
    return
  }
  loading.value = true
  err.value = ''
  try {
    detail.value = await fetchAdoptionById(id)
    await loadComments(id)
  } catch (e) {
    err.value = e.message || '加载失败'
    detail.value = null
  } finally {
    loading.value = false
  }
}

async function loadComments(targetId) {
  try {
    const list = await fetchComments({
      module: appConfig.commentModules.adoption,
      targetId
    })
    comments.value = Array.isArray(list) ? list : []
  } catch {
    comments.value = []
  }
}

async function submitComment() {
  commentErr.value = ''
  if (!auth.isLoggedIn) {
    commentErr.value = '请先登录'
    return
  }
  const id = Number(route.params.id)
  if (!newComment.value.trim()) {
    commentErr.value = '请输入内容'
    return
  }
  posting.value = true
  try {
    await postComment({
      module: appConfig.commentModules.adoption,
      targetId: id,
      content: newComment.value.trim()
    })
    newComment.value = ''
    await loadComments(id)
  } catch (e) {
    commentErr.value = e.message || '发送失败'
  } finally {
    posting.value = false
  }
}

onMounted(loadDetail)
watch(
  () => route.params.id,
  () => loadDetail()
)
</script>

<template>
  <div class="sa-page">
    <p v-if="loading" class="sa-muted">加载中…</p>
    <p v-else-if="err" class="sa-err">{{ err }}</p>

    <template v-else-if="detail">
      <article class="sa-card detail-card">
        <div class="detail-head">
          <h1 class="sa-h1 detail-title">{{ detail.name }}</h1>
          <span class="sa-tag">{{ detail.status }}</span>
        </div>
        <p class="detail-meta">
          {{ detail.species }}
          <span v-if="detail.city"> · {{ detail.city }}</span>
          <span v-if="detail.district"> {{ detail.district }}</span>
        </p>
        <p class="detail-desc">{{ detail.description || '暂无描述' }}</p>
        <p v-if="auth.isLoggedIn && detail.contactPhone" class="detail-contact">
          联系方式：<strong>{{ detail.contactPhone }}</strong>
        </p>
        <p v-else-if="!auth.isLoggedIn" class="sa-muted">登录后可查看发布者联系方式</p>
      </article>

      <section class="sa-card comment-card">
        <h2 class="sa-h2">评论</h2>
        <ul class="comments">
          <li v-for="c in comments" :key="c.id" class="comment-line">
            <span class="comment-line__user">用户 #{{ c.userId }}</span>
            <span class="comment-line__text">{{ c.content }}</span>
          </li>
        </ul>

        <div v-if="auth.isLoggedIn" class="comment-form">
          <textarea
            v-model="newComment"
            class="comment-input"
            rows="3"
            placeholder="写点想对它说的话…"
          />
          <button type="button" class="sa-btn sa-btn--primary" :disabled="posting" @click="submitComment">
            {{ posting ? '发送中…' : '发表评论' }}
          </button>
          <p v-if="commentErr" class="sa-err">{{ commentErr }}</p>
        </div>
        <p v-else class="sa-muted">登录后可发表评论</p>
      </section>
    </template>
  </div>
</template>

<style scoped>
.detail-card {
  margin-bottom: 1.25rem;
}

.detail-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.detail-title {
  margin: 0;
}

.detail-meta {
  margin: 0.5rem 0 0;
  color: var(--sa-ink-muted, #5a6560);
  font-size: 0.92rem;
}

.detail-desc {
  margin: 1rem 0 0;
  white-space: pre-wrap;
  line-height: 1.65;
}

.detail-contact {
  margin: 1rem 0 0;
  padding: 0.75rem 1rem;
  background: rgba(45, 106, 79, 0.06);
  border-radius: var(--sa-radius-sm, 10px);
}

.comment-card .comments {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem;
}

.comment-line {
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--sa-border, rgba(45, 106, 79, 0.12));
}

.comment-line__user {
  display: block;
  font-size: 0.78rem;
  color: var(--sa-ink-muted, #5a6560);
  margin-bottom: 0.25rem;
}

.comment-input {
  width: 100%;
  margin-bottom: 0.65rem;
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--sa-border);
  border-radius: var(--sa-radius-sm, 10px);
  font-family: inherit;
  background: #fafdfb;
}

.comment-input:focus {
  outline: none;
  border-color: var(--sa-primary);
}
</style>
