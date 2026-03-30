import request from '@/utils/request'
export function register(data) {
  return request({
    url: '/user/add',
    method: 'post',
    data,
  })
}
export function startSession(data) {
  return request({
    url: '/psychological-chat/session/start',
    method: 'post',
    data,
  })
}

export function getSessionList(params) {
  return request({
    url: '/psychological-chat/sessions',
    method: 'get',
    data: params,
  })
}

export function deleteSession(sessionId) {
  return request({
    url: `/psychological-chat/sessions/${sessionId}`,
    method: 'delete',
  })
}

export function getSessionDetail(sessionId) {
  return request({
    url: `/psychological-chat/sessions/${sessionId}/messages`,
    method: 'get',
  })
}
export const addEmotionDiary = (data) => {
  return request.post('/emotion-diary', data)
}

export const getSessionEmotion = (sessionId) => {
  return request.get(`/psychological-chat/session/${sessionId}/emotion`)
}

export const getKnowledgeList = (params) => {
  return request.get('/knowledge/article/page', { params })
}

export const getKnowledgeDetail = (articleId) => {
  return request.get(`/knowledge/article/${articleId}`)
}
