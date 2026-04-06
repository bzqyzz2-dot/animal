/**
 * 认证相关接口（登录 / 注册 / 退出 / 当前用户）
 */
import { http } from '@/api/http.js'
import { apiPaths } from '@/config/api.paths.js'

/**
 * 用户登录
 *
 * 原理：
 *   POST JSON 到后端，后端校验用户名密码后返回 token；前端存 token 即表示「已登录」。
 *
 * 实例：
 *   login({ username: 'tom', password: '123456' }) → 返回 { token, userId, nickname, role }
 * @param {object} payload 登录请求参数
 * @param {string} payload.username 用户名
 * @param {string} payload.password 密码
 * @returns {Promise<object>} 认证响应，包含 token 和用户信息
 */
export function login(payload) {
  return http.post(apiPaths.auth.login, payload)
}

/**
 * 注册新用户
 *
 * 原理：
 *   与登录类似，但会创建账号；成功后也可直接返回 token，实现「注册完即登录」。
 * @param {object} payload 注册请求参数
 * @param {string} payload.username 用户名
 * @param {string} payload.password 密码
 * @param {string} [payload.nickname] 昵称
 * @returns {Promise<object>} 认证响应，包含 token 和用户信息
 */
export function register(payload) {
  return http.post(apiPaths.auth.register, payload)
}

/**
 * 退出登录
 *
 * 原理：
 *   后端使 Redis 中 token 失效；前端应删除 localStorage 里的 token。
 * @returns {Promise<void>}
 */
export function logout() {
  return http.post(apiPaths.auth.logout)
}

/**
 * 获取当前登录用户信息（需带 Token）
 *
 * 原理：
 *   GET /users/me，后端根据 Authorization 解析出用户 id 再查库。
 * @returns {Promise<object>} 用户信息
 */
export function fetchCurrentUser() {
  return http.get(apiPaths.users.me)
}
