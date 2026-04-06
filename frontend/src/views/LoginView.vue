<script setup>
/**
 * 登录页
 */
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store.js'
import { appConfig } from '@/config/app.config.js'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const username = ref('')
const password = ref('')
const errorMsg = ref('')
const loading = ref(false)

async function onSubmit() {
  errorMsg.value = ''
  loading.value = true
  try {
    await auth.signIn({
      username: username.value,
      password: password.value
    })
    const redirect = route.query.redirect
    if (typeof redirect === 'string' && redirect.startsWith('/')) {
      router.replace(redirect)
    } else {
      router.replace({ name: appConfig.routeNames.home })
    }
  } catch (e) {
    errorMsg.value = e.message || '登录失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="sa-page">
    <div class="auth-wrap">
      <section class="sa-card auth-card">
        <h2 class="sa-h2">登录</h2>
        <p class="sa-muted">使用已注册的账号</p>
        <form class="auth-form" @submit.prevent="onSubmit">
          <div class="sa-field">
            <label for="login-user">用户名</label>
            <input id="login-user" v-model="username" type="text" required autocomplete="username" />
          </div>
          <div class="sa-field">
            <label for="login-pass">密码</label>
            <input
              id="login-pass"
              v-model="password"
              type="password"
              required
              autocomplete="current-password"
            />
          </div>
          <p v-if="errorMsg" class="sa-err">{{ errorMsg }}</p>
          <button type="submit" class="sa-btn sa-btn--primary auth-submit" :disabled="loading">
            {{ loading ? '登录中…' : '登录' }}
          </button>
        </form>
        <p class="auth-foot">
          没有账号？
          <RouterLink to="/register">去注册</RouterLink>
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
