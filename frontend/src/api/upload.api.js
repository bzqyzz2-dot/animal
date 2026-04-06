/**
 * 文件上传接口（multipart/form-data）
 */
import { http } from '@/api/http.js'
import { apiPaths } from '@/config/api.paths.js'

/**
 * 上传一张图片
 *
 * 原理：
 *   浏览器用 FormData 携带二进制文件；后端保存到磁盘并返回可访问的相对路径 /files/xxx。
 *
 * 实例：
 *   const path = await uploadImage(file)  // '/files/uuid.jpg'
 */
export function uploadImage(file) {
  const form = new FormData()
  form.append('file', file)
  return http.post(apiPaths.files.upload, form)
}
