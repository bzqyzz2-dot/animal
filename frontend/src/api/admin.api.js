/**
 * 后台管理相关接口
 */
import { http } from './http.js'

/**
 * 获取用户列表
 * @returns {Promise}
 */
export function getUsers() {
  return http.get('/admin/users')
}

/**
 * 修改用户信息
 * @param {number} id 用户ID
 * @param {object} data 用户信息
 * @returns {Promise}
 */
export function updateUser(id, data) {
  return http.put(`/admin/users/${id}`, null, {
    params: { role: data.role, status: data.status }
  })
}

/**
 * 获取系统配置
 * @returns {Promise}
 */
export function getConfigs() {
  return http.get('/admin/configs')
}

/**
 * 修改系统配置
 * @param {object} data 配置信息
 * @returns {Promise}
 */
export function updateConfigs(data) {
  return http.put('/admin/configs', data)
}