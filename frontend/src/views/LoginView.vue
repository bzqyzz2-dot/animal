<script setup>
import {ref} from 'vue'
import {RouterLink, useRoute, useRouter} from 'vue-router'
import {useAuthStore} from '@/stores/auth.store.js'
import {appConfig} from '@/config/app.config.js'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const username = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')

async function onSubmit() {
  errorMsg.value = ''

  if (!username.value.trim() || !password.value) {
    errorMsg.value = '请输入账号和密码'
    return
  }

  loading.value = true
  try {
    await auth.signIn({
      username: username.value.trim(),
      password: password.value
    })

    const redirect = route.query.redirect
    if (typeof redirect === 'string' && redirect.startsWith('/')) {
      router.replace(redirect)
      return
    }

    router.replace({name: appConfig.routeNames.home})
  } catch (e) {
    errorMsg.value = e?.message || '登录失败，请稍后再试'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="sa-page auth-page">
    <section class="auth-shell">
      <div class="auth-hero">
        <p class="auth-hero__eyebrow">StrayAnimals</p>
        <h1 class="auth-hero__title">登录后继续参与救助、领养与陪伴</h1>
        <p class="auth-hero__desc">
          登录账号后，你可以发布救助动态、查看云养记录、管理领养相关内容，也可以继续跟进之前的互动。
        </p>

        <div class="auth-hero__highlights">
          <div class="auth-highlight">
            <p class="auth-highlight__title">发布与跟进</p>
            <p class="auth-highlight__desc">记录救助过程、同步进展、查看历史内容。</p>
          </div>
          <div class="auth-highlight">
            <p class="auth-highlight__title">云养互动</p>
            <p class="auth-highlight__desc">查看成长记录、互动内容和个人云养状态。</p>
          </div>
          <div class="auth-highlight">
            <p class="auth-highlight__title">领养管理</p>
            <p class="auth-highlight__desc">继续浏览待领养信息并处理相关操作。</p>
          </div>
        </div>
      </div>

      <section class="auth-panel">
        <div class="auth-panel__head">
          <h2 class="auth-panel__title">登录账号</h2>
          <p class="auth-panel__desc">使用你的账号继续访问平台功能。</p>
        </div>

        <form class="auth-form" @submit.prevent="onSubmit">
          <div class="sa-field">
            <label for="login-username">账号</label>
            <input
                id="login-username"
                v-model="username"
                type="text"
                autocomplete="username"
                placeholder="请输入用户名"
            />
          </div>

          <div class="sa-field">
            <label for="login-password">密码</label>
            <input
                id="login-password"
                v-model="password"
                type="password"
                autocomplete="current-password"
                placeholder="请输入密码"
            />
          </div>

          <p v-if="errorMsg" class="sa-err">{{ errorMsg }}</p>

          <button type="submit" class="sa-btn sa-btn--primary auth-submit" :disabled="loading">
            {{ loading ? '登录中…' : '登录' }}
          </button>
        </form>

        <div class="auth-panel__footer">
          <p class="auth-panel__hint">
            还没有账号？
            <RouterLink :to="{ name: appConfig.routeNames.register }">立即注册</RouterLink>
          </p>

          <div class="auth-panel__links">
            <RouterLink :to="{ name: appConfig.routeNames.home }">返回首页</RouterLink>
            <RouterLink :to="{ name: appConfig.routeNames.articleList }">查看文章</RouterLink>
          </div>
        </div>
      </section>
    </section>
  </div>
</template>

<style scoped>
.auth-page {
  padding-top: var(--sa-space-lg);
  padding-bottom: var(--sa-space-xxl);
}

.auth-shell {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(380px, 480px);
  gap: 24px;
  align-items: stretch;
}

.auth-hero {
  display: grid;
  align-content: start;
  gap: 0;
  padding: 32px;
  border: 1px solid var(--sa-border-light);
  border-radius: var(--sa-radius-xl);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(248, 247, 244, 0.92) 100%);
}

.auth-hero__eyebrow {
  margin: 0 0 12px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--sa-ink-light);
}

.auth-hero__title {
  margin: 0;
  max-width: 12ch;
  font-size: clamp(2rem, 4vw, 3.5rem);
  line-height: 1.06;
  letter-spacing: -0.04em;
  font-weight: 800;
  color: var(--sa-ink);
}

.auth-hero__desc {
  margin: 16px 0 0;
  max-width: 620px;
  color: var(--sa-ink-muted);
  line-height: 1.85;
}

.auth-hero__highlights {
  display: grid;
  gap: 14px;
  margin-top: 28px;
}

.auth-highlight {
  padding: 18px;
  border-radius: var(--sa-radius-lg);
  background: var(--sa-surface);
  border: 1px solid var(--sa-border-light);
}

.auth-highlight__title {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: var(--sa-ink);
}

.auth-highlight__desc {
  margin: 8px 0 0;
  color: var(--sa-ink-muted);
  line-height: 1.75;
  font-size: 14px;
}

.auth-panel {
  display: grid;
  align-content: start;
  gap: 0;
  padding: 28px;
  border-radius: var(--sa-radius-xl);
  border: 1px solid var(--sa-border-light);
  background: var(--sa-surface);
}

.auth-panel__head {
  margin-bottom: 18px;
}

.auth-panel__title {
  margin: 0;
  font-size: 28px;
  line-height: 1.2;
  font-weight: 800;
  color: var(--sa-ink);
  letter-spacing: -0.03em;
}

.auth-panel__desc {
  margin: 10px 0 0;
  color: var(--sa-ink-muted);
  line-height: 1.7;
}

.auth-form {
  display: grid;
  gap: 14px;
}

.auth-submit {
  width: 100%;
  margin-top: 4px;
}

.auth-panel__footer {
  display: grid;
  gap: 12px;
  margin-top: 18px;
  padding-top: 18px;
  border-top: 1px solid var(--sa-border-light);
}

.auth-panel__hint {
  margin: 0;
  color: var(--sa-ink-muted);
  line-height: 1.7;
}

.auth-panel__hint a,
.auth-panel__links a {
  color: var(--sa-primary);
  text-decoration: none;
  font-weight: 600;
}

.auth-panel__links {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

@media (max-width: 960px) {
  .auth-shell {
    grid-template-columns: 1fr;
  }

  .auth-hero__title {
    max-width: none;
  }
}

@media (max-width: 640px) {
  .auth-hero,
  .auth-panel {
    padding: 20px;
  }
}
</style>