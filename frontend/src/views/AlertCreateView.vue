<script setup>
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
  } catch (e) { err.value = e.message || '发布失败' } finally { loading.value = false }
}
</script>

<template>
  <div class="sa-page sa-page--narrow" style="margin: 0 auto;">
    <h1 class="sa-h1" style="text-align:center;">发布寻宠启事</h1>
    <p class="sa-muted" style="text-align:center;">提供尽可能详细的信息，让走失宠物尽快回家</p>
    <div class="sa-card" style="margin-top:var(--sa-space-lg);">
      <form @submit.prevent="submit">
        <div class="form-cols">
          <div class="sa-field">
            <label>类型</label>
            <select v-model="alertType">
              <option v-for="o in appConfig.formOptions.alertTypes" :key="o.value" :value="o.value">{{ o.label }}</option>
            </select>
          </div>
          <div class="sa-field">
            <label>紧急程度</label>
            <select v-model="urgency">
              <option v-for="o in appConfig.formOptions.urgency" :key="o.value" :value="o.value">{{ o.label }}</option>
            </select>
          </div>
        </div>
        <div class="form-cols">
          <div class="sa-field"><label>宠物名</label><input v-model="petName" /></div>
          <div class="sa-field"><label>物种</label><input v-model="species" placeholder="猫/犬" /></div>
        </div>
        <div class="sa-field"><label>描述 *</label><textarea v-model="description" required rows="4" /></div>
        <div class="form-cols">
          <div class="sa-field"><label>联系电话 *</label><input v-model="contactPhone" required /></div>
          <div class="sa-field"><label>事件时间</label><input v-model="eventTimeLocal" type="datetime-local" /></div>
        </div>
        <div class="form-cols">
          <div class="sa-field"><label>地点</label><input v-model="location" /></div>
          <div class="sa-field"><label>城市</label><input v-model="city" /></div>
        </div>
        <div class="sa-field"><label>图片（可选）</label><ImageUpload v-model="imagePaths" /></div>
        <p v-if="err" class="sa-err">{{ err }}</p>
        <button type="submit" class="sa-btn sa-btn--primary" :disabled="loading" style="width:100%;margin-top:8px;">{{ loading ? '提交中…' : '发布' }}</button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.form-cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 var(--sa-space-md);
}
@media (max-width: 480px) {
  .form-cols { grid-template-columns: 1fr; }
}
</style>
