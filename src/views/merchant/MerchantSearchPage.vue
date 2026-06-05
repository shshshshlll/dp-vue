<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { getShopTypes, getShopsByType, searchShopsByName } from '../../api/hmdp'

const emit = defineEmits(['back', 'open-page'])

const keyword = ref('')
const merchants = ref([])
const isLoading = ref(false)
const loadError = ref('')
const searchHistory = ref([])
const hotKeywords = ref([])

let searchTimer = null

function handleBack() {
  emit('back')
}

function applyKeyword(value) {
  keyword.value = value
}

function openMerchantDetail(merchant) {
  emit('open-page', 'merchant-detail', {
    merchantId: merchant.id,
    from: 'merchant-search',
  })
}

async function loadRecommendedMerchants() {
  isLoading.value = true
  loadError.value = ''

  try {
    const types = await getShopTypes()
    hotKeywords.value = types.slice(0, 6).map((item) => item.name)
    const firstType = types[0]
    merchants.value = firstType ? await getShopsByType(firstType.id) : []
  } catch (error) {
    loadError.value = error.message || '推荐商家加载失败'
    merchants.value = []
  } finally {
    isLoading.value = false
  }
}

async function fetchSearchResult(value) {
  isLoading.value = true
  loadError.value = ''

  try {
    merchants.value = await searchShopsByName(value)
  } catch (error) {
    loadError.value = error.message || '搜索失败'
    merchants.value = []
  } finally {
    isLoading.value = false
  }
}

watch(
  keyword,
  (value) => {
    const trimmed = value.trim()

    if (searchTimer) {
      window.clearTimeout(searchTimer)
      searchTimer = null
    }

    if (!trimmed) {
      loadRecommendedMerchants()
      return
    }

    searchTimer = window.setTimeout(async () => {
      if (!searchHistory.value.includes(trimmed)) {
        searchHistory.value = [trimmed, ...searchHistory.value].slice(0, 8)
      }

      await fetchSearchResult(trimmed)
    }, 280)
  },
)

onMounted(() => {
  loadRecommendedMerchants()
})

onBeforeUnmount(() => {
  if (searchTimer) {
    window.clearTimeout(searchTimer)
  }
})
</script>

<template>
  <div class="page-shell">
    <div class="page">
      <header class="search-header">
        <button class="back-btn" type="button" aria-label="返回" @click="handleBack">
          <span class="back-icon"></span>
        </button>

        <label class="search-box">
          <span class="search-icon"></span>
          <input v-model="keyword" type="search" placeholder="搜索商户名、商圈或地址" />
        </label>
      </header>

      <main class="content">
        <div class="content-stack">
          <section v-if="!keyword && searchHistory.length" class="card keyword-card">
            <div class="section-head">
              <h2>搜索历史</h2>
            </div>

            <div class="keyword-list">
              <button
                v-for="item in searchHistory"
                :key="item"
                class="keyword-chip"
                type="button"
                @click="applyKeyword(item)"
              >
                {{ item }}
              </button>
            </div>
          </section>

          <section v-if="!keyword && hotKeywords.length" class="card keyword-card">
            <div class="section-head">
              <h2>热门分类</h2>
            </div>

            <div class="keyword-list">
              <button
                v-for="item in hotKeywords"
                :key="item"
                class="keyword-chip hot"
                type="button"
                @click="applyKeyword(item)"
              >
                {{ item }}
              </button>
            </div>
          </section>

          <section class="result-section">
            <div class="section-head result-head">
              <h2>{{ keyword ? '搜索结果' : '推荐商家' }}</h2>
              <span class="result-count">{{ merchants.length }}家</span>
            </div>

            <div v-if="isLoading" class="empty-card">
              <p>正在加载商家数据...</p>
            </div>

            <div v-else-if="loadError" class="empty-card error">
              <p>{{ loadError }}</p>
            </div>

            <div v-else class="result-list">
              <article
                v-for="merchant in merchants"
                :key="merchant.id"
                class="merchant-card"
                @click="openMerchantDetail(merchant)"
              >
                <div class="merchant-cover">
                  <img :src="merchant.cover" :alt="merchant.name" />
                </div>

                <div class="merchant-info">
                  <h3>{{ merchant.name }}</h3>

                  <div class="rating-row">
                    <span class="stars">★★★★★</span>
                    <span class="score">{{ merchant.score }}</span>
                  </div>

                  <p class="merchant-area">{{ merchant.area }}</p>
                  <p class="merchant-price">{{ merchant.price }}</p>

                  <div class="address-row">
                    <span class="address-icon"></span>
                    <span class="address-text">{{ merchant.address }}</span>
                  </div>
                </div>
              </article>

              <div v-if="merchants.length === 0" class="empty-card">
                <p>没有找到相关商家，换个关键词试试。</p>
              </div>
            </div>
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

