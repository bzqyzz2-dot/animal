<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store.js'
import { appConfig } from '@/config/app.config.js'

const auth = useAuthStore()

const heroActions = computed(() => {
  if (auth.isLoggedIn) {
    return [
      {
        key: 'rescue',
        label: '发布救助',
        to: { name: appConfig.routeNames.communityCreate },
        primary: true
      },
      {
        key: 'adopt',
        label: '申请领养',
        to: { name: appConfig.routeNames.adoptionList },
        primary: false
      }
    ]
  }

  return [
    {
      key: 'register',
      label: '立即加入',
      to: { name: appConfig.routeNames.register },
      primary: true
    },
    {
      key: 'adopt',
      label: '查看待领养',
      to: { name: appConfig.routeNames.adoptionList },
      primary: false
    }
  ]
})

const categoryCards = [
  {
    key: 'adopt',
    title: '我要领养',
    desc: '查看待领养动物，了解状态、地点和领养条件。',
    to: { name: appConfig.routeNames.adoptionList }
  },
  {
    key: 'rescue',
    title: '我要救助',
    desc: '发布救助动态，记录过程并同步当前进展。',
    to: { name: appConfig.routeNames.communityCreate }
  },
  {
    key: 'station',
    title: '寻找附近救助站',
    desc: '浏览求助与寻宠信息，快速找到可联系的线索。',
    to: { name: appConfig.routeNames.alertList }
  },
  {
    key: 'volunteer',
    title: '成为志愿者',
    desc: '加入社区，参与线下帮助与长期陪伴。',
    to: { name: appConfig.routeNames.communityList }
  },
  {
    key: 'medical',
    title: '宠物医疗帮助',
    desc: '查看文章与经验内容，优先获取可靠信息。',
    to: { name: appConfig.routeNames.articleList }
  },
  {
    key: 'donation',
    title: '爱心捐赠',
    desc: '关注真实救助故事，为持续救助提供支持。',
    to: { name: appConfig.routeNames.communityList }
  }
]

const petCards = [
  {
    key: 'mimi',
    name: 'Mimi',
    age: '1 岁',
    city: '上海',
    health: '已免疫 · 已驱虫',
    tags: ['亲人', '安静', '适合公寓'],
    image:
        'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=1200&q=80'
  },
  {
    key: 'coco',
    name: 'Coco',
    age: '2 岁',
    city: '北京',
    health: '恢复良好 · 可领养',
    tags: ['活泼', '爱互动', '适合家庭'],
    image:
        'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80'
  },
  {
    key: 'nana',
    name: 'Nana',
    age: '8 个月',
    city: '杭州',
    health: '待复查 · 已绝育',
    tags: ['黏人', '温顺', '新手友好'],
    image:
        'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=1200&q=80'
  }
]

const stories = [
  {
    key: 'story-1',
    title: '从街角到新家，一次持续两个月的陪伴',
    desc: '志愿者记录了一只受伤小狗从救治、恢复到成功领养的完整过程。',
    image:
        'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    key: 'story-2',
    title: '夜间救助后的第一顿饭',
    desc: '真实的救助不只是一瞬间，更是很多个普通但重要的日常决定。',
    image:
        'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=1200&q=80'
  }
]

const stats = [
  { key: 'rescued', label: '已救助动物', value: '12,480+' },
  { key: 'adopted', label: '成功领养', value: '8,920+' },
  { key: 'volunteers', label: '注册志愿者', value: '3,600+' },
  { key: 'stations', label: '合作救助站', value: '128+' }
]
</script>

