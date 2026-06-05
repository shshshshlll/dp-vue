<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import TabBar from '../../components/navigation/TabBar.vue'

const props = defineProps({
  activeTab: {
    type: String,
    default: 'home',
  },
  city: {
    type: String,
    default: '南京市',
  },
})

const emit = defineEmits(['tab-change', 'open-page'])

const currentBanner = ref(0)
const dragOffset = ref(0)
const touchStartX = ref(0)
const touchMoved = ref(false)

const bannerList = [
  {
    id: 1,
    title: '限时抢购天天省',
    desc: '热卖商品、品牌好物和人气会场都在这里，优惠信息一屏直达。',
    image:
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1280 560'><defs><linearGradient id='g1' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23ff8c56'/><stop offset='1' stop-color='%23ff5b6a'/></linearGradient></defs><rect width='1280' height='560' fill='url(%23g1)'/><circle cx='1020' cy='120' r='120' fill='rgba(255,255,255,0.14)'/><circle cx='1140' cy='410' r='210' fill='rgba(255,255,255,0.11)'/><rect x='760' y='168' width='280' height='150' rx='28' fill='rgba(255,255,255,0.15)'/><rect x='860' y='248' width='230' height='132' rx='26' fill='rgba(255,255,255,0.22)'/></svg>",
    goodsId: 'goods-001',
  },
  {
    id: 2,
    title: '品质好物低价入手',
    desc: '精选商品按类聚合，品牌活动和优惠券同步展示，方便快速查找。',
    image:
      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1280 560'><defs><linearGradient id='g2' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%233f7cff'/><stop offset='1' stop-color='%2356c8ff'/></linearGradient></defs><rect width='1280' height='560' fill='url(%23g2)'/><circle cx='1040' cy='128' r='124' fill='rgba(255,255,255,0.13)'/><circle cx='1160' cy='402' r='210' fill='rgba(255,255,255,0.1)'/><rect x='748' y='176' width='286' height='150' rx='28' fill='rgba(255,255,255,0.16)'/><rect x='860' y='258' width='230' height='132' rx='26' fill='rgba(255,255,255,0.22)'/></svg>",
  },
]

const entryList = [
  { id: 'merchant', icon: '商', title: '商家显示', tone: 'orange' },
  { id: 'account', icon: '查', title: '订单查询', tone: 'blue' },
  { id: 'cloud', icon: '云', title: '云上会场', tone: 'teal' },
  { id: 'benefit', icon: '惠', title: '权益中心', tone: 'purple' },
]

const recommendCards = [
  {
    id: 'news-1',
    badge: '热门资讯',
    title: '活动早报',
    desc: '平台促销和上新信息都会在这里集中展示。',
    tone: 'sky',
  },
  {
    id: 'news-2',
    badge: '爆款精选',
    title: '本周抢购清单',
    desc: '热卖商品和会场折扣整理成合集，方便快速挑选。',
    tone: 'orange',
  },
  {
    id: 'news-3',
    badge: '购物指南',
    title: '下单前必看',
    desc: '包邮规则、售后服务和活动玩法提前告诉你。',
    tone: 'teal',
  },
]

const tabItems = [
  { value: 'home', label: '首页' },
  { value: 'discover', label: '发现' },
  { value: 'service', label: '服务' },
]

const bannerTrackStyle = computed(() => ({
  transform: `translateX(calc(-${currentBanner.value * 100}% + ${dragOffset.value}px))`,
  transition: dragOffset.value === 0 ? 'transform 280ms ease' : 'none',
}))

const bannerTimer = window.setInterval(() => {
  goToBanner(currentBanner.value + 1)
}, 3200)

function goToBanner(index) {
  const total = bannerList.length
  currentBanner.value = (index + total) % total
}

function handleTabChange(value) {
  emit('tab-change', value)
}

function handleEntrySelect(entry) {
  if (entry?.id === 'account') {
    emit('open-page', 'account-query')
    return
  }

  if (entry?.id === 'merchant') {
    emit('open-page', 'merchant-list')
  }
}

function openCitySelect() {
  emit('open-page', 'city-select')
}

function openGoodsSearch() {
  emit('open-page', 'goods-search')
}

function handleBannerClick(banner) {
  if (touchMoved.value) {
    touchMoved.value = false
    return
  }

  if (banner.goodsId) {
    emit('open-page', 'goods-detail', {
      goodsId: banner.goodsId,
    })
  }
}

function handleTouchStart(event) {
  touchStartX.value = event.touches[0].clientX
  dragOffset.value = 0
  touchMoved.value = false
}

