<script setup>
import { computed, onMounted, ref } from 'vue'

import PageTopBar from '../../components/navigation/PageTopBar.vue'
import { getHotBlogs, getShopById, getVouchersByShopId } from '../../api/hmdp'

const props = defineProps({
  merchantId: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['back'])

const merchant = ref(null)
const vouchers = ref([])
const hotBlogs = ref([])
const isLoading = ref(false)
const loadError = ref('')

const gallery = computed(() => merchant.value?.images?.length ? merchant.value.images : [merchant.value?.cover].filter(Boolean))

async function loadMerchantDetail() {
  if (!props.merchantId) {
    loadError.value = '缺少商家编号'
    return
  }

  isLoading.value = true
  loadError.value = ''

  try {
    const [shop, voucherList, blogs] = await Promise.all([
      getShopById(props.merchantId),
      getVouchersByShopId(props.merchantId),
      getHotBlogs(1),
    ])

    merchant.value = shop
    vouchers.value = voucherList
    hotBlogs.value = blogs.slice(0, 2)
  } catch (error) {
    loadError.value = error.message || '商家详情加载失败'
  } finally {
    isLoading.value = false
  }
}

function handleBack() {
  emit('back')
}

function handleMore() {
  console.log('open merchant more actions')
}

function handleNavigate() {
  if (merchant.value?.address) {
    window.alert(`导航地址：${merchant.value.address}`)
  }
}

onMounted(() => {
  loadMerchantDetail()
})
</script>

<template>
  <div class="page-shell">
    <div class="page">
      <PageTopBar
        title=""
        mode="back"
        action-mode="more"
        :accent-line="true"
        @back="handleBack"
        @more="handleMore"
      />

      <main class="content">
        <div v-if="isLoading" class="status-card">正在加载商家详情...</div>
        <div v-else-if="loadError" class="status-card error">{{ loadError }}</div>

        <div v-else-if="merchant" class="content-stack">
          <section class="card base-card">
            <h1>{{ merchant.name }}</h1>

            <div class="score-row">
              <span class="stars">★★★★★</span>
              <strong>{{ merchant.score }}</strong>
              <span class="comment-count">{{ merchant.comments }}条评价</span>
            </div>

            <div class="metric-row">
              <span>销量 {{ merchant.sold }}</span>
              <span>商圈 {{ merchant.area }}</span>
              <span>人均 {{ merchant.price }}</span>
            </div>
          </section>

          <section class="card photo-card">
            <div class="photo-list">
              <div v-for="image in gallery" :key="image" class="photo-item">
                <img :src="image" :alt="merchant.name" />
              </div>
            </div>

            <div class="address-box">
              <p class="address-text">{{ merchant.address }}</p>
              <div class="address-actions">
                <button class="mini-action" type="button" @click="handleNavigate">
                  <span class="car-icon"></span>
                </button>
              </div>
            </div>
          </section>

          <section class="card time-card">
            <div class="time-left">
              <span class="time-icon"></span>
              <div>
                <p class="time-label">营业时间</p>
                <strong>{{ merchant.openHours || '暂无营业时间' }}</strong>
              </div>
            </div>
            <button class="detail-link" type="button">查看详情 ></button>
          </section>

          <section class="card voucher-card">
            <div class="section-head">
              <h2>代金券</h2>
            </div>

            <div v-if="vouchers.length" class="voucher-list">
              <div v-for="voucher in vouchers" :key="voucher.id" class="voucher-body">
                <div class="voucher-copy">
                  <strong>{{ voucher.title }}</strong>
                  <p>{{ voucher.subTitle }}</p>
                  <span class="voucher-rule">{{ voucher.rules }}</span>
                </div>

                <div class="voucher-side">
                  <div class="voucher-price">
                    <strong>{{ voucher.priceText }}</strong>
                    <span>门市价 {{ voucher.payValueText }}</span>
                  </div>
                  <button class="buy-btn" type="button">抢购</button>
                </div>
              </div>
            </div>

            <div v-else class="section-empty">当前商家暂无可用代金券</div>
          </section>

          <section class="card review-card">
            <div class="section-head review-head">
              <h2>热门笔记</h2>
              <span class="detail-link">/blog/hot</span>
            </div>

            <article v-for="blog in hotBlogs" :key="blog.id" class="review-item">
              <div class="review-avatar">
                <img v-if="blog.icon" :src="blog.icon" :alt="blog.name" />
                <span v-else>{{ blog.name?.slice(0, 1) || '游' }}</span>
              </div>

              <div class="review-main">
                <div class="review-user">
                  <strong>{{ blog.name }}</strong>
                  <span>点赞 {{ blog.liked }}</span>
                </div>

                <p class="review-text">{{ blog.title || blog.content }}</p>

                <div v-if="blog.images.length" class="review-images">
                  <div v-for="image in blog.images.slice(0, 3)" :key="image" class="review-image">
                    <img :src="image" alt="热门笔记图片" />
                  </div>
                </div>

                <div class="review-meta">
                  <span>评论 {{ blog.comments }}</span>
                </div>
              </div>
            </article>

            <div v-if="!hotBlogs.length" class="section-empty">后端当前没有返回热门笔记数据</div>
          </section>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.page-shell {
  width: 100%;
  min-width: 316px;
  height: 100dvh;
  min-height: 100%;
  background: #f2f4f7;
  overflow-x: auto;
  overflow-y: hidden;
}

.page {
  width: 100%;
  min-width: 316px;
  height: 100%;
  min-height: 100dvh;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  overflow: hidden;
  background: #f2f4f7;
}

.content {
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f2f4f7;
}

.status-card {
  width: min(100%, 420px);
  margin: 12px auto 0;
  padding: 24px 18px;
  border-radius: var(--card-radius);
  background: #ffffff;
  text-align: center;
  color: #536276;
  box-shadow: 0 10px 24px rgba(30, 47, 86, 0.06);
}

.status-card.error {
  color: #cf4d36;
}

.content-stack {
  width: min(100%, 420px);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 12px 18px;
}

.card {
  background: #ffffff;
  border-radius: var(--card-radius);
  box-shadow: 0 10px 24px rgba(30, 47, 86, 0.06);
}

.base-card,
.photo-card,
.time-card,
.voucher-card,
.review-card {
  padding: 14px;
}

.base-card h1,
.section-head h2,
.voucher-copy strong,
.voucher-copy p,
.address-text,
.time-label,
.review-text,
.section-empty {
  margin: 0;
}

.base-card h1 {
  color: #22324a;
  font-size: 21px;
  line-height: 1.3;
  font-weight: 700;
}

.score-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
}

