<script setup>
/**
 * 发布待领养信息（需登录）
 */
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
  <section>
    <h2>发布待领养</h2>
    <form class="form" @submit.prevent="submit">
      <label>
        名字
        <input v-model="name" required />
      </label>
      <label>
        物种
        <input v-model="species" required placeholder="猫/犬" />
      </label>
      <label>
        品种
        <input v-model="breed" />
      </label>
      <label>
        月龄
        <input v-model.number="ageMonths" type="number" min="0" />
      </label>
      <label>
        性别
        <input v-model="gender" placeholder="公/母" />
      </label>
      <label>
        健康说明
        <input v-model="healthNote" />
      </label>
      <label class="inline">
        <input v-model="sterilized" type="checkbox" />
        已绝育
      </label>
      <label>
        描述
        <textarea v-model="description" rows="5" />
      </label>
      <label>
        城市
        <input v-model="city" />
      </label>
      <label>
        区县
        <input v-model="district" />
      </label>
      <label>
        联系电话（登录用户在详情页可见）
        <input v-model="contactPhone" required type="tel" placeholder="手机号" />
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
.inline {
  flex-direction: row;
  align-items: center;
}
.err {
  color: #c62828;
}
</style>
