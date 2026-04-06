/**
 * HTTP 客户端（基于 axios）：全站唯一实例，统一 baseURL、超时、请求头、错误处理
 */
import axios from 'axios'
import { appConfig } from '@/config/app.config.js'
import { getStoredToken } from '@/utils/storage.js'

/**
 * 创建并配置 axios 实例
 *
 * 原理：
 *   axios.create 会生成一个独立实例，修改 defaults 不会影响全局 axios。
 *   拦截器分「请求」与「响应」：请求发出前可附加 Token；响应回来后可统一解包后端 { code, data }。
 *
 * 实例：
 *   用户登录后 localStorage 里有 token，之后每次请求都会自动带 Authorization: Bearer xxx。
 */

export const http = axios.create({
  baseURL: appConfig.apiBaseUrl, // 后端 API 根路径
  timeout: appConfig.requestTimeoutMs, // 请求超时时间
  headers: {
    'Content-Type': 'application/json' // 默认 Content-Type
  }
})

/**
 * 请求拦截器：在请求发送到浏览器网络层之前执行
 *
 * 原理：
 *   axios 内部把 config 传给拦截器，你修改 config.headers 后，请求会带上新头。
 *
 * 实例：
 *   GET /api/auth/login 不需要 token；若 token 存在则附带，后端可选校验。
 */
http.interceptors.request.use(
  (config) => {
    // 从本地存储获取 token
    const token = getStoredToken()
    // 若存在 token，则添加到请求头
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    // FormData 必须由浏览器自动生成 multipart 边界，不能写死 Content-Type: application/json
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type']
    }
    return config
  },
  (error) => Promise.reject(error)
)

/**
 * 响应拦截器：后端返回 JSON 后、进入你的业务代码之前执行
 *
 * 原理：
 *   Spring Boot 返回 { code: 200, message: 'success', data: ... }。
 *   兼容历史 code===0；2xx 且 code 为 200 或 0 时把 data 交给业务。
 *
 * 实例：
 *   后端返回 401 时，axios 会进 error 分支，可在下面第二个函数里统一提示「请重新登录」。
 */
http.interceptors.response.use(
  (response) => {
    const body = response.data
    // 约定：后端统一 ApiResult 包装
    if (body && typeof body.code === 'number') {
      if (body.code === 200 || body.code === 0) {
        // 成功，返回 data 部分
        return body.data
      }
      // 业务错误，抛出自定义错误
      const err = new Error(body.message || '业务错误')
      err.code = body.code
      return Promise.reject(err)
    }
    // 非 ApiResult 格式，直接返回
    return body
  },
  (error) => {
    // 网络错误、HTTP 4xx/5xx
    if (error.response) {
      const msg = error.response.data?.message || error.message
      const wrapped = new Error(msg)
      wrapped.status = error.response.status
      return Promise.reject(wrapped)
    }
    return Promise.reject(error)
  }
)
