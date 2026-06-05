export function resultOk(data = null, total = null) {
  return {
    success: true,
    errorMsg: null,
    data,
    total,
  }
}

export function resultFail(errorMsg) {
  return {
    success: false,
    errorMsg,
    data: null,
    total: null,
  }
}

export const requestSamples = {
  sendCode: {
    method: 'POST',
    url: '/user/code',
    query: {
      phone: '13800138000',
    },
  },
  loginByCode: {
    method: 'POST',
    url: '/user/login',
    body: {
      phone: '13800138000',
      code: '123456',
      password: '',
    },
  },
  loginByPassword: {
    method: 'POST',
    url: '/user/login',
    body: {
      phone: '13800138000',
      code: '',
      password: 'abc123',
    },
    note: '当前后端 DTO 有 password 字段，但实现尚未真正支持密码校验。',
  },
}

export const mockUsers = {
  currentUser: {
    id: 1001,
    nickName: 'user_a8f3km2q',
    icon: '/imgs/icons/default-user.png',
  },
  profile: {
    userId: 1001,
    city: '上海',
    introduce: '喜欢探店和记录生活',
    fans: 28,
    followee: 12,
    gender: true,
    birthday: '1998-08-18',
    credits: 520,
    level: true,
  },
}

export const mockShopTypes = [
  {
    id: 1,
    name: '美食',
    icon: '/types/food.png',
    sort: 1,
    createTime: '2026-05-01T09:00:00',
    updateTime: '2026-05-01T09:00:00',
  },
  {
    id: 2,
    name: '咖啡',
    icon: '/types/coffee.png',
    sort: 2,
    createTime: '2026-05-01T09:00:00',
    updateTime: '2026-05-01T09:00:00',
  },
]

export const mockShops = [
  {
    id: 1,
    name: '绿野轻食',
    typeId: 1,
    images: '/shops/shop-1-cover.png,/shops/shop-1-2.png',
    area: '浦东',
    address: '张杨路 1888 号',
    x: 121.544,
    y: 31.233,
    avgPrice: 56,
    sold: 321,
    comments: 88,
    score: 47,
    openHours: '10:00-21:30',
    createTime: '2026-05-01T09:00:00',
    updateTime: '2026-05-01T09:00:00',
    distance: 860,
  },
  {
    id: 2,
    name: '慢调咖啡',
    typeId: 2,
    images: '/shops/shop-2-cover.png,/shops/shop-2-2.png',
    area: '静安',
    address: '南京西路 666 号',
    x: 121.452,
    y: 31.229,
    avgPrice: 38,
    sold: 189,
    comments: 56,
    score: 48,
    openHours: '08:30-22:00',
    createTime: '2026-05-01T09:00:00',
    updateTime: '2026-05-01T09:00:00',
    distance: 1250,
  },
]

export const mockBlogs = [
  {
    id: 20001,
    shopId: 1,
    userId: 1001,
    icon: '/imgs/icons/default-user.png',
    name: 'user_a8f3km2q',
    title: '周末轻食探店',
    images: '/blogs/b1.png,/blogs/b2.png',
    content: '味道很清爽，适合午休和朋友小聚。',
    liked: 86,
    comments: 12,
    createTime: '2026-05-20T12:30:00',
    updateTime: '2026-05-20T12:30:00',
  },
  {
    id: 20002,
    shopId: 2,
    userId: 1002,
    icon: '/imgs/icons/user-2.png',
    name: 'coffee_lover',
    title: '安静写作的一家咖啡店',
    images: '/blogs/c1.png',
    content: '拿铁很稳，座位间距舒服，适合办公。',
    liked: 132,
    comments: 18,
    createTime: '2026-05-21T09:15:00',
    updateTime: '2026-05-21T09:15:00',
  },
]

export const mockVouchers = [
  {
    id: 30001,
    shopId: 1,
    title: '双人轻食套餐',
    subTitle: '周末可用',
    rules: '仅限堂食，每桌限用一张',
    payValue: 12800,
    actualValue: 9800,
    type: 1,
    status: 1,
    stock: 50,
    beginTime: '2026-06-01T00:00:00',
    endTime: '2026-06-30T23:59:59',
  },
  {
    id: 30002,
    shopId: 2,
    title: '咖啡单人券',
    subTitle: '工作日可用',
    rules: '不可叠加使用',
    payValue: 3600,
    actualValue: 2500,
    type: 0,
    status: 1,
    stock: 200,
    beginTime: '2026-06-01T00:00:00',
    endTime: '2026-06-30T23:59:59',
  },
]

