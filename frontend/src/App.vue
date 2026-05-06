<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store.js'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorToast from '@/components/ErrorToast.vue'
import { ref, computed } from 'vue'

const auth = useAuthStore()
const isLoading = ref(false)
const error = ref(null)

const isAdmin = computed(() => auth.user?.role === 'ADMIN')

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

const mobileTabs = [
  { to: '/', icon: '🏠', label: '首页' },
  { to: '/adoptions', icon: '🐾', label: '领养' },
  { to: '/cloud-pets', icon: '☁️', label: '云养' },
  { to: '/community', icon: '💬', label: '社区' },
  { to: auth.isLoggedIn ? '/my-cloud-pets' : '/login', icon: '👤', label: auth.isLoggedIn ? '我的' : '登录' }
]
</script>

<template>
  <div class="sa-app">
    <LoadingSpinner :show="isLoading" />
    <ErrorToast :show="error !== null" :message="error" @close="error = null" />

    <header class="global-nav">
      <div class="global-nav__inner">
        <RouterLink to="/" class="global-nav__brand">StrayAnimals</RouterLink>
        <nav class="global-nav__links">
          <RouterLink to="/adoptions">待领养</RouterLink>
          <RouterLink to="/community">社区</RouterLink>
          <RouterLink to="/articles">文章</RouterLink>
          <RouterLink to="/alerts">寻宠</RouterLink>
          <RouterLink to="/cloud-pets">云养</RouterLink>
          <RouterLink v-if="auth.isLoggedIn" to="/my-cloud-pets">我的云养</RouterLink>
          <RouterLink v-if="isAdmin" to="/admin">后台</RouterLink>
        </nav>
        <div class="global-nav__actions">
          <template v-if="!auth.isLoggedIn">
            <RouterLink class="nav-utility" to="/login">登录</RouterLink>
            <RouterLink class="nav-cta" to="/register">注册</RouterLink>
          </template>
          <template v-else>
            <span class="nav-user">{{ auth.user?.nickname || '用户' }}</span>
            <button type="button" class="nav-logout" @click="onLogout">退出</button>
          </template>
        </div>
      </div>
    </header>

    <main class="sa-main">
      <RouterView v-slot="{ Component }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <footer class="sa-footer">
      <div class="sa-footer-grid">
        <div>
          <div class="sa-footer-grid__brand">StrayAnimals</div>
          <p class="sa-footer-grid__desc">连接流浪动物与爱心人士。救助、领养、寻宠、云养，每一份善意都值得被看见。</p>
        </div>
        <div>
          <div class="sa-footer-grid__col-title">功能</div>
          <RouterLink to="/adoptions">待领养</RouterLink>
          <RouterLink to="/cloud-pets">云养宠物</RouterLink>
          <RouterLink to="/alerts">寻宠启事</RouterLink>
        </div>
        <div>
          <div class="sa-footer-grid__col-title">社区</div>
          <RouterLink to="/community">社区广场</RouterLink>
          <RouterLink to="/articles">文章阅读</RouterLink>
        </div>
        <div>
          <div class="sa-footer-grid__col-title">关于</div>
          <RouterLink to="/">首页</RouterLink>
          <RouterLink v-if="!auth.isLoggedIn" to="/register">加入我们</RouterLink>
          <RouterLink v-if="isAdmin" to="/admin">后台管理</RouterLink>
        </div>
      </div>
      <div class="sa-footer-bottom">
        &copy; {{ new Date().getFullYear() }} StrayAnimals. 救助 · 领养 · 寻宠 · 云养
      </div>
    </footer>

    <nav class="sa-mobile-tabs">
      <div class="sa-mobile-tabs__inner">
        <RouterLink
          v-for="tab in mobileTabs"
          :key="tab.to"
          :to="tab.to"
          class="sa-mobile-tabs__item"
          active-class="sa-mobile-tabs__item--active"
        >
          <span class="sa-mobile-tabs__icon">{{ tab.icon }}</span>
          {{ tab.label }}
        </RouterLink>
      </div>
    </nav>
  </div>
</template>

<style scoped>
.sa-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* === 页面过渡 === */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.15s ease;
}
.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}

/* === global-nav === */
.global-nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(254, 252, 250, 0.85);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid var(--sa-border);
  height: 52px;
  display: flex;
  align-items: center;
}
.global-nav__inner {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 0 var(--sa-space-lg);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
.global-nav__brand {
  font-family: var(--sa-font-display);
  font-size: 16px;
  font-weight: 700;
  color: var(--sa-primary) !important;
  text-decoration: none !important;
  letter-spacing: -0.2px;
  white-space: nowrap;
}
.global-nav__links {
  display: flex;
  gap: 4px;
  flex: 1;
  justify-content: center;
}
.global-nav__links a {
  font-family: var(--sa-font-text);
  font-size: 13px;
  font-weight: 500;
  color: var(--sa-ink-muted) !important;
  text-decoration: none !important;
  padding: 6px 12px;
  border-radius: var(--sa-radius-sm);
  transition: color 0.15s ease, background-color 0.15s ease;
  white-space: nowrap;
}
.global-nav__links a:hover { color: var(--sa-ink) !important; background: var(--sa-surface-warm); }
.global-nav__links a.router-link-active {
  color: var(--sa-primary) !important;
  background: var(--sa-primary-soft);
}

.global-nav__actions {
  display: flex;
  align-items: center;
  gap: 12px;
  white-space: nowrap;
}
.nav-utility {
  font-family: var(--sa-font-text);
  font-size: 13px;
  font-weight: 500;
  color: var(--sa-ink-muted);
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px 8px;
  transition: color 0.15s ease;
}
.nav-utility:hover { color: var(--sa-ink); }
.nav-cta {
  background: var(--sa-primary);
  color: var(--sa-on-dark) !important;
  padding: 6px 16px;
  border-radius: var(--sa-radius-pill);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none !important;
  transition: background-color 0.15s ease;
}
.nav-cta:hover { background: var(--sa-primary-hover); }
.nav-user {
  font-size: 13px;
  color: var(--sa-ink-muted);
  max-width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nav-logout {
  color: var(--sa-ink-light);
  font-size: 13px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px 8px;
  transition: color 0.15s ease;
}
.nav-logout:hover { color: var(--sa-ink); }

/* === main === */
.sa-main { flex: 1; }

/* === footer === */
.sa-footer {
  background: var(--sa-surface-tile-1);
  color: var(--sa-on-dark);
}

/* === responsive === */
@media (max-width: 833px) {
  .global-nav__links { gap: 0; }
  .global-nav__links a { font-size: 12px; padding: 4px 8px; }
}
@media (max-width: 640px) {
  .global-nav__inner { padding: 0 16px; }
  .global-nav__links { display: none; }
  .global-nav__actions { display: none; }
  .sa-main { padding-bottom: 60px; }
}
</style>
