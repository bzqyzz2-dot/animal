/**
 * 编辑文章（热点 / 趣闻 / 科普 / 公告）
 */
import { http } from '@/api/http.js'
import { apiPaths } from '@/config/api.paths.js'
import { appConfig } from '@/config/app.config.js'

export function fetchArticlePage(params) {
  return http.get(apiPaths.articles.root, {
    params: {
      page: params.page ?? appConfig.minPage,
      pageSize: params.pageSize ?? appConfig.defaultPageSize,
      category: params.category
    }
  })
}

export function fetchArticleById(id) {
  return http.get(`${apiPaths.articles.root}/${id}`)
}

/**
 * 发布文章（后端要求 EDITOR 或 ADMIN）
 */
export function createArticle(payload) {
  return http.post(apiPaths.articles.root, payload)
}

export function updateArticle(id, payload) {
  return http.put(`${apiPaths.articles.root}/${id}`, payload)
}

export function deleteArticle(id) {
  return http.delete(`${apiPaths.articles.root}/${id}`)
}
