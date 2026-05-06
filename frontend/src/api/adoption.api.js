/**
 * 领养模块接口
 */
import { http } from '@/api/http.js'
import { apiPaths } from '@/config/api.paths.js'
import { appConfig } from '@/config/app.config.js'

/**
 * 分页查询待领养列表
 *
 * 原理：
 *   GET 请求通过「查询字符串」传筛选条件；后端用 PageQuery 绑定 page、pageSize。
 *
 * 实例：
 *   fetchAdoptionPage({ page: 1, pageSize: 10, city: '上海', species: '猫' })
 */
export function fetchAdoptionPage(params) {
  return http.get(apiPaths.adoptions.root, {
    params: {
      page: params.page ?? appConfig.minPage,
      pageSize: params.pageSize ?? appConfig.defaultPageSize,
      species: params.species,
      city: params.city,
      district: params.district,
      status: params.status,
      gender: params.gender
    }
  })
}

/**
 * 领养详情（含浏览量自增，以后端为准）
 *
 * 原理：
 *   REST 风格：GET /adoptions/{id}，id 为路径参数。
 *
 * 实例：
 *   fetchAdoptionById(5) → 请求 GET /adoptions/5
 */
export function fetchAdoptionById(id) {
  return http.get(`${apiPaths.adoptions.root}/${id}`)
}

/**
 * 发布一条待领养信息（需登录）
 *
 * 实例：
 *   createAdoption({ name: '小白', species: '猫', city: '上海', imagesJson: '["/api/files/a.jpg"]' })
 */
export function createAdoption(payload) {
  return http.post(apiPaths.adoptions.root, payload)
}

export function updateAdoption(id, payload) {
  return http.put(`${apiPaths.adoptions.root}/${id}`, payload)
}

export function deleteAdoption(id) {
  return http.delete(`${apiPaths.adoptions.root}/${id}`)
}
