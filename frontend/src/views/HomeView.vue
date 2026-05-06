<script setup>
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store.js'

const auth = useAuthStore()
</script>

<template>
  <div class="home">
    <section class="sa-hero-section">
      <h1 class="sa-hero-section__title">给流浪的生命一个家</h1>
      <p class="sa-hero-section__sub">救助、领养、寻宠、云养。每一只流浪动物都值得被温柔以待。</p>
      <div class="sa-hero-section__actions">
        <RouterLink class="sa-btn sa-btn--primary" to="/adoptions">查看待领养</RouterLink>
        <RouterLink v-if="!auth.isLoggedIn" class="sa-btn sa-btn--ghost" to="/register">加入我们</RouterLink>
        <RouterLink v-else class="sa-btn sa-btn--ghost" to="/cloud-pets">开始云养</RouterLink>
      </div>
    </section>

    <section class="sa-entry-grid">
      <RouterLink to="/adoptions" class="sa-entry">
        <div class="sa-entry__icon">🐾</div>
        <h3 class="sa-entry__title">待领养</h3>
        <p class="sa-entry__desc">浏览等待领养的动物，为它们开启新生活</p>
      </RouterLink>
      <RouterLink to="/cloud-pets" class="sa-entry">
        <div class="sa-entry__icon">☁️</div>
        <h3 class="sa-entry__title">云养宠物</h3>
        <p class="sa-entry__desc">远程关爱流浪动物，每日互动见证成长</p>
      </RouterLink>
      <RouterLink to="/community" class="sa-entry">
        <div class="sa-entry__icon">💬</div>
        <h3 class="sa-entry__title">社区</h3>
        <p class="sa-entry__desc">救助上报、宠物日记、经验分享，连接同路人</p>
      </RouterLink>
      <RouterLink to="/articles" class="sa-entry">
        <div class="sa-entry__icon">📰</div>
        <h3 class="sa-entry__title">文章</h3>
        <p class="sa-entry__desc">热点、趣闻、科普与公告，关注宠物世界动态</p>
      </RouterLink>
      <RouterLink to="/alerts" class="sa-entry">
        <div class="sa-entry__icon">🔍</div>
        <h3 class="sa-entry__title">寻宠启事</h3>
        <p class="sa-entry__desc">走失求助或捡到寻主，每条线索都可能让它们回家</p>
      </RouterLink>
      <RouterLink v-if="!auth.isLoggedIn" to="/register" class="sa-entry">
        <div class="sa-entry__icon">❤️</div>
        <h3 class="sa-entry__title">加入我们</h3>
        <p class="sa-entry__desc">注册账号，发布领养与启事，开启救助之旅</p>
      </RouterLink>
      <RouterLink v-else to="/my-cloud-pets" class="sa-entry">
        <div class="sa-entry__icon">🏠</div>
        <h3 class="sa-entry__title">我的云养</h3>
        <p class="sa-entry__desc">查看你正在云养的动物，继续每日互动</p>
      </RouterLink>
    </section>

    <section class="sa-hero-section" style="background: var(--sa-surface-warm);">
      <h2 class="sa-display" style="margin-bottom: 12px;">现在就行动起来</h2>
      <p class="sa-hero-section__sub">每一次领养、每一条求助、每一篇分享，都在改变一个生命的轨迹。</p>
      <div class="sa-hero-section__actions">
        <RouterLink class="sa-btn sa-btn--primary" to="/adoptions/new">发布领养</RouterLink>
        <RouterLink class="sa-btn sa-btn--ghost" to="/alerts/new">发布寻宠启事</RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  margin: 0;
}
</style>
