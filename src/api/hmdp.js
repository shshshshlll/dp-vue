import { apiRequest } from './http.js'

const BACKEND_ORIGIN = 'http://127.0.0.1:8081'

function toAssetUrl(value) {
  if (!value) {
    return ''
  }

  if (value.startsWith('http://') || value.startsWith('https://') || value.startsWith('data:')) {
    return value
  }

  return `${BACKEND_ORIGIN}${value}`
}

function splitImages(images) {
  if (!images) {
    return []
  }

  return images
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map(toAssetUrl)
}

function formatPrice(value) {
  if (value === null || value === undefined || value === '') {
    return ''
  }

  return `￥${value} / 人`
}

function formatScore(score) {
  const value = Number(score || 0) / 10
  return Number.isFinite(value) ? value.toFixed(1) : '0.0'
}

function formatMoneyFromCent(value) {
  if (value === null || value === undefined) {
    return ''
  }

  return `￥${(Number(value) / 100).toFixed(2)}`
}

export function normalizeUser(raw) {
  if (!raw) {
    return null
  }

  return {
    id: raw.id,
    nickName: raw.nickName,
    icon: toAssetUrl(raw.icon),
  }
}

export function normalizeShopType(raw) {
  return {
    id: raw.id,
    name: raw.name,
    icon: toAssetUrl(raw.icon),
    sort: raw.sort,
  }
}

export function normalizeShop(raw) {
  const images = splitImages(raw.images)
  const scoreValue = Number(raw.score || 0) / 10

  return {
    id: String(raw.id),
    rawId: raw.id,
    name: raw.name,
    typeId: raw.typeId,
    images,
    cover: images[0] || '',
    area: raw.area || '',
    address: raw.address || '',
    avgPrice: raw.avgPrice ?? null,
    price: formatPrice(raw.avgPrice),
    sold: raw.sold ?? 0,
    comments: raw.comments ?? 0,
    score: formatScore(raw.score),
    scoreValue,
    openHours: raw.openHours || '',
    distance: raw.distance ?? null,
    x: raw.x,
    y: raw.y,
  }
}

export function normalizeVoucher(raw) {
  return {
    id: raw.id,
    shopId: raw.shopId,
    title: raw.title,
    subTitle: raw.subTitle,
    rules: raw.rules,
    payValue: raw.payValue,
    actualValue: raw.actualValue,
    type: raw.type,
    status: raw.status,
    stock: raw.stock,
    beginTime: raw.beginTime,
    endTime: raw.endTime,
    priceText: formatMoneyFromCent(raw.actualValue),
    payValueText: formatMoneyFromCent(raw.payValue),
  }
}

export function normalizeBlog(raw) {
  return {
    id: raw.id,
    shopId: raw.shopId,
    userId: raw.userId,
    icon: toAssetUrl(raw.icon),
    name: raw.name,
    title: raw.title,
    images: splitImages(raw.images),
    content: raw.content,
    liked: raw.liked ?? 0,
    comments: raw.comments ?? 0,
    createTime: raw.createTime,
  }
}

export async function sendCode(phone) {
  return apiRequest('/user/code', {
    method: 'POST',
    query: { phone },
  })
}

export async function loginByCode({ phone, code }) {
  const result = await apiRequest('/user/login', {
    method: 'POST',
    body: {
      phone,
      code,
      password: '',
    },
  })

  return result.data
}

export async function getCurrentUser() {
  const result = await apiRequest('/user/me')
  return normalizeUser(result.data)
}

export async function getCurrentUserByToken(token) {
  const result = await apiRequest('/user/me', {
    headers: token ? { authorization: token } : undefined,
  })
  return normalizeUser(result.data)
}

export async function getShopTypes() {
  const result = await apiRequest('/shop-type/list')
  return Array.isArray(result.data) ? result.data.map(normalizeShopType) : []
}

export async function getShopsByType(typeId, current = 1) {
  const result = await apiRequest('/shop/of/type', {
    query: { typeId, current },
  })

  return Array.isArray(result.data) ? result.data.map(normalizeShop) : []
}

export async function searchShopsByName(name, current = 1) {
  const result = await apiRequest('/shop/of/name', {
    query: { name, current },
  })

  return Array.isArray(result.data) ? result.data.map(normalizeShop) : []
}

export async function getShopById(id) {
  const result = await apiRequest(`/shop/${id}`)
  return result.data ? normalizeShop(result.data) : null
}

export async function getVouchersByShopId(shopId) {
  const result = await apiRequest(`/voucher/list/${shopId}`)
  return Array.isArray(result.data) ? result.data.map(normalizeVoucher) : []
}

export async function getHotBlogs(current = 1) {
  const result = await apiRequest('/blog/hot', {
    query: { current },
  })

  return Array.isArray(result.data) ? result.data.map(normalizeBlog) : []
}
