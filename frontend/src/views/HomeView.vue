<script setup>
/**
 * 首页：静态介绍 + 功能入口卡片
 */
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="sa-page">
    <section class="hero sa-card">
      <p class="hero__eyebrow">流浪动物 · 救助与领养</p>
      <h1 class="sa-h1 hero__title">StrayAnimals 信息平台</h1>
      <p class="sa-lead hero__lead">
        本前端使用 Vue3 + Vite + Pinia，接口对接 Spring Boot。接口地址与分页等参数集中在
        <code class="hero__code">src/config</code>，请勿在页面里写死后端域名。
      </p>
    </section>

    <section class="grid">
      <RouterLink to="/adoptions" class="tile sa-card sa-card--hover">
        <span class="tile__icon" aria-hidden="true">🏠</span>
        <h2 class="tile__title">待领养</h2>
        <p class="tile__desc">发布与筛选待领养动物，查看详情并评论。</p>
      </RouterLink>
      <RouterLink to="/community" class="tile sa-card sa-card--hover">
        <span class="tile__icon" aria-hidden="true">💬</span>
        <h2 class="tile__title">社区</h2>
        <p class="tile__desc">救助上报、宠物日记与经验分享。</p>
      </RouterLink>
      <RouterLink to="/articles" class="tile sa-card sa-card--hover">
        <span class="tile__icon" aria-hidden="true">📰</span>
        <h2 class="tile__title">文章</h2>
        <p class="tile__desc">热点、趣闻、科普与平台公告。</p>
      </RouterLink>
      <RouterLink to="/alerts" class="tile sa-card sa-card--hover">
        <span class="tile__icon" aria-hidden="true">📍</span>
        <h2 class="tile__title">寻宠启事</h2>
        <p class="tile__desc">走失寻宠与捡到寻主，支持紧急排序。</p>
      </RouterLink>
      <RouterLink to="/cloud-pets" class="tile sa-card sa-card--hover">
        <span class="tile__icon" aria-hidden="true">☁️</span>
        <h2 class="tile__title">云养宠物</h2>
        <p class="tile__desc">远程关爱流浪动物，每日互动增加成长值。</p>
      </RouterLink>
      <RouterLink to="/admin" class="tile sa-card sa-card--hover">
        <span class="tile__icon" aria-hidden="true">⚙️</span>
        <h2 class="tile__title">后台管理</h2>
        <p class="tile__desc">用户管理与系统配置，仅限管理员访问。</p>
      </RouterLink>
    </section>

    <section class="cta sa-card">
      <p class="cta__text">还没有账号？注册后可发帖、发布领养与启事。</p>
      <div class="cta__actions">
        <RouterLink class="sa-btn sa-btn--primary" to="/register">注册</RouterLink>
        <RouterLink class="sa-btn sa-btn--ghost" to="/login">登录</RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #fff 0%, #f1f8f4 100%);
}

.hero__eyebrow {
  margin: 0 0 0.5rem;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--sa-primary, #2d6a4f);
}

.hero__title {
  font-size: 2rem;
}

.hero__lead {
  margin-bottom: 0;
}

.hero__code {
  padding: 0.15rem 0.45rem;
  border-radius: 6px;
  background: rgba(45, 106, 79, 0.08);
  font-size: 0.88em;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.tile {
  text-decoration: none !important;
  color: inherit !important;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 140px;
  transition: transform 0.15s ease;
}

.tile:hover {
  transform: translateY(-2px);
}

.tile__icon {
  font-size: 1.75rem;
  margin-bottom: 0.35rem;
}

.tile__title {
  margin: 0 0 0.35rem;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--sa-ink, #1b1b1b);
}

.tile__desc {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--sa-ink-muted, #5a6560);
}

.cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  background: linear-gradient(90deg, #e8f5e9, #fff);
}

.cta__text {
  margin: 0;
  font-size: 0.95rem;
  color: var(--sa-ink-muted, #5a6560);
}

.cta__actions {
  display: flex;
  gap: 0.5rem;
}
</style>
