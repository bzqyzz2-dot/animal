/**
 * 云养宠物相关接口
 */
import { http } from './http.js'

export function getCloudPets() {
  return http.get('/cloud-pets')
}

export function getCloudPetDetail(id) {
  return http.get(`/cloud-pets/${id}`)
}

/**
 * @param {number} petId
 * @param {number} durationMonths 云养月数
 */
export function adoptCloudPet(petId, durationMonths) {
  return http.post(`/cloud-pets/${petId}/adopt?durationMonths=${durationMonths}`)
}

export function getMyCloudPets() {
  return http.get('/cloud-pets/my')
}

export function interactWithCloudPet(adoptionId, actionType) {
  return http.post(`/cloud-pets/interaction/${adoptionId}?actionType=${encodeURIComponent(actionType)}`)
}

export function getCloudDynamics(petId) {
  return http.get(`/cloud-pets/${petId}/dynamics`)
}

/** 模拟支付成功，需传云养订单 adoptionId */
export function payCallback(body) {
  return http.post('/pay/callback', body)
}

/** 成长值达标后提交真实领养意向 */
export function submitCloudRealApply(adoptionId, payload) {
  return http.post(`/cloud-pets/adoptions/${adoptionId}/real-apply`, payload)
}
