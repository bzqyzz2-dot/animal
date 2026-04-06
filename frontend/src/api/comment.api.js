/**
 * 评论接口
 */
import { http } from '@/api/http.js'
import { apiPaths } from '@/config/api.paths.js'

/**
 * 拉取某目标下的评论列表（公开读）
 *
 * 原理：
 *   module + targetId 唯一定位「一条领养信息 / 帖子 / 文章 / 启事」下的评论。
 *
 * 实例：
 *   fetchComments({ module: 'ADOPTION', targetId: 12 })
 */
export function fetchComments(params) {
  return http.get(apiPaths.comments.root, {
    params: {
      module: params.module,
      targetId: params.targetId
    }
  })
}

/**
 * 发表评论（需登录）
 *
 * 原理：
 *   POST JSON body；后端从 Token 取 userId，写入 comment 表。
 */
export function postComment(payload) {
  return http.post(apiPaths.comments.root, payload)
}
