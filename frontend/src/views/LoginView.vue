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
const errorMsg = ref('')
const loading = ref(false)

async function onSubmit() {
  errorMsg.value = ''
  loading.value = true
  try {
    await auth.signIn({ username: username.value, password: password.value })
    const redirect = route.query.redirect
    if (typeof redirect === 'string' && redirect.startsWith('/')) { router.replace(redirect) }
    else { router.replace({ name: appConfig.routeNames.home }) }
  } catch (e) { errorMsg.value = e.message || '登录失败' } finally { loading.value = false }
}
</script>

<template>
  <div class="sa-page" style="display:flex;justify-content:center;padding-top:var(--sa-space-xxl);">
    <div style="width:100%;max-width:400px;">
      <h2 class="sa-h2" style="text-align:center;">登录</h2>
      <p class="sa-muted" style="text-align:center;">使用已注册的账号</p>
      <form style="margin-top:var(--sa-space-lg);display:flex;flex-direction:column;gap:var(--sa-space-md);" @submit.prevent="onSubmit">
        <div class="sa-field">
          <label for="login-user">用户名</label>
          <input id="login-user" v-model="username" type="text" required autocomplete="username" />
        </div>
        <div class="sa-field">
          <label for="login-pass">密码</label>
          <input id="login-pass" v-model="password" type="password" required autocomplete="current-password" />
        </div>
        <p v-if="errorMsg" class="sa-err">{{ errorMsg }}</p>
        <button type="submit" class="sa-btn sa-btn--primary" :disabled="loading" style="width:100%;">{{ loading ? '登录中…' : '登录' }}</button>
      </form>
      <p style="margin:var(--sa-space-lg) 0 0;text-align:center;font-size:14px;color:var(--sa-ink-muted);">
        没有账号？<RouterLink to="/register">去注册</RouterLink>
      </p>
    </div>
  </div>
</template>
