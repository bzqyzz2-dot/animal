<script setup>
/**
 * 发布文章：仅 EDITOR / ADMIN 可成功（否则后端 403）
 */
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { createArticle } from '@/api/article.api.js'
import { useAuthStore } from '@/stores/auth.store.js'
import { appConfig } from '@/config/app.config.js'

const router = useRouter()
const auth = useAuthStore()

const category = ref('HOT')
const title = ref('')
const summary = ref('')
const content = ref('')
const coverUrl = ref('')
const published = ref(true)
const err = ref('')
const loading = ref(false)

/** 是否具备编辑权限（与后端 role 一致） */
const canEdit = computed(() => {
  const r = auth.user?.role
  return r === 'EDITOR' || r === 'ADMIN'
})

async function submit() {
  err.value = ''
  if (!canEdit.value) {
    err.value = '需要编辑或管理员权限，请联系管理员在数据库把 role 改为 EDITOR'
    return
  }
  loading.value = true
  try {
    await createArticle({
      category: category.value,
      title: title.value,
      summary: summary.value || undefined,
      content: content.value,
      coverUrl: coverUrl.value || undefined,
      published: published.value
    })
    router.push({ name: appConfig.routeNames.articleList })
  } catch (e) {
    err.value = e.message || '发布失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section>
    <h2>写文章</h2>
    <p v-if="!canEdit" class="warn">当前账号不是编辑。请使用管理员在数据库修改 sys_user.role 为 EDITOR 后再试。</p>
    <form class="form" @submit.prevent="submit">
      <label>
        栏目
        <select v-model="category">
          <option v-for="o in appConfig.formOptions.articleCategories" :key="o.value" :value="o.value">
            {{ o.label }}
          </option>
        </select>
      </label>
      <label>
        标题
        <input v-model="title" required />
      </label>
      <label>
        摘要
        <input v-model="summary" />
      </label>
      <label>
        正文
        <textarea v-model="content" required rows="10" />
      </label>
      <label>
        封面 URL（可选）
        <input v-model="coverUrl" />
      </label>
      <label class="inline">
        <input v-model="published" type="checkbox" />
        立即发布
      </label>
      <p v-if="err" class="err">{{ err }}</p>
      <button type="submit" :disabled="loading">{{ loading ? '提交中…' : '提交' }}</button>
    </form>
  </section>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 640px;
}
label {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.inline {
  flex-direction: row;
  align-items: center;
}
.warn {
  background: #fff3e0;
  padding: 10px;
  border-radius: 6px;
}
.err {
  color: #c62828;
}
</style>
