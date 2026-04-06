/**
 * Vue Router：路径与组件映射；meta.requiresAuth 表示需登录
 */
import { createRouter, createWebHistory } from 'vue-router'
import { appConfig } from '@/config/app.config.js'
import { getStoredToken } from '@/utils/storage.js'

const routes = [
  {
    path: '/',
    name: appConfig.routeNames.home,
    component: () => import('@/views/HomeView.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/login',
    name: appConfig.routeNames.login,
    component: () => import('@/views/LoginView.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/register',
    name: appConfig.routeNames.register,
    component: () => import('@/views/RegisterView.vue'),
    meta: { title: '注册' }
  },
  {
    path: '/adoptions',
    name: appConfig.routeNames.adoptionList,
    component: () => import('@/views/AdoptionListView.vue'),
    meta: { title: '待领养' }
  },
  {
    path: '/adoptions/new',
    name: appConfig.routeNames.adoptionCreate,
    component: () => import('@/views/AdoptionCreateView.vue'),
    meta: { title: '发布领养', requiresAuth: true }
  },
  {
    path: '/adoptions/:id',
    name: appConfig.routeNames.adoptionDetail,
    component: () => import('@/views/AdoptionDetailView.vue'),
    meta: { title: '领养详情' }
  },
  {
    path: '/community',
    name: appConfig.routeNames.communityList,
    component: () => import('@/views/CommunityListView.vue'),
    meta: { title: '社区' }
  },
  {
    path: '/community/new',
    name: appConfig.routeNames.communityCreate,
    component: () => import('@/views/CommunityCreateView.vue'),
    meta: { title: '发帖', requiresAuth: true }
  },
  {
    path: '/community/:id',
    name: appConfig.routeNames.communityDetail,
    component: () => import('@/views/CommunityDetailView.vue'),
    meta: { title: '帖子详情' }
  },
  {
    path: '/articles',
    name: appConfig.routeNames.articleList,
    component: () => import('@/views/ArticleListView.vue'),
    meta: { title: '文章' }
  },
  {
    path: '/articles/new',
    name: appConfig.routeNames.articleCreate,
    component: () => import('@/views/ArticleCreateView.vue'),
    meta: { title: '写文章', requiresAuth: true }
  },
  {
    path: '/articles/:id',
    name: appConfig.routeNames.articleDetail,
    component: () => import('@/views/ArticleDetailView.vue'),
    meta: { title: '文章详情' }
  },
  {
    path: '/alerts',
    name: appConfig.routeNames.alertList,
    component: () => import('@/views/AlertListView.vue'),
    meta: { title: '寻宠启事' }
  },
  {
    path: '/alerts/new',
    name: appConfig.routeNames.alertCreate,
    component: () => import('@/views/AlertCreateView.vue'),
    meta: { title: '发布启事', requiresAuth: true }
  },
  {
    path: '/alerts/:id',
    name: appConfig.routeNames.alertDetail,
    component: () => import('@/views/AlertDetailView.vue'),
    meta: { title: '启事详情' }
  },
  {
    path: '/cloud-pets',
    name: appConfig.routeNames.cloudPetList,
    component: () => import('@/views/CloudPetListView.vue'),
    meta: { title: '云养宠物' }
  },
  {
    path: '/cloud-pets/:id',
    name: appConfig.routeNames.cloudPetDetail,
    component: () => import('@/views/CloudPetDetailView.vue'),
    meta: { title: '云养详情' }
  },
  {
    path: '/my-cloud-pets',
    name: appConfig.routeNames.myCloudPets,
    component: () => import('@/views/MyCloudPetsView.vue'),
    meta: { title: '我的云养', requiresAuth: true }
  },
  {
    path: '/cloud-interaction/:id',
    name: appConfig.routeNames.cloudInteraction,
    component: () => import('@/views/CloudInteractionView.vue'),
    meta: { title: '云养互动', requiresAuth: true }
  },
  {
    path: '/admin',
    name: appConfig.routeNames.admin,
    component: () => import('@/views/AdminView.vue'),
    meta: { title: '后台管理', requiresAuth: true }
  }
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = `${to.meta.title} - StrayAnimals`
  }
  if (to.meta.requiresAuth && !getStoredToken()) {
    next({ name: appConfig.routeNames.login, query: { redirect: to.fullPath } })
    return
  }
  next()
})
