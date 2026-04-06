/**
 * Pinia 认证状态：全站共享「是否登录、用户信息」
 *
 * 原理：
 *   Vue 组件树里任意组件都能 useAuthStore() 读写同一状态，无需层层 props 传递。
 *   登录成功把 token 写入 localStorage + store；刷新页面时从 localStorage 恢复。
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as authApi from '@/api/auth.api.js'
import {
  clearStoredToken,
  clearStoredUser,
  getStoredToken,
  getStoredUser,
  setStoredToken,
  setStoredUser
} from '@/utils/storage.js'

export const useAuthStore = defineStore('auth', () => {
  /** 内存中的 token（与 localStorage 同步） */
  const token = ref(getStoredToken())

  /** 内存中的用户简要信息 */
  const user = ref(getStoredUser())

  /**
   * 是否已登录（有 token 即认为已登录；严格场景可再请求 /users/me 校验）
   *
   * 原理：
   *   computed 会缓存，依赖 token 变化时自动更新。
   *
   * 实例：
   *   模板里 v-if="authStore.isLoggedIn" 控制显示「退出」按钮。
   */
  const isLoggedIn = computed(() => Boolean(token.value))

  /**
   * 注册：与登录同样保存 token（后端注册成功即返回 token）
   *
   * 原理：
   *   调用 /auth/register，返回结构与登录一致，走同一套本地存储逻辑。
   */
  async function signUp(payload) {
    const data = await authApi.register(payload)
    token.value = data.token
    setStoredToken(data.token)
    setStoredUser({
      userId: data.userId,
      nickname: data.nickname,
      role: data.role
    })
    user.value = getStoredUser()
    return data
  }

  /**
   * 登录：调接口 → 存 token → 拉用户信息
   */
  async function signIn(credentials) {
    const data = await authApi.login(credentials)
    token.value = data.token
    setStoredToken(data.token)
    setStoredUser({
      userId: data.userId,
      nickname: data.nickname,
      role: data.role
    })
    user.value = getStoredUser()
    return data
  }

  /**
   * 退出：通知后端作废 token，并清空本地
   */
  async function signOut() {
    try {
      await authApi.logout()
    } catch {
      /* 即使后端失败也清空本地，避免卡在半登录 */
    }
    token.value = null
    user.value = null
    clearStoredToken()
    clearStoredUser()
  }

  /**
   * 从服务器刷新当前用户（进入「我的」页面时可调用）
   */
  async function refreshProfile() {
    const me = await authApi.fetchCurrentUser()
    setStoredUser(me)
    user.value = me
    return me
  }

  return { token, user, isLoggedIn, signUp, signIn, signOut, refreshProfile }
})
