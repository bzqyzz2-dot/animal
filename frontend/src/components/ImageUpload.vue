<script setup>
/**
 * 多图上传：调用后端 /files/upload，维护 URL 列表供表单提交时写入 imagesJson
 */
import { ref, watch } from 'vue'
import { uploadImage } from '@/api/upload.api.js'
import { appConfig } from '@/config/app.config.js'
import { buildUploadFileUrl } from '@/utils/publicUrl.js'

const props = defineProps({
  /** 父组件 v-model 绑定：字符串数组，每一项为后端返回的 /files/xxx 路径 */
  modelValue: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue'])

const uploading = ref(false)
const err = ref('')
const localPaths = ref([...props.modelValue])

watch(
  () => props.modelValue,
  (v) => {
    localPaths.value = [...(v || [])]
  }
)

/**
 * 选择文件并逐个上传
 *
 * 原理：
 *   input type=file 选中本地文件后，用 FileReader 可预览；上传则用 FormData POST 到后端。
 *
 * 实例：
 *   用户选 2 张图 → 依次 uploadImage → 路径 push 进数组 → emit 给父组件。
 */
async function onFiles(e) {
  const files = e.target.files
  if (!files?.length) return
  err.value = ''
  for (const file of files) {
    if (file.size > appConfig.uploadMaxBytes) {
      err.value = `单张不能超过 ${Math.floor(appConfig.uploadMaxBytes / 1024 / 1024)}MB`
      continue
    }
    uploading.value = true
    try {
      const path = await uploadImage(file)
      localPaths.value = [...localPaths.value, path]
      emit('update:modelValue', [...localPaths.value])
    } catch (ex) {
      err.value = ex.message || '上传失败'
    } finally {
      uploading.value = false
    }
  }
  e.target.value = ''
}

/**
 * 从列表中移除一张（仅前端数组，不删服务器文件）
 */
function removeAt(index) {
  localPaths.value = localPaths.value.filter((_, i) => i !== index)
  emit('update:modelValue', [...localPaths.value])
}
</script>

<template>
  <div class="upload">
    <label class="sa-btn sa-btn--ghost upload-label">
      {{ uploading ? '上传中…' : '选择图片' }}
      <input
        type="file"
        :accept="appConfig.uploadAccept"
        multiple
        :disabled="uploading"
        @change="onFiles"
      />
    </label>
    <p v-if="err" class="sa-err">{{ err }}</p>
    <ul class="thumbs">
      <li v-for="(p, i) in localPaths" :key="i">
        <img :src="buildUploadFileUrl(p)" alt="" />
        <button type="button" class="rm" @click="removeAt(i)">×</button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.upload input[type='file'] {
  display: none;
}
.upload-label {
  cursor: pointer;
  font-size: 0.9rem;
}
.thumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  padding: 8px 0 0;
  margin: 0;
}
.thumbs li {
  position: relative;
  width: 80px;
  height: 80px;
}
.thumbs img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 4px;
}
.rm {
  position: absolute;
  top: -6px;
  right: -6px;
  border-radius: 50%;
  border: none;
  background: var(--sa-error);
  color: var(--sa-on-dark);
  cursor: pointer;
  width: 22px;
  height: 22px;
  line-height: 1;
}
</style>
