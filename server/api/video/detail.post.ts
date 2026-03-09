import { list } from './index'

export default defineEventHandler(async (event) => {
  // 正确方式：使用 readBody 读取请求体
  const body = await readBody(event)
  const id = body.id
  const video = list.find(item => item.aid == id)
  return video
})