<template>
  <div class="sa-page home-page">
    <section class="hero">
      <div class="hero__media">
        <img
            class="hero__image"
            src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1600&q=80"
            alt="志愿者与流浪动物互动"
        />
        <div class="hero__overlay"></div>
      </div>

      <div class="hero__content">
        <p class="hero__eyebrow">帮助流浪动物找到温暖的家</p>
        <h1 class="hero__title">每一只流浪动物，都值得被温柔以待</h1>
        <p class="hero__desc">
          连接救助者、志愿者与领养家庭，让更多生命被看见。
        </p>

        <div class="hero__search">
          <div class="hero__search-item">
            <span class="hero__search-label">城市</span>
            <span class="hero__search-value">选择你所在的城市</span>
          </div>
          <div class="hero__search-item">
            <span class="hero__search-label">动物类型</span>
            <span class="hero__search-value">猫咪、狗狗或其他</span>
          </div>
          <div class="hero__search-item">
            <span class="hero__search-label">救助状态</span>
            <span class="hero__search-value">待领养、救助中</span>
          </div>
          <div class="hero__search-item">
            <span class="hero__search-label">发布时间</span>
            <span class="hero__search-value">最近 7 天</span>
          </div>
          <button class="hero__search-button" type="button">搜索</button>
        </div>

        <div class="hero__actions">
          <RouterLink
              v-for="item in heroActions"
              :key="item.key"
              class="sa-btn"
              :class="item.primary ? 'sa-btn--primary' : 'sa-btn--ghost'"
              :to="item.to"
          >
            {{ item.label }}
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="section-head">
        <div>
          <h2 class="sa-h2">你可以从这里开始</h2>
          <p class="sa-muted">用更清楚的入口组织信息，而不是把首页做成模板化宣传页。</p>
        </div>
      </div>

      <div class="category-grid">
        <RouterLink
            v-for="item in categoryCards"
            :key="item.key"
            class="category-card"
            :to="item.to"
        >
          <div class="category-card__icon"></div>
          <h3 class="category-card__title">{{ item.title }}</h3>
          <p class="category-card__desc">{{ item.desc }}</p>
        </RouterLink>
      </div>
    </section>

    <section class="section-block">
      <div class="section-head">
        <div>
          <h2 class="sa-h2">推荐领养</h2>
          <p class="sa-muted">更接近真实产品的内容卡片，而不是统一风格的示例模块。</p>
        </div>
      </div>

      <div class="pet-scroll">
        <article
            v-for="item in petCards"
            :key="item.key"
            class="pet-card"
        >
          <div class="pet-card__media">
            <img :src="item.image" :alt="item.name" class="pet-card__image" />
            <button class="pet-card__save" type="button">收藏</button>
          </div>

          <div class="pet-card__body">
            <div class="pet-card__row">
              <h3 class="pet-card__name">{{ item.name }}</h3>
              <span class="pet-card__age">{{ item.age }}</span>
            </div>

            <p class="pet-card__meta">{{ item.city }} · {{ item.health }}</p>

            <div class="pet-card__tags">
              <span
                  v-for="tag in item.tags"
                  :key="tag"
                  class="pet-card__tag"
              >
                {{ tag }}
              </span>
            </div>

            <RouterLink
                class="sa-btn sa-btn--primary pet-card__button"
                :to="{ name: appConfig.routeNames.adoptionList }"
            >
              申请领养
            </RouterLink>
          </div>
        </article>
      </div>
    </section>

    <section class="section-block map-layout">
      <div class="map-list">
        <div class="section-head section-head--compact">
          <div>
            <h2 class="sa-h2">附近救助站</h2>
            <p class="sa-muted">参考 Airbnb 左列表右地图的阅读方式。</p>
          </div>
        </div>

        <div class="station-list">
          <article class="station-card">
            <h3 class="station-card__title">徐汇流浪动物临时救助点</h3>
            <p class="station-card__desc">支持基础救助、信息登记和转运协助。</p>
          </article>
          <article class="station-card">
            <h3 class="station-card__title">朝阳社区爱心中转站</h3>
            <p class="station-card__desc">提供短期安置、粮食支持和志愿者联络。</p>
          </article>
          <article class="station-card">
            <h3 class="station-card__title">西湖区联合救助网络</h3>
            <p class="station-card__desc">以区域志愿者协作和长期领养跟进为主。</p>
          </article>
        </div>
      </div>

      <div class="map-panel">
        <div class="map-panel__canvas">
          <div class="map-marker map-marker--one">救助站 A</div>
          <div class="map-marker map-marker--two">救助站 B</div>
          <div class="map-marker map-marker--three">救助站 C</div>
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="section-head">
        <div>
          <h2 class="sa-h2">志愿者故事</h2>
          <p class="sa-muted">让真实的人和过程成为平台最重要的内容。</p>
        </div>
      </div>

      <div class="story-grid">
        <article
            v-for="item in stories"
            :key="item.key"
            class="story-card"
        >
          <img :src="item.image" :alt="item.title" class="story-card__image" />
          <div class="story-card__body">
            <h3 class="story-card__title">{{ item.title }}</h3>
            <p class="story-card__desc">{{ item.desc }}</p>
            <RouterLink
                class="story-card__link"
                :to="{ name: appConfig.routeNames.communityList }"
            >
              阅读更多
            </RouterLink>
          </div>
        </article>
      </div>
    </section>

    <section class="stats-grid">
      <article
          v-for="item in stats"
          :key="item.key"
          class="stats-card"
      >
        <p class="stats-card__value">{{ item.value }}</p>
        <p class="stats-card__label">{{ item.label }}</p>
      </article>
    </section>

    <footer class="footer">
      <div class="footer__grid">
        <div>
          <p class="footer__title">关于平台</p>
          <a href="#" class="footer__link">关于我们</a>
          <a href="#" class="footer__link">社区规范</a>
          <a href="#" class="footer__link">隐私政策</a>
        </div>
        <div>
          <p class="footer__title">联系与合作</p>
          <a href="#" class="footer__link">联系方式</a>
          <a href="#" class="footer__link">合作救助站</a>
          <a href="#" class="footer__link">GitHub</a>
        </div>
        <div>
          <p class="footer__title">社区</p>
          <a href="#" class="footer__link">志愿活动</a>
          <a href="#" class="footer__link">救助故事</a>
          <a href="#" class="footer__link">社交媒体</a>
        </div>
      </div>
      <p class="footer__copyright">© 2026 StrayAnimals. 为每一只流浪动物创造被看见的机会。</p>
    </footer>
  </div>
