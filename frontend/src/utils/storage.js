/**
 * 浏览器本地存储封装：与 appConfig 里的 key 配合，避免散落字符串
 */
import { appConfig } from '@/config/app.config.js'

/**
 * 读取登录 token
 *
 * 原理：
 *   localStorage 是键值字符串存储，页面关闭后仍在（除非用户清理或代码删除）。
 *
 * 实例：
 *   未登录时返回 null；登录成功后应调用 setStoredToken 写入。
 * @returns {string|null} token 字符串或 null
 */
export function getStoredToken() {
  return localStorage.getItem(appConfig.storageTokenKey)
}

/**
 * 写入登录 token
 *
 * 原理：
 *   登录接口返回 token 后持久化，刷新页面仍保持登录态（除非后端 token 过期）。
 *
 * 实例：
 *   setStoredToken('abc123...') → 之后 http 拦截器自动带上。
 * @param {string} token 登录令牌
 */
export function setStoredToken(token) {
  localStorage.setItem(appConfig.storageTokenKey, token)
}

/**
 * 清除 token（退出登录）
 */
export function clearStoredToken() {
  localStorage.removeItem(appConfig.storageTokenKey)
}

/**
 * 保存用户简要信息（昵称等，仅用于界面展示，敏感信息以后端为准）
 * @param {object} userJson 用户信息对象
 */
export function setStoredUser(userJson) {
  localStorage.setItem(appConfig.storageUserKey, JSON.stringify(userJson))
}

/**
 * 获取用户简要信息
 * @returns {object|null} 用户信息对象或 null
 */
export function getStoredUser() {
  const raw = localStorage.getItem(appConfig.storageUserKey)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

/**
 * 清除用户简要信息
 */
export function clearStoredUser() {
  localStorage.removeItem(appConfig.storageUserKey)
}
