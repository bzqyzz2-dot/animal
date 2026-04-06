<script setup>
/**
 * 发布寻宠启事（需登录）
 * eventTime：datetime-local 转为带时区的 ISO 字符串，便于后端 Jackson 解析
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createAlert } from '@/api/alert.api.js'
import { appConfig } from '@/config/app.config.js'
import ImageUpload from '@/components/ImageUpload.vue'

const router = useRouter()
const alertType = ref('LOST')
const petName = ref('')
const species = ref('')
const description = ref('')
const contactPhone = ref('')
const location = ref('')
const city = ref('')
const urgency = ref('NORMAL')
const eventTimeLocal = ref('')
const imagePaths = ref([])
const err = ref('')
const loading = ref(false)

/**
 * 将 <input type="datetime-local"> 的值转为后端 LocalDateTime 可接收的 ISO 字符串
 */
function eventTimeIso() {
  if (!eventTimeLocal.value) return undefined
  const d = new Date(eventTimeLocal.value)
  if (Number.isNaN(d.getTime())) return undefined
  return d.toISOString()
}

async function submit() {
  err.value = ''
  loading.value = true
  try {
    await createAlert({
      alertType: alertType.value,
      petName: petName.value || undefined,
      species: species.value || undefined,
      description: description.value,
      contactPhone: contactPhone.value,
      location: location.value || undefined,
      city: city.value || undefined,
      urgency: urgency.value,
      eventTime: eventTimeIso(),
      imagesJson: imagePaths.value.length ? JSON.stringify(imagePaths.value) : undefined
    })
    router.push({ name: appConfig.routeNames.alertList })
  } catch (e) {
    err.value = e.message || '发布失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section>
    <h2>发布寻宠启事</h2>
    <form class="form" @submit.prevent="submit">
      <label>
        类型
        <select v-model="alertType">
          <option v-for="o in appConfig.formOptions.alertTypes" :key="o.value" :value="o.value">
            {{ o.label }}
          </option>
        </select>
      </label>
      <label>
        宠物名
        <input v-model="petName" />
      </label>
      <label>
        物种
        <input v-model="species" placeholder="猫/犬" />
      </label>
      <label>
        描述
        <textarea v-model="description" required rows="5" />
      </label>
      <label>
        联系电话
        <input v-model="contactPhone" required />
      </label>
      <label>
        地点
        <input v-model="location" />
      </label>
      <label>
        城市
        <input v-model="city" />
      </label>
      <label>
        紧急程度
        <select v-model="urgency">
          <option v-for="o in appConfig.formOptions.urgency" :key="o.value" :value="o.value">
            {{ o.label }}
          </option>
        </select>
      </label>
      <label>
        事件时间（走失/发现，可选）
        <input v-model="eventTimeLocal" type="datetime-local" />
      </label>
      <div>
        <p>图片（可选）</p>
        <ImageUpload v-model="imagePaths" />
      </div>
      <p v-if="err" class="err">{{ err }}</p>
      <button type="submit" :disabled="loading">发布</button>
    </form>
  </section>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 520px;
}
label {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.err {
  color: #c62828;
}
</style>
