/**
 * 社区帖子（救助 / 日记 / 经验）
 */
import { http } from '@/api/http.js'
import { apiPaths } from '@/config/api.paths.js'
import { appConfig } from '@/config/app.config.js'

/**
 * 分页列表
 */
export function fetchCommunityPage(params) {
  return http.get(apiPaths.community.posts, {
    params: {
      page: params.page ?? appConfig.minPage,
      pageSize: params.pageSize ?? appConfig.defaultPageSize,
      postType: params.postType,
      status: params.status ?? 'PUBLISHED'
    }
  })
}

/**
 * 详情（会自增浏览量）
 */
export function fetchCommunityById(id) {
  return http.get(`${apiPaths.community.posts}/${id}`)
}

/**
 * 发帖（需登录）
 */
export function createCommunityPost(payload) {
  return http.post(apiPaths.community.posts, payload)
}

export function updateCommunityPost(id, payload) {
  return http.put(`${apiPaths.community.posts}/${id}`, payload)
}

export function deleteCommunityPost(id) {
  return http.delete(`${apiPaths.community.posts}/${id}`)
}

export function likeCommunityPost(id) {
  return http.post(`${apiPaths.community.posts}/${id}/like`)
}

export function favoriteCommunityPost(id) {
  return http.post(`${apiPaths.community.posts}/${id}/favorite`)
}
