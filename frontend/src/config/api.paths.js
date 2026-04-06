/**
 * API 路径片段（只放「相对 appConfig.apiBaseUrl 的路径」，不含域名）
 *
 * 原理：
 *   后端 context-path 为 /api/v1，这里写相对路径即可（如 /adoptions）。
 *
 * 实例：
 *   若后端改为 /api/v2/adoptions，只改这里一处即可。
 */

export const apiPaths = {
  // 认证相关 API
  auth: {
    login: '/auth/login', // 登录接口
    register: '/auth/register', // 注册接口
    logout: '/auth/logout' // 登出接口
  },
  // 用户相关 API
  users: {
    me: '/users/me' // 获取当前用户信息
  },
  // 领养相关 API
  adoptions: {
    root: '/adoptions' // 领养列表、创建领养等
  },
  // 评论相关 API
  comments: {
    root: '/comments' // 发表评论、获取评论列表
  },
  // 社区相关 API
  community: {
    posts: '/community/posts' // 社区帖子列表、创建帖子等
  },
  // 文章相关 API
  articles: {
    root: '/articles' // 文章列表、创建文章等
  },
  // 寻宠启事相关 API
  alerts: {
    root: '/alerts' // 寻宠启事列表、创建启事等
  },
  // 文件上传相关 API
  files: {
    upload: '/files/upload' // 图片上传接口
  }
}
