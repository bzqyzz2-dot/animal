<script setup>
/**
 * 根组件：顶栏 + 主内容区；视觉样式依赖全局 global.css 中的 .sa-* 类。
 */
import { RouterLink, RouterView } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store.js'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorToast from '@/components/ErrorToast.vue'
import { ref } from 'vue'

const auth = useAuthStore()
const isLoading = ref(false)
const error = ref(null)

// 全局错误处理
window.addEventListener('error', (e) => {
  error.value = e.message || '发生错误，请重试'
})

async function onLogout() {
  try {
    isLoading.value = true
    await auth.signOut()
  } catch (err) {
    error.value = err.message || '登出失败，请重试'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="sa-app">
    <!-- 全局加载状态 -->
    <LoadingSpinner :show="isLoading" />

    <!-- 全局错误提示 -->
    <ErrorToast :show="error !== null" :message="error" @close="error = null" />

    <header class="sa-topnav">
      <div class="sa-topnav__inner">
        <RouterLink to="/" class="sa-brand">
          <span class="sa-brand__mark" aria-hidden="true">🐾</span>
          <span class="sa-brand__text">StrayAnimals</span>
        </RouterLink>
        <nav class="sa-nav-links">
          <RouterLink to="/">首页</RouterLink>
          <RouterLink to="/adoptions">待领养</RouterLink>
          <RouterLink to="/community">社区</RouterLink>
          <RouterLink to="/articles">文章</RouterLink>
          <RouterLink to="/alerts">寻宠</RouterLink>
        </nav>
        <div class="sa-nav-auth">
          <template v-if="!auth.isLoggedIn">
            <RouterLink class="sa-btn sa-btn--ghost sa-btn--sm" to="/login">登录</RouterLink>
            <RouterLink class="sa-btn sa-btn--primary sa-btn--sm" to="/register">注册</RouterLink>
          </template>
          <template v-else>
            <span class="sa-user">Hi，{{ auth.user?.nickname || '用户' }}</span>
            <button type="button" class="sa-btn sa-btn--ghost sa-btn--sm" @click="onLogout">退出</button>
          </template>
        </div>
      </div>
    </header>
    <main class="sa-main">
      <RouterView />
    </main>
    <footer class="sa-footer">
      <p class="sa-footer__text">StrayAnimals · 救助 · 领养 · 寻宠</p>
    </footer>
  </div>
</template>

<style scoped>
.sa-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.sa-topnav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: linear-gradient(135deg, #1b4332 0%, #2d6a4f 55%, #40916c 100%);
  box-shadow: 0 4px 20px rgba(27, 67, 50, 0.25);
}

.sa-topnav__inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0.65rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.sa-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: #fff !important;
  text-decoration: none !important;
  font-weight: 700;
  font-size: 1.1rem;
  letter-spacing: -0.02em;
}

.sa-brand:hover {
  opacity: 0.95;
}

.sa-brand__mark {
  font-size: 1.35rem;
  line-height: 1;
}

.sa-nav-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 1rem;
  flex: 1;
  justify-content: center;
}

.sa-nav-links a {
  color: rgba(255, 255, 255, 0.92) !important;
  text-decoration: none !important;
  font-size: 0.9rem;
  font-weight: 500;
  padding: 0.35rem 0.2rem;
  border-radius: 6px;
  transition: background 0.15s ease;
}

.sa-nav-links a:hover {
  background: rgba(255, 255, 255, 0.12);
}

.sa-nav-links a.router-link-active {
  font-weight: 700;
  background: rgba(255, 255, 255, 0.18);
}

.sa-nav-auth {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.sa-btn--sm {
  padding: 0.4rem 0.85rem;
  font-size: 0.85rem;
}

.sa-user {
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.95);
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sa-main {
  flex: 1;
  padding: 1.75rem 0 2.5rem;
}

.sa-footer {
  padding: 1.25rem;
  text-align: center;
  border-top: 1px solid rgba(45, 106, 79, 0.1);
  background: rgba(255, 255, 255, 0.5);
}

.sa-footer__text {
  margin: 0;
  font-size: 0.8rem;
  color: var(--sa-ink-muted, #5a6560);
}
</style>
