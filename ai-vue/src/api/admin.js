import request from '@/utils/request'
export function login(data) {
  return request({
    url: '/user/login',
    method: 'post',
    data,
  })
}

export function categoryTree() {
  return request({
    url: '/knowledge/category/tree',
    method: 'get',
  })
}

export function articlePage(params) {
  return request({
    url: '/knowledge/article/page',
    method: 'get',
    params,
  })
}
export function uploadFile(file, businessInfo) {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('businessType', 'ARTICLE')
  formData.append('businessId', businessInfo.businessId)
  formData.append('businessField', 'cover')

  return request.post('/file/upload', formData, {
    headers: {
      'Content-type': 'multipart/form-data',
    },
  })
}
export function createArticle(data) {
  return request({
    url: '/knowledge/article',
    method: 'post',
    data,
  })
}
export function getArticleDetail(id) {
  return request({
    url: `/knowledge/article/${id}`,
    method: 'get',
  })
}
export function updateArticle(id, data) {
  return request({
    url: `/knowledge/article/${id}`,
    method: 'put',
    data,
  })
}
export function changeArticleStatus(id, data) {
  return request({
    url: `/knowledge/article/${id}/status`,
    method: 'put',
    data,
  })
}
export function deleteArticle(id) {
  return request({
    url: `/knowledge/article/${id}`,
    method: 'delete',
  })
}
export function getConsultationPage(params) {
  return request({
    url: '/psychological-chat/sessions',
    method: 'get',
    params,
  })
}
export function getSessionDetail(sessionId) {
  return request({
    url: `/psychological-chat/sessions/${sessionId}/messages`,
    method: 'get',
  })
}
export function getEmotionalPage(params) {
  return request({
    url: '/emotion-diary/admin/page',
    method: 'get',
    params,
  })
}
export function deleteEmotional(id) {
  return request({
    url: `/emotion-diary/admin/${id}`,
    method: 'delete',
  })
}
export function getAnalyticsOverview() {
  return request({
    url: '/data-analytics/overview',
    method: 'get',
  })
}
export function logout() {
  return request({
    url: '/user/logout',
    method: 'post',
  })
}
