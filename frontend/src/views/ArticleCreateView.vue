<script setup>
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

const canEdit = computed(() => {
  const r = auth.user?.role
  return r === 'EDITOR' || r === 'ADMIN'
})

async function submit() {
  err.value = ''
  if (!canEdit.value) { err.value = '需要编辑或管理员权限'; return }
  loading.value = true
  try {
    await createArticle({
      category: category.value, title: title.value,
      summary: summary.value || undefined, content: content.value,
      coverUrl: coverUrl.value || undefined, published: published.value
    })
    router.push({ name: appConfig.routeNames.articleList })
  } catch (e) { err.value = e.message || '发布失败' } finally { loading.value = false }
}
</script>

<template>
  <div class="sa-page sa-page--narrow" style="margin: 0 auto; max-width: 680px;">
    <h1 class="sa-h1" style="text-align:center;">写文章</h1>
    <p v-if="!canEdit" class="sa-badge sa-badge--warning" style="display:block;text-align:center;margin-top:8px;">当前账号不是编辑，请联系管理员修改角色为 EDITOR</p>
    <div class="sa-card" style="margin-top:var(--sa-space-lg);">
      <form @submit.prevent="submit">
        <div class="sa-field">
          <label>栏目</label>
          <select v-model="category">
            <option v-for="o in appConfig.formOptions.articleCategories" :key="o.value" :value="o.value">{{ o.label }}</option>
          </select>
        </div>
        <div class="sa-field"><label>标题 *</label><input v-model="title" required /></div>
        <div class="sa-field"><label>摘要</label><input v-model="summary" /></div>
        <div class="sa-field"><label>正文 *</label><textarea v-model="content" required rows="12" /></div>
        <div class="sa-field"><label>封面 URL</label><input v-model="coverUrl" /></div>
        <div class="sa-field" style="flex-direction:row;align-items:center;gap:0.5rem;">
          <input v-model="published" type="checkbox" style="width:auto;" />
          <label style="margin:0;">立即发布</label>
        </div>
        <p v-if="err" class="sa-err">{{ err }}</p>
        <button type="submit" class="sa-btn sa-btn--primary" :disabled="loading" style="width:100%;margin-top:8px;">{{ loading ? '提交中…' : '提交' }}</button>
      </form>
    </div>
  </div>
</template>