function handleTouchMove(event) {
  dragOffset.value = event.touches[0].clientX - touchStartX.value
  if (Math.abs(dragOffset.value) > 8) {
    touchMoved.value = true
  }
}

function handleTouchEnd() {
  if (dragOffset.value <= -50) {
    goToBanner(currentBanner.value + 1)
  } else if (dragOffset.value >= 50) {
    goToBanner(currentBanner.value - 1)
  }

  dragOffset.value = 0
  window.setTimeout(() => {
    touchMoved.value = false
  }, 0)
}

onBeforeUnmount(() => {
  window.clearInterval(bannerTimer)
})
</script>

<template>
  <div class="page-shell">
    <div class="page">
      <header class="header">
        <button class="city-entry" type="button" @click="openCitySelect">
          <span class="city-text">{{ props.city }}</span>
          <span class="city-arrow"></span>
        </button>

        <label class="search-box" @click="openGoodsSearch">
          <span class="search-icon"></span>
          <input
            class="search-input"
            type="text"
            readonly
            placeholder="Search goods, offers, brands"
            @focus="openGoodsSearch"
          />
        </label>

        <div class="header-actions">
          <button class="action-btn" type="button" aria-label="更多">···</button>
          <button class="action-btn" type="button" aria-label="消息">◎</button>
        </div>
      </header>

      <main class="content">
        <section class="banner">
          <div
            class="banner-viewport"
            @touchstart.passive="handleTouchStart"
            @touchmove.passive="handleTouchMove"
            @touchend="handleTouchEnd"
            @touchcancel="handleTouchEnd"
          >
            <div class="banner-track" :style="bannerTrackStyle">
              <article
                v-for="banner in bannerList"
                :key="banner.id"
                class="banner-panel"
                @click="handleBannerClick(banner)"
              >
                <img class="banner-image" :src="banner.image" alt="" />
                <div class="banner-mask"></div>
                <div class="banner-copy">
                  <p class="banner-tag">首页推荐</p>
                  <h1>{{ banner.title }}</h1>
                  <p>{{ banner.desc }}</p>
                </div>
              </article>
            </div>
          </div>

          <div class="banner-dots">
            <button
              v-for="(banner, index) in bannerList"
              :key="banner.id"
              class="banner-dot"
              :class="{ active: index === currentBanner }"
              type="button"
              @click="goToBanner(index)"
            ></button>
          </div>
        </section>

        <section class="main-content">
          <section class="card entry-card">
            <button
              v-for="entry in entryList"
              :key="entry.id"
              class="entry-item"
              :class="`tone-${entry.tone}`"
              type="button"
              @click="handleEntrySelect(entry)"
            >
              <span class="entry-icon">{{ entry.icon }}</span>
              <strong>{{ entry.title }}</strong>
            </button>
          </section>

          <section class="card tip-card">
            <span class="tip-badge">推荐</span>
            <p>爆款会场、限时优惠和活动提醒会在这里实时更新。</p>
          </section>

          <section class="news-section">
            <h2 class="section-title">热门资讯</h2>
            <article
              v-for="card in recommendCards"
              :key="card.id"
              class="card news-card"
              :class="`news-${card.tone}`"
            >
              <div class="news-copy">
                <span class="news-badge">{{ card.badge }}</span>
                <strong>{{ card.title }}</strong>
                <p>{{ card.desc }}</p>
              </div>
              <div class="news-visual" aria-hidden="true">
                <span class="news-orb"></span>
                <span class="news-sheet"></span>
                <span class="news-cardmark"></span>
              </div>
            </article>
          </section>

          <footer class="content-mark">
            <p>一 限时抢购生活 一</p>
            <p>活动客服 400-800-2024</p>
          </footer>
        </section>
      </main>

      <TabBar
        :model-value="props.activeTab"
        :items="tabItems"
        @update:model-value="handleTabChange"
      />
    </div>
  </div>
</template>

<style scoped>
.page-shell {
  --radius-card: var(--card-radius);
  --radius-soft: var(--card-radius);
  --shadow-card: 0 10px 24px rgba(30, 47, 86, 0.06);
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
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  overflow: hidden;
  background: #f2f4f7;
}

.header {
  display: grid;
  grid-template-columns: minmax(76px, auto) 1fr auto;
  align-items: center;
  gap: 10px;
  padding:
    calc(env(safe-area-inset-top, 0px) + 10px)
    12px
    10px;
  background: #ffffff;
}

.city-entry,
.action-btn,
.entry-item,
.banner-dot {
  border: 0;
}

.city-entry {
  min-width: 0;
  height: 36px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 2px 0 0;
  background: transparent;
  color: #1e2f45;
  font-size: 14px;
  font-weight: 600;
  -webkit-tap-highlight-color: transparent;
}

