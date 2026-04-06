/**
 * 把后端返回的「相对路径」拼成浏览器可用的图片地址
 */
import { appConfig } from '@/config/app.config.js'

/**
 * 将上传接口返回的路径转为可在 <img :src> 使用的 URL
 *
 * 原理：
 *   后端返回形如 /files/uuid.jpg（相对于 context-path 之后的路径）。
 *   前端 axios 的 baseURL 一般为 /api/v1，静态资源为 当前站点 + baseURL + /files/xxx。
 *
 * 实例：
 *   buildUploadFileUrl('/files/abc.jpg') → 'http://localhost:5173/api/files/abc.jpg'（开发时）
 */
export function buildUploadFileUrl(pathFromApi) {
  if (!pathFromApi) {
    return ''
  }
  if (pathFromApi.startsWith('http://') || pathFromApi.startsWith('https://')) {
    return pathFromApi
  }
  const base = appConfig.apiBaseUrl.replace(/\/$/, '')
  const p = pathFromApi.startsWith('/') ? pathFromApi : `/${pathFromApi}`
  if (typeof window !== 'undefined') {
    return `${window.location.origin}${base}${p}`
  }
  return `${base}${p}`
}