export const responseSamples = {
  sendCodeSuccess: resultOk(),
  sendCodeInvalidPhone: resultFail('手机号格式错误'),
  loginSuccess: resultOk('mock-token-abc123'),
  loginCodeError: resultFail('验证码错误'),
  currentUserSuccess: resultOk(mockUsers.currentUser),
  userProfileSuccess: resultOk(mockUsers.profile),
  userProfileEmpty: resultOk(),
  shopTypeListSuccess: resultOk(mockShopTypes),
  shopListSuccess: resultOk(mockShops),
  shopListEmpty: resultOk([]),
  shopDetailSuccess: resultOk(mockShops[0]),
  hotBlogsSuccess: resultOk(mockBlogs),
  vouchersSuccess: resultOk(mockVouchers),
  seckillSuccess: resultOk(50001),
  seckillNoStock: resultFail('库存不足'),
  commonServerError: resultFail('服务异常'),
}

export const frontendTestMatrix = [
  {
    id: 'LOGIN_001',
    page: '登录页',
    title: '验证码发送成功',
    request: requestSamples.sendCode,
    response: responseSamples.sendCodeSuccess,
  },
  {
    id: 'LOGIN_002',
    page: '登录页',
    title: '手机号格式错误',
    request: {
      ...requestSamples.sendCode,
      query: { phone: '123' },
    },
    response: responseSamples.sendCodeInvalidPhone,
  },
  {
    id: 'LOGIN_003',
    page: '登录页',
    title: '验证码登录成功',
    request: requestSamples.loginByCode,
    response: responseSamples.loginSuccess,
  },
  {
    id: 'SHOP_001',
    page: '店铺列表页',
    title: '类型列表加载成功',
    request: {
      method: 'GET',
      url: '/shop/of/type',
      query: { typeId: 1, current: 1 },
    },
    response: responseSamples.shopListSuccess,
  },
  {
    id: 'BLOG_001',
    page: '热门笔记页',
    title: '热门笔记加载成功',
    request: {
      method: 'GET',
      url: '/blog/hot',
      query: { current: 1 },
    },
    response: responseSamples.hotBlogsSuccess,
  },
  {
    id: 'VOUCHER_001',
    page: '优惠券页',
    title: '优惠券列表加载成功',
    request: {
      method: 'GET',
      url: '/voucher/list/1',
    },
    response: responseSamples.vouchersSuccess,
  },
]

const merchantCover1 =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 240'><defs><linearGradient id='g1' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23ffd7c2'/><stop offset='1' stop-color='%23ff9a6b'/></linearGradient></defs><rect width='320' height='240' rx='28' fill='url(%23g1)'/><circle cx='256' cy='66' r='42' fill='rgba(255,255,255,0.28)'/><rect x='38' y='126' width='156' height='42' rx='20' fill='rgba(255,255,255,0.3)'/><rect x='138' y='72' width='108' height='92' rx='22' fill='rgba(255,255,255,0.24)'/></svg>"
const merchantCover2 =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 240'><defs><linearGradient id='g2' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23ffd7b7'/><stop offset='1' stop-color='%23ff744e'/></linearGradient></defs><rect width='320' height='240' rx='28' fill='url(%23g2)'/><circle cx='252' cy='64' r='40' fill='rgba(255,255,255,0.26)'/><rect x='36' y='126' width='162' height='44' rx='20' fill='rgba(255,255,255,0.26)'/><rect x='150' y='70' width='104' height='96' rx='24' fill='rgba(255,255,255,0.2)'/></svg>"
const merchantCover3 =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 240'><defs><linearGradient id='g3' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23d8ecff'/><stop offset='1' stop-color='%238bb8ff'/></linearGradient></defs><rect width='320' height='240' rx='28' fill='url(%23g3)'/><circle cx='254' cy='64' r='42' fill='rgba(255,255,255,0.28)'/><rect x='34' y='128' width='160' height='42' rx='20' fill='rgba(255,255,255,0.28)'/><rect x='146' y='72' width='110' height='92' rx='24' fill='rgba(255,255,255,0.22)'/></svg>"