.city-text {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.city-arrow {
  width: 8px;
  height: 8px;
  border-right: 2px solid #7b8799;
  border-bottom: 2px solid #7b8799;
  transform: rotate(45deg) translateY(-1px);
}

.search-box {
  min-width: 0;
  height: 36px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border-radius: var(--card-radius);
  background: #f4f6f8;
  color: #9aa6b6;
  -webkit-tap-highlight-color: transparent;
}

.search-icon {
  width: 12px;
  height: 12px;
  border: 2px solid #7d8898;
  border-radius: 50%;
  position: relative;
  flex: none;
}

.search-icon::after {
  content: '';
  position: absolute;
  right: -5px;
  bottom: -3px;
  width: 6px;
  height: 2px;
  border-radius: 999px;
  background: #7d8898;
  transform: rotate(45deg);
}

.search-input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: #31445b;
  font-size: 13px;
  line-height: 1;
  pointer-events: none;
}

.search-input::placeholder {
  color: #9aa6b6;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.action-btn {
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border-radius: var(--card-radius);
  background: #f4f6f8;
  color: #5d6d81;
  font-size: 13px;
}

.content {
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f2f4f7;
}

.banner {
  padding: 0 0 8px;
  background: #ffffff;
}

.banner-viewport {
  overflow: hidden;
}

.banner-track {
  display: flex;
  width: 100%;
}

.banner-panel {
  position: relative;
  flex: 0 0 100%;
  aspect-ratio: 16 / 7;
  overflow: hidden;
  background: #dde4ef;
}

.banner-image,
.banner-mask,
.banner-copy {
  position: absolute;
  inset: 0;
}

.banner-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.banner-mask {
  background: linear-gradient(90deg, rgba(19, 26, 50, 0.35), rgba(19, 26, 50, 0.06));
}

.banner-copy {
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
  padding: 0 18px;
  color: #ffffff;
}

.banner-tag,
.banner-copy h1,
.banner-copy p,
.tip-card p,
.news-copy strong,
.news-copy p,
.content-mark p {
  margin: 0;
}

.banner-tag {
  width: fit-content;
  padding: 4px 10px;
  border-radius: var(--card-radius);
  background: rgba(255, 255, 255, 0.18);
  font-size: 11px;
  font-weight: 700;
}

.banner-copy h1 {
  max-width: 68%;
  font-size: clamp(22px, 6vw, 28px);
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.03em;
}

.banner-copy p {
  max-width: 72%;
  font-size: 12px;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.9);
}

.banner-dots {
  display: flex;
  justify-content: center;
  gap: 6px;
  padding-top: 10px;
}

.banner-dot {
  width: 7px;
  height: 7px;
  padding: 0;
  border-radius: var(--card-radius);
  background: #d3d9e3;
}

.banner-dot.active {
  width: 18px;
  background: #3d76ff;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
  background: #f2f4f7;
}

.card {
  background: #ffffff;
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
}

.entry-card {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  padding: 12px;
}

.entry-item {
  min-width: 0;
  min-height: 86px;
  padding: 12px 8px;
  border-radius: var(--radius-soft);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-align: center;
  background: #f7f9fc;
  color: #21324b;
  -webkit-tap-highlight-color: transparent;
}

.entry-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--card-radius);
  display: grid;
  place-items: center;
  color: #ffffff;
  font-size: 17px;
  font-weight: 700;
}

.entry-item strong,
.tip-card p {
  overflow: hidden;
  text-overflow: ellipsis;
}

.entry-item strong {
  width: 100%;
  white-space: nowrap;
  font-size: 13px;
  line-height: 1.3;
}