.stars {
  color: #ffb547;
  font-size: 12px;
  letter-spacing: 1px;
  line-height: 1;
}

.score-row strong {
  color: #ff8f1f;
  font-size: 18px;
  line-height: 1;
}

.comment-count {
  color: #7d8c9f;
  font-size: 12px;
}

.metric-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 10px;
  color: #4f5f74;
  font-size: 13px;
}

.photo-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.photo-item {
  height: 108px;
  border-radius: calc(var(--card-radius) - 2px);
  overflow: hidden;
  background: #eef2f7;
}

.photo-item img,
.review-image img,
.review-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.address-box {
  margin-top: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.address-text {
  flex: 1;
  color: #4f5f74;
  font-size: 13px;
  line-height: 1.5;
}

.address-actions {
  display: flex;
  gap: 8px;
}

.mini-action {
  width: 38px;
  height: 38px;
  border: 0;
  border-radius: 50%;
  background: #f4f7fb;
  display: grid;
  place-items: center;
}

.car-icon,
.time-icon {
  display: block;
}

.car-icon {
  width: 15px;
  height: 10px;
  border-radius: 3px;
  background: #4a6bff;
  position: relative;
}

.car-icon::before,
.car-icon::after {
  content: '';
  position: absolute;
  bottom: -4px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #2940aa;
}

.car-icon::before {
  left: 1px;
}

.car-icon::after {
  right: 1px;
}

.time-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.time-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.time-icon {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid #87a2ff;
  position: relative;
}

.time-icon::before,
.time-icon::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  background: #87a2ff;
  transform-origin: top center;
}

.time-icon::before {
  width: 2px;
  height: 8px;
  transform: translate(-50%, -100%);
}

.time-icon::after {
  width: 6px;
  height: 2px;
  transform: translateY(-50%);
}

.time-label {
  color: #7d8c9f;
  font-size: 12px;
}

.time-left strong {
  color: #22324a;
  font-size: 14px;
}

.detail-link {
  border: 0;
  padding: 0;
  background: transparent;
  color: #2450d8;
  font-size: 12px;
}

.section-head,
.review-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.section-head h2 {
  color: #22324a;
  font-size: 16px;
  font-weight: 700;
}

.voucher-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 10px;
}

.voucher-body {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px;
  border-radius: calc(var(--card-radius) - 2px);
  background: linear-gradient(135deg, #fff5ef, #fff0e6);
}

.voucher-copy {
  min-width: 0;
  display: grid;
  gap: 6px;
}

.voucher-copy strong {
  color: #22324a;
  font-size: 15px;
  font-weight: 700;
}

.voucher-copy p,
.voucher-rule {
  color: #6d7d90;
  font-size: 12px;
  line-height: 1.5;
}

.voucher-side {
  flex: none;
  display: grid;
  gap: 8px;
  text-align: right;
}

.voucher-price {
  display: grid;
  gap: 4px;
}

.voucher-price strong {
  color: #ff6b35;
  font-size: 18px;
}

.voucher-price span {
  color: #8b97a8;
  font-size: 11px;
}

.buy-btn {
  min-width: 70px;
  height: 32px;
  border: 0;
  border-radius: 999px;
  background: #ff6b35;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
}

.review-item {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  gap: 10px;
  margin-top: 12px;
}

.review-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  background: #edf2ff;
  color: #4a67d6;
  display: grid;
  place-items: center;
  font-size: 16px;
  font-weight: 700;
}

.review-main {
  min-width: 0;
  display: grid;
  gap: 8px;
}

.review-user,
.review-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.review-user strong {
  color: #22324a;
  font-size: 14px;
}

.review-user span,
.review-meta span {
  color: #7d8c9f;
  font-size: 12px;
}

.review-text {
  color: #4f5f74;
  font-size: 13px;
  line-height: 1.6;
}

.review-images {
  display: flex;
  gap: 8px;
}

.review-image {
  width: 78px;
  height: 78px;
  border-radius: 10px;
  overflow: hidden;
  background: #eef2f7;
}

.section-empty {
  margin-top: 12px;
  color: #8b97a8;
  font-size: 13px;
  line-height: 1.5;
}
</style>