const detailPhotoDish1 =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 240'><defs><linearGradient id='p1' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23ffd2b8'/><stop offset='1' stop-color='%23ff8a5b'/></linearGradient></defs><rect width='360' height='240' rx='30' fill='url(%23p1)'/><circle cx='262' cy='72' r='46' fill='rgba(255,255,255,0.28)'/><rect x='42' y='138' width='170' height='42' rx='21' fill='rgba(255,255,255,0.26)'/><rect x='186' y='86' width='112' height='86' rx='24' fill='rgba(255,255,255,0.18)'/></svg>"
const detailPhotoStore1 =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 240'><defs><linearGradient id='p2' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23d9ecff'/><stop offset='1' stop-color='%2382b4ff'/></linearGradient></defs><rect width='360' height='240' rx='30' fill='url(%23p2)'/><circle cx='272' cy='68' r='42' fill='rgba(255,255,255,0.3)'/><rect x='46' y='136' width='162' height='44' rx='22' fill='rgba(255,255,255,0.28)'/><rect x='186' y='82' width='118' height='92' rx='24' fill='rgba(255,255,255,0.18)'/></svg>"
const reviewPhoto1 =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 140'><defs><linearGradient id='r1' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23ffd7c4'/><stop offset='1' stop-color='%23ff9c72'/></linearGradient></defs><rect width='200' height='140' rx='22' fill='url(%23r1)'/><circle cx='150' cy='44' r='26' fill='rgba(255,255,255,0.24)'/><rect x='24' y='82' width='98' height='22' rx='11' fill='rgba(255,255,255,0.26)'/></svg>"
const reviewPhoto2 =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 140'><defs><linearGradient id='r2' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23dfeeff'/><stop offset='1' stop-color='%2394bbff'/></linearGradient></defs><rect width='200' height='140' rx='22' fill='url(%23r2)'/><circle cx='148' cy='42' r='24' fill='rgba(255,255,255,0.26)'/><rect x='22' y='82' width='100' height='22' rx='11' fill='rgba(255,255,255,0.28)'/></svg>"

export const merchantFilterOptions = [
  { key: 'type', label: '美食' },
  { key: 'distance', label: '距离' },
  { key: 'hot', label: '人气' },
  { key: 'score', label: '评分' },
]

export const merchantFilterMenus = {
  type: [
    { label: '美食', value: 'food' },
    { label: 'KTV', value: 'ktv' },
    { label: '烧烤', value: 'bbq' },
    { label: '旅店', value: 'hotel' },
  ],
  distance: [
    { label: '默认排序', value: 'default' },
    { label: '1km以内', value: 1000 },
    { label: '3km以内', value: 3000 },
    { label: '5km以内', value: 5000 },
  ],
  hot: [
    { label: '默认排序', value: 'default' },
    { label: '人气最高', value: 'sold-desc' },
    { label: '评论最多', value: 'comments-desc' },
  ],
  score: [
    { label: '默认排序', value: 'default' },
    { label: '评分最高', value: 'score-desc' },
    { label: '评分最低', value: 'score-asc' },
  ],
}

export const merchantListMock = [
  {
    id: 'shop-001',
    name: '103茶餐厅',
    score: '3.7',
    scoreValue: 3.7,
    area: '大关',
    price: '￥80 / 人',
    category: 'food',
    distance: 860,
    sold: 321,
    comments: 88,
    address: '金华路锦昌文华苑29号',
    cover: merchantCover1,
  },
  {
    id: 'shop-002',
    name: '李贵洪涛烤肉·老北京铜锅涮羊肉',
    score: '4.6',
    scoreValue: 4.6,
    area: '拱宸桥 / 上塘',
    price: '￥85 / 人',
    category: 'bbq',
    distance: 1250,
    sold: 486,
    comments: 132,
    address: '上塘路1035号（中国工商银行旁）',
    cover: merchantCover2,
  },
  {
    id: 'shop-003',
    name: '新白鹿餐厅（运河上街店）',
    score: '4.7',
    scoreValue: 4.7,
    area: '运河上街',
    price: '￥61 / 人',
    category: 'food',
    distance: 3200,
    sold: 268,
    comments: 76,
    address: '台州路2号运河上街购物中心5F',
    cover: merchantCover3,
  },
]