</template>

<style scoped>
.home-page {
  display: grid;
  gap: var(--sa-space-xxl);
  padding-top: var(--sa-space-lg);
}

.hero {
  position: relative;
  overflow: hidden;
  border-radius: var(--sa-radius-xl);
  min-height: 680px;
  display: grid;
  align-items: end;
  border: 1px solid var(--sa-border-light);
}

.hero__media {
  position: absolute;
  inset: 0;
}

.hero__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background:
      linear-gradient(to top, rgba(16, 24, 40, 0.52), rgba(16, 24, 40, 0.18) 42%, rgba(16, 24, 40, 0.04));
}

.hero__content {
  position: relative;
  z-index: 1;
  padding: 56px;
  color: white;
}

.hero__eyebrow {
  margin: 0 0 12px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.92;
}

.hero__title {
  margin: 0;
  max-width: 10.5ch;
  font-size: clamp(2.5rem, 5vw, 4.8rem);
  line-height: 1.04;
  letter-spacing: -0.05em;
  font-weight: 800;
}

.hero__desc {
  margin: 18px 0 0;
  max-width: 620px;
  font-size: 1.05rem;
  line-height: 1.8;
  opacity: 0.95;
}

.hero__search {
  margin-top: 28px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr)) auto;
  gap: 0;
  background: rgba(255, 255, 255, 0.98);
  border-radius: 999px;
  padding: 8px;
  color: var(--sa-ink);
  border: 1px solid rgba(255, 255, 255, 0.7);
}

.hero__search-item {
  display: grid;
  gap: 4px;
  padding: 12px 18px;
}

.hero__search-item + .hero__search-item {
  border-left: 1px solid var(--sa-border-light);
}

.hero__search-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--sa-ink);
}

.hero__search-value {
  font-size: 14px;
  color: var(--sa-ink-muted);
}

.hero__search-button {
  width: 52px;
  height: 52px;
  border: none;
  border-radius: 999px;
  background: var(--sa-primary);
  color: white;
  font-weight: 700;
  cursor: pointer;
}

.hero__search-button:hover {
  background: var(--sa-primary-hover);
}

.hero__actions {
  display: flex;
  gap: 12px;
  margin-top: 24px;
}

.section-block {
  display: grid;
  gap: 18px;
}

.section-head {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 16px;
}

.section-head--compact {
  margin-bottom: 2px;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 14px;
}

.category-card {
  display: grid;
  gap: 10px;
  padding: 20px 16px;
  border-radius: var(--sa-radius-lg);
  border: 1px solid var(--sa-border-light);
  background: var(--sa-surface);
  text-decoration: none;
  color: inherit;
  transition: transform 0.16s ease, border-color 0.16s ease, background 0.16s ease;
}

.category-card:hover {
  transform: translateY(-2px);
  border-color: var(--sa-primary-soft);
  background: var(--sa-surface-light);
}

.category-card__icon {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background: var(--sa-primary-soft);
}

.category-card__title {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: var(--sa-ink);
}

.category-card__desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.7;
  color: var(--sa-ink-muted);
}

.pet-scroll {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(280px, 360px);
  gap: 18px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.pet-card {
  overflow: hidden;
  border-radius: var(--sa-radius-xl);
  border: 1px solid var(--sa-border-light);
  background: var(--sa-surface);
  transition: transform 0.18s ease;
}

.pet-card:hover {
  transform: translateY(-2px);
}

.pet-card__media {
  position: relative;
  aspect-ratio: 4 / 3;
}

.pet-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pet-card__save {
  position: absolute;
  top: 14px;
  right: 14px;
  border: none;
  border-radius: 999px;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.92);
  color: var(--sa-ink);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.pet-card__body {
  display: grid;
  gap: 10px;
  padding: 18px;
}

.pet-card__row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: baseline;
}

