# HM-DianPing Frontend API Contract

这份文档根据当前后端代码整理，供前端在后端未启动时进行页面开发、接口封装和功能测试。

## 统一返回结构

后端统一返回 `Result`：

```json
{
  "success": true,
  "errorMsg": null,
  "data": {},
  "total": null
}
```

字段含义：

- `success`: 是否成功
- `errorMsg`: 失败时的错误信息
- `data`: 业务数据
- `total`: 仅部分列表接口可能使用；当前多数接口未返回

失败示例：

```json
{
  "success": false,
  "errorMsg": "手机号格式错误",
  "data": null,
  "total": null
}
```

## 认证相关

### 1. 发送验证码

- 方法：`POST`
- 路径：`/user/code`
- 参数：Query 参数

请求：

```http
POST /user/code?phone=13800138000
```

成功响应：

```json
{
  "success": true,
  "errorMsg": null,
  "data": null,
  "total": null
}
```

失败响应：

```json
{
  "success": false,
  "errorMsg": "手机号格式错误",
  "data": null,
  "total": null
}
```

### 2. 登录

- 方法：`POST`
- 路径：`/user/login`
- 请求体：JSON

请求体结构：

```json
{
  "phone": "13800138000",
  "code": "123456",
  "password": ""
}
```

注意：

- 后端 DTO 有 `phone`、`code`、`password`
- 但当前实现只校验 `phone + code`
- 当前后端没有真正支持“密码登录”
- 前端可以保留密码登录 UI，但联调前要把它视为“待后端补齐能力”

成功响应：

```json
{
  "success": true,
  "errorMsg": null,
  "data": "mock-token-abc123",
  "total": null
}
```

说明：

- `data` 是登录 token 字符串
- 前端应保存 token，后续放到请求头里

失败响应：

```json
{
  "success": false,
  "errorMsg": "验证码错误",
  "data": null,
  "total": null
}
```

### 3. 获取当前登录用户

- 方法：`GET`
- 路径：`/user/me`

成功响应：

```json
{
  "success": true,
  "errorMsg": null,
  "data": {
    "id": 1001,
    "nickName": "user_a8f3km2q",
    "icon": "/imgs/icons/default-user.png"
  },
  "total": null
}
```

`data` 结构对应 `UserDTO`：

```ts
type UserDTO = {
  id: number
  nickName: string
  icon: string
}
```

### 4. 获取用户详情

- 方法：`GET`
- 路径：`/user/info/{id}`

成功响应：

```json
{
  "success": true,
  "errorMsg": null,
  "data": {
    "userId": 1001,
    "city": "上海",
    "introduce": "喜欢探店和记录生活",
    "fans": 28,
    "followee": 12,
    "gender": true,
    "birthday": "1998-08-18",
    "credits": 520,
    "level": true
  },
  "total": null
}
```

空详情响应：

```json
{
  "success": true,
  "errorMsg": null,
  "data": null,
  "total": null
}
```

## 店铺相关

### 1. 店铺类型列表

- 方法：`GET`
- 路径：`/shop-type/list`

成功响应：

```json
{
  "success": true,
  "errorMsg": null,
  "data": [
    {
      "id": 1,
      "name": "美食",
      "icon": "/types/food.png",
      "sort": 1,
      "createTime": "2026-05-01T09:00:00",
      "updateTime": "2026-05-01T09:00:00"
    }
  ],
  "total": null
}
```

### 2. 店铺详情

- 方法：`GET`
- 路径：`/shop/{id}`

`data` 结构核心字段：

```ts
type Shop = {
  id: number
  name: string
  typeId: number
  images: string
  area: string
  address: string
  x: number
  y: number
  avgPrice: number
  sold: number
  comments: number
  score: number
  openHours: string
  createTime?: string
  updateTime?: string
  distance?: number
}
```

### 3. 按类型分页查询店铺

- 方法：`GET`
- 路径：`/shop/of/type`
- 参数：`typeId`、`current`

说明：

- 当前返回 `Result.ok(page.getRecords())`
- 也就是只返回数组，不带 `total`

成功响应：

```json
{
  "success": true,
  "errorMsg": null,
  "data": [
    {
      "id": 1,
      "name": "绿野轻食",
      "typeId": 1,
      "images": "/shops/shop-1-cover.png,/shops/shop-1-2.png",
      "area": "浦东",
      "address": "张杨路 1888 号",
      "x": 121.544,
      "y": 31.233,
      "avgPrice": 56,
      "sold": 321,
      "comments": 88,
      "score": 47,
      "openHours": "10:00-21:30",
      "distance": 860
    }
  ],
  "total": null
}
```

### 4. 按名称分页搜索店铺

- 方法：`GET`
- 路径：`/shop/of/name`
- 参数：`name`、`current`

返回结构同上。

## 笔记相关

### 1. 热门笔记

- 方法：`GET`
- 路径：`/blog/hot`
- 参数：`current`

`Blog` 返回时包含后端补充的作者信息：

```ts
type Blog = {
  id: number
  shopId: number
  userId: number
  icon?: string
  name?: string
  title: string
  images: string
  content: string
  liked: number
  comments: number
  createTime: string
  updateTime: string
}
```

### 2. 我的笔记

- 方法：`GET`
- 路径：`/blog/of/me`
- 参数：`current`

返回结构：`Result.ok(Blog[])`

### 3. 发布笔记

- 方法：`POST`
- 路径：`/blog`

请求体：

```json
{
  "shopId": 1,
  "title": "周末探店",
  "images": "/blogs/b1.png,/blogs/b2.png",
  "content": "环境很舒服，适合朋友聚会"
}
```

成功响应：

```json
{
  "success": true,
  "errorMsg": null,
  "data": 20001,
  "total": null
}
```

### 4. 点赞笔记

- 方法：`PUT`
- 路径：`/blog/like/{id}`

成功响应：

```json
{
  "success": true,
  "errorMsg": null,
  "data": null,
  "total": null
}
```

## 优惠券相关

### 1. 查询店铺优惠券列表

- 方法：`GET`
- 路径：`/voucher/list/{shopId}`

`Voucher` 核心字段：

```ts
type Voucher = {
  id: number
  shopId: number
  title: string
  subTitle: string
  rules: string
  payValue: number
  actualValue: number
  type: number
  status: number
  stock: number
  beginTime: string
  endTime: string
}
```

### 2. 秒杀下单

- 方法：`POST`
- 路径：`/voucher-order/seckill/{id}`

成功响应：

```json
{
  "success": true,
  "errorMsg": null,
  "data": 30001,
  "total": null
}
```

常见失败响应：

```json
{
  "success": false,
  "errorMsg": "库存不足",
  "data": null,
  "total": null
}
```

## 前端开发注意点

### 1. 当前最稳定的前端 contract

优先建议先围绕这些页面开发：

- 登录页
- 用户信息页
- 店铺列表页
- 店铺详情页
- 热门笔记列表页
- 优惠券列表页

### 2. 当前已知后端限制

- 密码登录 UI 已有，但后端尚未真正支持密码校验
- 列表接口多数不返回 `total`
- `/follow` 目前没有接口实现
- `/user/logout` 返回“功能未完成”

### 3. 前端适配建议

- 前端统一封装 `Result<T>`
- 列表分页先按“是否返回空数组”判断是否加载完
- 登录态建议缓存 token 和当前用户信息
- `images` 字段多数是逗号分隔字符串，前端需要自己拆成数组
