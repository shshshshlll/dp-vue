const goodsCover1 =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 320'><defs><linearGradient id='g1' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23ffe1cf'/><stop offset='1' stop-color='%23ff8f62'/></linearGradient></defs><rect width='320' height='320' rx='36' fill='url(%23g1)'/><circle cx='236' cy='88' r='52' fill='rgba(255,255,255,0.26)'/><rect x='58' y='180' width='136' height='42' rx='21' fill='rgba(255,255,255,0.26)'/><rect x='156' y='112' width='98' height='88' rx='22' fill='rgba(255,255,255,0.2)'/></svg>"
const goodsCover2 =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 320'><defs><linearGradient id='g2' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23ffe6c5'/><stop offset='1' stop-color='%23ffb44f'/></linearGradient></defs><rect width='320' height='320' rx='36' fill='url(%23g2)'/><circle cx='242' cy='84' r='50' fill='rgba(255,255,255,0.24)'/><rect x='58' y='184' width='140' height='40' rx='20' fill='rgba(255,255,255,0.24)'/><rect x='160' y='110' width='96' height='92' rx='22' fill='rgba(255,255,255,0.2)'/></svg>"
const goodsCover3 =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 320'><defs><linearGradient id='g3' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23d9ecff'/><stop offset='1' stop-color='%236fa8ff'/></linearGradient></defs><rect width='320' height='320' rx='36' fill='url(%23g3)'/><circle cx='236' cy='88' r='52' fill='rgba(255,255,255,0.28)'/><rect x='56' y='184' width='140' height='40' rx='20' fill='rgba(255,255,255,0.24)'/><rect x='156' y='112' width='96' height='90' rx='22' fill='rgba(255,255,255,0.2)'/></svg>"
const goodsCover4 =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 320'><defs><linearGradient id='g4' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23dff7ef'/><stop offset='1' stop-color='%2336c7a4'/></linearGradient></defs><rect width='320' height='320' rx='36' fill='url(%23g4)'/><circle cx='238' cy='84' r='50' fill='rgba(255,255,255,0.24)'/><rect x='56' y='186' width='142' height='38' rx='19' fill='rgba(255,255,255,0.24)'/><rect x='160' y='110' width='96' height='92' rx='22' fill='rgba(255,255,255,0.2)'/></svg>"
const goodsCover5 =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 320'><defs><linearGradient id='g5' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23f0e7ff'/><stop offset='1' stop-color='%238668ff'/></linearGradient></defs><rect width='320' height='320' rx='36' fill='url(%23g5)'/><circle cx='240' cy='88' r='50' fill='rgba(255,255,255,0.24)'/><rect x='58' y='184' width='138' height='40' rx='20' fill='rgba(255,255,255,0.22)'/><rect x='162' y='112' width='94' height='90' rx='22' fill='rgba(255,255,255,0.2)'/></svg>"
const goodsCover6 =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 320'><defs><linearGradient id='g6' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23ffe0e4'/><stop offset='1' stop-color='%23ff6f87'/></linearGradient></defs><rect width='320' height='320' rx='36' fill='url(%23g6)'/><circle cx='240' cy='86' r='52' fill='rgba(255,255,255,0.24)'/><rect x='58' y='184' width='138' height='40' rx='20' fill='rgba(255,255,255,0.22)'/><rect x='162' y='110' width='94' height='90' rx='22' fill='rgba(255,255,255,0.18)'/></svg>"

export const goodsSearchPlaceholder = '搜索商品、品牌、店铺'
export const goodsSearchHistoryKey = 'hmdp_goods_search_history'

export const goodsSearchBanner = {
  badge: '限时直降',
  title: '爆款零食会场',
  desc: '满99减20，热卖单品下单立减，今晚24点结束',
}

export const goodsSortOptions = [
  { value: 'default', label: '综合' },
  { value: 'sales', label: '销量' },
  { value: 'price', label: '价格' },
  { value: 'newest', label: '新品' },
]

export const goodsTagFilters = [
  { value: 'all', label: '全部' },
  { value: '官方补贴', label: '官方补贴' },
  { value: '包邮', label: '包邮' },
  { value: '24小时发货', label: '24小时发货' },
  { value: '人气爆款', label: '人气爆款' },
]

export const goodsMock = [
  {
    id: 'goods-001',
    name: '青岛原浆啤酒 1L*6罐装',
    brand: '青岛',
    category: '酒水饮料',
    shopName: '青岛旗舰店',
    price: 89.9,
    originPrice: 109.9,
    soldCount: 4200,
    tags: ['官方补贴', '包邮', '人气爆款'],
    description: '麦香更足，冰镇后口感清爽，适合聚餐和夜宵场景。',
    cover: goodsCover1,
  },
  {
    id: 'goods-002',
    name: '海盐黄油饼干礼盒 24枚',
    brand: '森岛',
    category: '休闲零食',
    shopName: '森岛零食屋',
    price: 39.9,
    originPrice: 56,
    soldCount: 1890,
    tags: ['包邮', '新品'],
    description: '酥脆口感搭配淡淡黄油香，办公室下午茶热门选择。',
    cover: goodsCover2,
  },
  {
    id: 'goods-003',
    name: '青岛鲜啤礼袋装 2L',
    brand: '青岛',
    category: '酒水饮料',
    shopName: '海边酒饮馆',
    price: 36.8,
    originPrice: 45.8,
    soldCount: 980,
    tags: ['24小时发货', '人气爆款'],
    description: '适合露营和朋友聚会，入口顺滑，清爽不腻。',
    cover: goodsCover3,
  },
  {
    id: 'goods-004',
    name: '抹茶生巧蛋糕切块 4盒',
    brand: '云朵甜品',
    category: '甜品蛋糕',
    shopName: '云朵甜品官方店',
    price: 58,
    originPrice: 78,
    soldCount: 1260,
    tags: ['官方补贴', '24小时发货'],
    description: '奶香和抹茶平衡得很好，冷藏后口感更细腻。',
    cover: goodsCover4,
  },
  {
    id: 'goods-005',
    name: '蓝莓气泡果汁 330ml*12瓶',
    brand: '波波果园',
    category: '酒水饮料',
    shopName: '波波果园直营店',
    price: 49.5,
    originPrice: 69.9,
    soldCount: 2650,
    tags: ['包邮', '官方补贴'],
    description: '轻气泡口感，蓝莓风味清新，适合夏季冷藏饮用。',
    cover: goodsCover5,
  },
  {
    id: 'goods-006',
    name: '火锅牛肉卷家庭装 500g',
    brand: '锅气研究所',
    category: '生鲜速食',
    shopName: '锅气研究所精选',
    price: 32.9,
    originPrice: 42.9,
    soldCount: 3360,
    tags: ['24小时发货', '人气爆款', '包邮'],
    description: '肥瘦均衡，涮煮不散，家庭火锅和宵夜都很适合。',
    cover: goodsCover6,
  },
]

export const goodsDetailMock = Object.fromEntries(
  goodsMock.map((goods) => [
    goods.id,
    {
      ...goods,
      highlights: [
        '平台补贴立减',
        '支持次日达',
        '7天无理由退换',
      ],
      serviceNotes: ['正品保障', '坏单包退', '极速售后'],
      shopScore: '4.8',
    },
  ]),
)
