<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store.js'
import { appConfig } from '@/config/app.config.js'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const username = ref('')
const password = ref('')
const nickname = ref('')
const errorMsg = ref('')
const loading = ref(false)

async function onSubmit() {
  errorMsg.value = ''
  loading.value = true
  try {
    await auth.signUp({
      username: username.value,
      password: password.value,
      nickname: nickname.value || undefined
    })
    const redirect = route.query.redirect
    if (typeof redirect === 'string' && redirect.startsWith('/')) {
      router.replace(redirect)
    } else {
      router.replace({ name: appConfig.routeNames.home })
    }
  } catch (e) {
    errorMsg.value = e.message || '注册失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="sa-page">
    <div class="auth-wrap">
      <section class="sa-card auth-card">
        <h2 class="sa-h2">注册</h2>
        <p class="sa-muted">创建账号后即可发帖与发布信息</p>
        <form class="auth-form" @submit.prevent="onSubmit">
          <div class="sa-field">
            <label for="reg-user">用户名</label>
            <input id="reg-user" v-model="username" type="text" required autocomplete="username" />
          </div>
          <div class="sa-field">
            <label for="reg-pass">密码（至少 6 位）</label>
            <input
              id="reg-pass"
              v-model="password"
              type="password"
              required
              minlength="6"
              autocomplete="new-password"
            />
          </div>
          <div class="sa-field">
            <label for="reg-nick">昵称（可选）</label>
            <input id="reg-nick" v-model="nickname" type="text" autocomplete="nickname" />
          </div>
          <p v-if="errorMsg" class="sa-err">{{ errorMsg }}</p>
          <button type="submit" class="sa-btn sa-btn--primary auth-submit" :disabled="loading">
            {{ loading ? '提交中…' : '注册' }}
          </button>
        </form>
        <p class="auth-foot">
          已有账号？
          <RouterLink to="/login">去登录</RouterLink>
        </p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.auth-wrap {
  display: flex;
  justify-content: center;
  padding-top: 0.5rem;
}

.auth-card {
  width: 100%;
  max-width: 420px;
}

.auth-form {
  margin-top: 1.25rem;
}

.auth-submit {
  width: 100%;
  margin-top: 0.5rem;
}

.auth-foot {
  margin: 1.25rem 0 0;
  text-align: center;
  font-size: 0.9rem;
  color: var(--sa-ink-muted, #5a6560);
}
</style>