export const merchantDetailMocks = {
  'shop-001': {
    id: 'shop-001',
    name: '103茶餐厅',
    score: '3.7',
    commentCount: 3035,
    tasteScore: '4.9',
    envScore: '4.8',
    serviceScore: '4.7',
    rankTag: '点评榜单',
    rankText: '拱墅区好评榜第3名',
    address: '金华路锦昌文华苑29号',
    phone: '0571-88118866',
    openHours: '10:00-22:00',
    photos: [
      { id: 'p1', type: '菜品图片', image: detailPhotoDish1 },
      { id: 'p2', type: '门店图片', image: detailPhotoStore1 },
    ],
    voucher: {
      title: '50元代金券',
      subTitle: '周一至周日均可使用',
      price: '￥47.50',
      discount: '9.5折',
      actionText: '抢购',
    },
    reviewSummary: {
      count: 119,
      tags: [
        '味道赞(19)',
        '牛肉赞(16)',
        '菜品不错(11)',
        '回头客(4)',
        '分量足(4)',
        '停车方便(3)',
        '海鲜棒(3)',
        '饮品赞(3)',
        '朋友聚餐(6)',
      ],
    },
    reviews: [
      {
        id: 'review-001',
        userName: '叶小乙',
        level: 'Lv5',
        score: '4.8',
        content:
          '某平台上买的券，价格很合适，工作日中午来吃也不会很挤。招牌牛肉和奶茶都不错，整体口味偏稳定。',
        images: [reviewPhoto1, reviewPhoto2],
        views: 641,
        comments: 5,
      },
      {
        id: 'review-002',
        userName: '阿满今天吃什么',
        level: 'Lv4',
        score: '4.6',
        content:
          '环境比想象中更干净，出餐速度快，适合朋友小聚。虾饺和叉烧包比较推荐，回头会再来。',
        images: [reviewPhoto2],
        views: 382,
        comments: 3,
      },
    ],
    copyright: 'copyright ©2026.com',
  },
  'shop-002': {
    id: 'shop-002',
    name: '李贵洪涛烤肉·老北京铜锅涮羊肉',
    score: '4.6',
    commentCount: 2158,
    tasteScore: '4.8',
    envScore: '4.6',
    serviceScore: '4.6',
    rankTag: '口碑优选',
    rankText: '拱宸桥烧烤热门榜第2名',
    address: '上塘路1035号（中国工商银行旁）',
    phone: '0571-88997766',
    openHours: '11:00-22:30',
    photos: [
      { id: 'p3', type: '菜品图片', image: detailPhotoDish1 },
      { id: 'p4', type: '门店图片', image: merchantCover2 },
    ],
    voucher: {
      title: '100元代金券',
      subTitle: '夜宵时段同样可用',
      price: '￥88.00',
      discount: '8.8折',
      actionText: '抢购',
    },
    reviewSummary: {
      count: 86,
      tags: ['肉质好(14)', '锅底香(12)', '适合聚餐(9)', '服务热情(7)'],
    },
    reviews: [],
    copyright: 'copyright ©2026.com',
  },
  'shop-003': {
    id: 'shop-003',
    name: '新白鹿餐厅（运河上街店）',
    score: '4.7',
    commentCount: 4126,
    tasteScore: '4.8',
    envScore: '4.8',
    serviceScore: '4.7',
    rankTag: '点评榜单',
    rankText: '运河上街人气榜第1名',
    address: '台州路2号运河上街购物中心5F',
    phone: '0571-88776655',
    openHours: '10:00-21:30',
    photos: [
      { id: 'p5', type: '菜品图片', image: merchantCover3 },
      { id: 'p6', type: '门店图片', image: detailPhotoStore1 },
    ],
    voucher: {
      title: '80元代金券',
      subTitle: '周末节假日通用',
      price: '￥74.00',
      discount: '9.2折',
      actionText: '抢购',
    },
    reviewSummary: {
      count: 132,
      tags: ['适合家庭(12)', '出品稳定(10)', '环境好(9)', '停车方便(6)'],
    },
    reviews: [],
    copyright: 'copyright ©2026.com',
  },
}

export const merchantResponseSamples = {
  merchantListSuccess: resultOk(merchantListMock),
  merchantDetailSuccess: resultOk(merchantDetailMocks['shop-001']),
}

export const merchantSearchMock = {
  placeholder: '搜索商户名、品类、商圈',
  history: ['茶餐厅', '烤肉', '运河上街', '拱宸桥'],
  hotKeywords: ['火锅', '烧烤', '茶餐厅', '西餐', '咖啡', '夜宵'],
}
