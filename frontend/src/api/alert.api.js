/**
 * 寻宠启事（走失 / 捡到）
 */
import { http } from '@/api/http.js'
import { apiPaths } from '@/config/api.paths.js'
import { appConfig } from '@/config/app.config.js'

export function fetchAlertPage(params) {
  return http.get(apiPaths.alerts.root, {
    params: {
      page: params.page ?? appConfig.minPage,
      pageSize: params.pageSize ?? appConfig.defaultPageSize,
      alertType: params.alertType,
      city: params.city,
      status: params.status,
      urgency: params.urgency
    }
  })
}

export function fetchAlertById(id) {
  return http.get(`${apiPaths.alerts.root}/${id}`)
}

export function createAlert(payload) {
  return http.post(apiPaths.alerts.root, payload)
}

export function updateAlert(id, payload) {
  return http.put(`${apiPaths.alerts.root}/${id}`, payload)
}

export function deleteAlert(id) {
  return http.delete(`${apiPaths.alerts.root}/${id}`)
}
