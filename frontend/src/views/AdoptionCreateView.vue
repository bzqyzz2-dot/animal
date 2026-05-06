<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createAdoption } from '@/api/adoption.api.js'
import { appConfig } from '@/config/app.config.js'
import ImageUpload from '@/components/ImageUpload.vue'

const router = useRouter()
const name = ref('')
const species = ref('')
const breed = ref('')
const ageMonths = ref(null)
const gender = ref('')
const healthNote = ref('')
const sterilized = ref(false)
const description = ref('')
const city = ref('')
const district = ref('')
const contactPhone = ref('')
const imagePaths = ref([])
const err = ref('')
const loading = ref(false)

async function submit() {
  err.value = ''
  loading.value = true
  try {
    await createAdoption({
      name: name.value,
      species: species.value,
      breed: breed.value || undefined,
      ageMonths: ageMonths.value ?? undefined,
      gender: gender.value || undefined,
      healthNote: healthNote.value || undefined,
      sterilized: sterilized.value,
      description: description.value || undefined,
      city: city.value || undefined,
      district: district.value || undefined,
      contactPhone: contactPhone.value,
      imagesJson: imagePaths.value.length ? JSON.stringify(imagePaths.value) : undefined
    })
    router.push({ name: appConfig.routeNames.adoptionList })
  } catch (e) {
    err.value = e.message || '发布失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="sa-page sa-page--narrow" style="margin: 0 auto;">
    <h1 class="sa-h1" style="text-align:center;">发布待领养</h1>
    <div class="sa-card" style="margin-top:var(--sa-space-lg);">
      <form @submit.prevent="submit">
        <div class="form-cols">
          <div class="sa-field"><label>名字 *</label><input v-model="name" required /></div>
          <div class="sa-field"><label>物种 *</label><input v-model="species" required placeholder="猫/犬" /></div>
        </div>
        <div class="form-cols">
          <div class="sa-field"><label>品种</label><input v-model="breed" /></div>
          <div class="sa-field"><label>月龄</label><input v-model.number="ageMonths" type="number" min="0" /></div>
        </div>
        <div class="form-cols">
          <div class="sa-field"><label>性别</label><input v-model="gender" placeholder="公/母" /></div>
          <div class="sa-field"><label>健康说明</label><input v-model="healthNote" /></div>
        </div>
        <div class="sa-field" style="flex-direction:row;align-items:center;gap:0.5rem;">
          <input v-model="sterilized" type="checkbox" style="width:auto;" />
          <label style="margin:0;">已绝育</label>
        </div>
        <div class="sa-field"><label>描述</label><textarea v-model="description" rows="4" /></div>
        <div class="form-cols">
          <div class="sa-field"><label>城市</label><input v-model="city" /></div>
          <div class="sa-field"><label>区县</label><input v-model="district" /></div>
        </div>
        <div class="sa-field"><label>联系电话 *（登录用户可见）</label><input v-model="contactPhone" required type="tel" placeholder="手机号" /></div>
        <div class="sa-field"><label>图片（可选）</label><ImageUpload v-model="imagePaths" /></div>
        <p v-if="err" class="sa-err">{{ err }}</p>
        <button type="submit" class="sa-btn sa-btn--primary" :disabled="loading" style="width:100%;margin-top:8px;">{{ loading ? '发布中…' : '发布' }}</button>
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
