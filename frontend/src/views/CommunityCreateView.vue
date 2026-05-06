<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createCommunityPost } from '@/api/community.api.js'
import { appConfig } from '@/config/app.config.js'
import ImageUpload from '@/components/ImageUpload.vue'

const router = useRouter()
const title = ref('')
const content = ref('')
const postType = ref('RESCUE')
const location = ref('')
const imagePaths = ref([])
const err = ref('')
const loading = ref(false)

async function submit() {
  err.value = ''
  loading.value = true
  try {
    await createCommunityPost({
      postType: postType.value, title: title.value, content: content.value,
      location: location.value || undefined,
      imagesJson: imagePaths.value.length ? JSON.stringify(imagePaths.value) : undefined
    })
    router.push({ name: appConfig.routeNames.communityList })
  } catch (e) { err.value = e.message || '发布失败' } finally { loading.value = false }
}
</script>

<template>
  <div class="sa-page sa-page--narrow" style="margin: 0 auto;">
    <h1 class="sa-h1" style="text-align:center;">发帖</h1>
    <p class="sa-muted" style="text-align:center;">分享救助、日记或经验</p>
    <div class="sa-card" style="margin-top:var(--sa-space-lg);">
      <form @submit.prevent="submit">
        <div class="sa-field">
          <label>类型</label>
          <select v-model="postType">
            <option v-for="o in appConfig.formOptions.postTypes" :key="o.value" :value="o.value">{{ o.label }}</option>
          </select>
        </div>
        <div class="sa-field"><label>标题 *</label><input v-model="title" required maxlength="200" /></div>
        <div class="sa-field"><label>正文 *</label><textarea v-model="content" required rows="8" /></div>
        <div class="sa-field"><label>地点</label><input v-model="location" /></div>
        <div class="sa-field"><label>图片（可选）</label><ImageUpload v-model="imagePaths" /></div>
        <p v-if="err" class="sa-err">{{ err }}</p>
        <button type="submit" class="sa-btn sa-btn--primary" :disabled="loading" style="width:100%;margin-top:8px;">{{ loading ? '提交中…' : '发布' }}</button>
      </form>
    </div>
  </div>
</template>