.tone-blue {
  background: linear-gradient(180deg, #f3f7ff 0%, #eef3ff 100%);
}

.tone-blue .entry-icon {
  background: linear-gradient(135deg, #5a8fff 0%, #2d68ff 100%);
}

.tone-orange {
  background: linear-gradient(180deg, #fff4ee 0%, #fff0e8 100%);
}

.tone-orange .entry-icon {
  background: linear-gradient(135deg, #ff955d 0%, #ff6a48 100%);
}

.tone-teal {
  background: linear-gradient(180deg, #edf8f5 0%, #e8f7f3 100%);
}

.tone-teal .entry-icon {
  background: linear-gradient(135deg, #36c8b4 0%, #169b8f 100%);
}

.tone-purple {
  background: linear-gradient(180deg, #f4f1ff 0%, #f0edff 100%);
}

.tone-purple .entry-icon {
  background: linear-gradient(135deg, #8a7bff 0%, #6554eb 100%);
}

.tip-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px;
}

.tip-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  min-width: 44px;
  height: 24px;
  padding: 0 10px;
  border-radius: var(--card-radius);
  background: #edf3ff;
  color: #3d6de0;
  font-size: 11px;
  font-weight: 700;
}

.tip-card p {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  color: #58687d;
  font-size: 12px;
  line-height: 1.4;
}

.news-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.section-title {
  color: #22324a;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.3;
}

.news-card {
  min-height: 98px;
  padding: 12px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 112px;
  gap: 10px;
  align-items: center;
}

.news-copy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.news-badge {
  width: fit-content;
  min-width: 52px;
  height: 22px;
  padding: 0 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--card-radius);
  font-size: 10px;
  font-weight: 700;
}

.news-copy strong {
  color: #2450d8;
  font-size: 16px;
  line-height: 1.2;
  font-weight: 700;
}

.news-copy p {
  color: #76859a;
  font-size: 12px;
  line-height: 1.45;
}

.news-visual {
  height: 74px;
  border-radius: var(--card-radius);
  position: relative;
  overflow: hidden;
}

.news-orb,
.news-sheet,
.news-cardmark {
  position: absolute;
  border-radius: var(--card-radius);
}

.news-orb {
  width: 26px;
  height: 26px;
  left: 10px;
  bottom: 8px;
}

.news-sheet {
  width: 56px;
  height: 68px;
  right: 20px;
  top: 4px;
  transform: rotate(7deg);
}

.news-cardmark {
  width: 42px;
  height: 28px;
  right: 6px;
  bottom: 10px;
  transform: rotate(-18deg);
}

.news-sky .news-badge {
  background: #eef4ff;
  color: #4c73e7;
}

.news-sky .news-visual {
  background: linear-gradient(135deg, #e7f0ff 0%, #c8dbff 100%);
}

.news-sky .news-orb {
  background: linear-gradient(135deg, rgba(255, 110, 166, 0.42), rgba(122, 200, 255, 0.34));
}

.news-sky .news-sheet {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(236, 243, 255, 0.9));
  box-shadow: 0 10px 18px rgba(80, 118, 210, 0.16);
}

.news-sky .news-cardmark {
  background: linear-gradient(135deg, #8bb8ff, #4d7cff);
}

.news-orange .news-badge {
  background: #fff1e8;
  color: #ff7c4b;
}

.news-orange .news-visual {
  background: linear-gradient(135deg, #fff0ea 0%, #ffd8c8 100%);
}

.news-orange .news-orb {
  background: linear-gradient(135deg, rgba(255, 206, 149, 0.6), rgba(255, 138, 108, 0.35));
}

.news-orange .news-sheet {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.92), rgba(255, 241, 235, 0.9));
  box-shadow: 0 10px 18px rgba(255, 138, 108, 0.16);
}

.news-orange .news-cardmark {
  background: linear-gradient(135deg, #ff9e74, #ff6d61);
}

.news-teal .news-badge {
  background: #eaf7f4;
  color: #1f9b83;
}

.news-teal .news-visual {
  background: linear-gradient(135deg, #e8f8f4 0%, #c6efe6 100%);
}

.news-teal .news-orb {
  background: linear-gradient(135deg, rgba(110, 224, 197, 0.54), rgba(107, 178, 255, 0.28));
}

.news-teal .news-sheet {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(235, 250, 246, 0.92));
  box-shadow: 0 10px 18px rgba(57, 167, 145, 0.15);
}

.news-teal .news-cardmark {
  background: linear-gradient(135deg, #4fd1b8, #2aa0af);
}

.content-mark {
  margin-top: 8px;
  padding: 12px 0 6px;
  text-align: center;
  color: #99a4b3;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.content-mark p:first-child {
  font-size: 14px;
  letter-spacing: 0.08em;
}

.content-mark p:last-child {
  font-size: 12px;
}

@media (max-width: 420px) {
  .header {
    gap: 8px;
    padding-left: 10px;
    padding-right: 10px;
  }

  .main-content {
    padding: 10px;
  }

  .entry-card {
    gap: 8px;
    padding: 10px;
  }

  .entry-item {
    min-height: 80px;
    padding: 10px 6px;
  }

  .entry-icon {
    width: 40px;
    height: 40px;
  }

  .banner-copy h1 {
    max-width: 72%;
  }

  .banner-copy p {
    max-width: 76%;
  }

  .news-card {
    grid-template-columns: minmax(0, 1fr) 104px;
    min-height: 92px;
    padding: 10px;
  }

  .news-copy strong {
    font-size: 15px;
  }

  .news-copy p {
    font-size: 11px;
  }

  .news-visual {
    height: 68px;
  }
}
</style>