.search-header {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  padding:
    calc(env(safe-area-inset-top, 0px) + 10px)
    12px
    10px;
  background: #ffffff;
  border-bottom: 1px solid rgba(220, 228, 237, 0.88);
}

.back-btn {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: 0;
  background: transparent;
  padding: 0;
  -webkit-tap-highlight-color: transparent;
}

.back-icon {
  width: 10px;
  height: 10px;
  border-left: 2px solid #1f2f45;
  border-bottom: 2px solid #1f2f45;
  transform: rotate(45deg);
}

.search-box {
  min-width: 0;
  height: 38px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border-radius: var(--card-radius);
  background: #f4f6f8;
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

.search-box input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: #31445b;
  font-size: 13px;
}

.search-box input::placeholder {
  color: #9aa6b6;
}

.content {
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
}

.content-stack {
  width: min(100%, 420px);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
}

.card,
.merchant-card,
.empty-card {
  border-radius: var(--card-radius);
  background: #ffffff;
  box-shadow: 0 10px 24px rgba(30, 47, 86, 0.06);
}

.keyword-card {
  padding: 14px 12px;
}

.section-head,
.result-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.section-head h2,
.merchant-info h3,
.merchant-area,
.merchant-price,
.address-text,
.empty-card p {
  margin: 0;
}

.section-head h2 {
  color: #22324a;
  font-size: 14px;
  font-weight: 700;
}

.keyword-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.keyword-chip {
  min-height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 999px;
  background: #f4f7fb;
  color: #4f5f74;
  font-size: 12px;
  -webkit-tap-highlight-color: transparent;
}

.keyword-chip.hot {
  background: #fff1e8;
  color: #f57e49;
}

.result-count {
  color: #8b97a8;
  font-size: 12px;
}

.result-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 10px;
}

.merchant-card {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 10px;
  padding: 10px;
  -webkit-tap-highlight-color: transparent;
}

.merchant-cover {
  width: 96px;
  height: 96px;
  border-radius: calc(var(--card-radius) - 2px);
  overflow: hidden;
  background: #eef2f7;
}

.merchant-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.merchant-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.merchant-info h3 {
  color: #22324a;
  font-size: 15px;
  line-height: 1.35;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rating-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
}

.stars {
  color: #ffb547;
  font-size: 11px;
  letter-spacing: 1px;
  line-height: 1;
}

.score {
  color: #ff8f1f;
  font-size: 13px;
  font-weight: 700;
}

.merchant-area {
  margin-top: 8px;
  color: #5d6d81;
  font-size: 12px;
  line-height: 1.4;
}

.merchant-price {
  margin-top: 6px;
  color: #22324a;
  font-size: 13px;
  line-height: 1.4;
  font-weight: 600;
}

.address-row {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin-top: 8px;
}

.address-icon {
  width: 12px;
  height: 12px;
  margin-top: 2px;
  border-radius: 50% 50% 50% 0;
  background: #8ca0b8;
  transform: rotate(-45deg);
  flex: none;
  position: relative;
}

.address-icon::after {
  content: '';
  position: absolute;
  left: 3px;
  top: 3px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffffff;
}

.address-text {
  min-width: 0;
  color: #7d8c9f;
  font-size: 12px;
  line-height: 1.45;
}

.empty-card {
  padding: 20px 14px;
  text-align: center;
}

.empty-card.error p {
  color: #cf4d36;
}

.empty-card p {
  color: #8b97a8;
  font-size: 13px;
  line-height: 1.5;
}

@media (max-width: 420px) {
  .content-stack {
    padding: 10px;
    gap: 10px;
  }
}
</style>