.pet-card__name {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: var(--sa-ink);
}

.pet-card__age {
  font-size: 14px;
  color: var(--sa-ink-light);
}

.pet-card__meta {
  margin: 0;
  color: var(--sa-ink-muted);
  line-height: 1.6;
}

.pet-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pet-card__tag {
  display: inline-flex;
  align-items: center;
  padding: 6px 10px;
  border-radius: 999px;
  background: var(--sa-surface-warm);
  color: var(--sa-ink);
  font-size: 12px;
  font-weight: 600;
}

.pet-card__button {
  margin-top: 4px;
}

.map-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 18px;
}

.station-list {
  display: grid;
  gap: 12px;
}

.station-card {
  padding: 18px;
  border-radius: var(--sa-radius-lg);
  border: 1px solid var(--sa-border-light);
  background: var(--sa-surface);
}

.station-card__title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--sa-ink);
}

.station-card__desc {
  margin: 8px 0 0;
  line-height: 1.7;
  color: var(--sa-ink-muted);
}

.map-panel {
  border-radius: var(--sa-radius-xl);
  overflow: hidden;
  border: 1px solid var(--sa-border-light);
  background: var(--sa-surface-light);
}

.map-panel__canvas {
  position: relative;
  min-height: 460px;
  background:
      radial-gradient(circle at 30% 30%, rgba(255, 56, 92, 0.08), transparent 24%),
      radial-gradient(circle at 70% 64%, rgba(255, 56, 92, 0.08), transparent 22%),
      linear-gradient(180deg, #f8f7f4, #f2efe9);
}

.map-marker {
  position: absolute;
  display: inline-flex;
  align-items: center;
  padding: 10px 12px;
  border-radius: 999px;
  background: #ff385c;
  color: white;
  font-size: 12px;
  font-weight: 700;
  box-shadow: 0 10px 24px rgba(255, 56, 92, 0.2);
}

.map-marker--one {
  top: 24%;
  left: 22%;
}

.map-marker--two {
  top: 47%;
  left: 58%;
}

.map-marker--three {
  top: 68%;
  left: 34%;
}

.story-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.story-card {
  overflow: hidden;
  border-radius: var(--sa-radius-xl);
  border: 1px solid var(--sa-border-light);
  background: var(--sa-surface);
}

.story-card__image {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.story-card__body {
  padding: 20px;
}

.story-card__title {
  margin: 0;
  font-size: 20px;
  line-height: 1.3;
  font-weight: 700;
  color: var(--sa-ink);
}

.story-card__desc {
  margin: 10px 0 0;
  line-height: 1.8;
  color: var(--sa-ink-muted);
}

.story-card__link {
  display: inline-block;
  margin-top: 14px;
  color: var(--sa-primary);
  font-weight: 700;
  text-decoration: none;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.stats-card {
  padding: 24px;
  border-radius: var(--sa-radius-xl);
  background: linear-gradient(180deg, #fff8f6 0%, #ffffff 100%);
  border: 1px solid var(--sa-border-light);
}

.stats-card__value {
  margin: 0;
  font-size: clamp(1.8rem, 3vw, 2.6rem);
  line-height: 1;
  font-weight: 800;
  color: var(--sa-ink);
}

.stats-card__label {
  margin: 10px 0 0;
  color: var(--sa-ink-muted);
  font-size: 14px;
  line-height: 1.6;
}

.footer {
  padding-top: 8px;
  border-top: 1px solid var(--sa-border-light);
}

.footer__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
}

.footer__title {
  margin: 0 0 12px;
  font-size: 15px;
  font-weight: 700;
  color: var(--sa-ink);
}

.footer__link {
  display: block;
  margin-top: 8px;
  color: var(--sa-ink-muted);
  text-decoration: none;
}

.footer__link:hover {
  color: var(--sa-ink);
}

.footer__copyright {
  margin: 28px 0 0;
  color: var(--sa-ink-light);
  font-size: 13px;
}

@media (max-width: 1200px) {
  .category-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 960px) {
  .hero {
    min-height: 620px;
  }

  .hero__content {
    padding: 28px;
  }

  .hero__search {
    grid-template-columns: 1fr;
    border-radius: var(--sa-radius-xl);
    gap: 8px;
  }

  .hero__search-item + .hero__search-item {
    border-left: none;
    border-top: 1px solid var(--sa-border-light);
  }

  .map-layout,
  .story-grid,
  .footer__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .category-grid,
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .hero__title {
    max-width: none;
  }

  .hero__actions {
    flex-wrap: wrap;
  }
}
</style>