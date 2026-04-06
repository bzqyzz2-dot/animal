<script setup>
/**
 * 文章详情 + 评论（文章由编辑发布，普通用户可浏览与评论）
 */
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { fetchArticleById } from '@/api/article.api.js'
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

async function load() {
  const id = Number(route.params.id)
  loading.value = true
  err.value = ''
  try {
    detail.value = await fetchArticleById(id)
    const list = await fetchComments({
      module: appConfig.commentModules.article,
      targetId: id
    })
    comments.value = Array.isArray(list) ? list : []
  } catch (e) {
    err.value = e.message || '加载失败'
  } finally {
    loading.value = false
  }
}

async function submitComment() {
  commentErr.value = ''
  if (!auth.isLoggedIn) {
    commentErr.value = '请先登录'
    return
  }
  const id = Number(route.params.id)
  if (!newComment.value.trim()) return
  posting.value = true
  try {
    await postComment({
      module: appConfig.commentModules.article,
      targetId: id,
      content: newComment.value.trim()
    })
    newComment.value = ''
    const list = await fetchComments({
      module: appConfig.commentModules.article,
      targetId: id
    })
    comments.value = Array.isArray(list) ? list : []
  } catch (e) {
    commentErr.value = e.message || '失败'
  } finally {
    posting.value = false
  }
}

onMounted(load)
watch(() => route.params.id, load)
</script>

<template>
  <section>
    <p v-if="loading">加载中…</p>
    <p v-else-if="err" class="err">{{ err }}</p>
    <article v-else-if="detail">
      <h2>{{ detail.title }}</h2>
      <p class="meta">{{ detail.category }} · {{ detail.publishedAt }}</p>
      <pre class="content">{{ detail.content }}</pre>
      <h3>评论</h3>
      <ul class="comments">
        <li v-for="c in comments" :key="c.id">#{{ c.userId }} {{ c.content }}</li>
      </ul>
      <div v-if="auth.isLoggedIn">
        <textarea v-model="newComment" rows="3" />
        <button type="button" :disabled="posting" @click="submitComment">发表</button>
        <p v-if="commentErr" class="err">{{ commentErr }}</p>
      </div>
    </article>
  </section>
</template>

<style scoped>
.content {
  white-space: pre-wrap;
  line-height: 1.6;
}
.meta {
  color: #666;
}
.comments {
  list-style: none;
  padding: 0;
}
.err {
  color: #c62828;
}
</style>
