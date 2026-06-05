<script setup>
import { computed, onMounted, ref } from 'vue'
import {
  goodsDetailMock,
  goodsMock,
  goodsSearchBanner,
  goodsSearchHistoryKey,
  goodsSearchPlaceholder,
  goodsSortOptions,
  goodsTagFilters,
} from '../../mocks/goods'

const emit = defineEmits(['back', 'open-page'])

const keyword = ref('')
const searchedKeyword = ref('')
const selectedSort = ref('default')
const selectedTag = ref('all')
const searchHistory = ref([])

const showSearchResult = computed(() => searchedKeyword.value.trim().length > 0)

const filteredGoods = computed(() => {
  if (!showSearchResult.value) {
    return []
  }

  const value = searchedKeyword.value.trim().toLowerCase()

  let result = goodsMock.filter((goods) =>
    [goods.name, goods.brand, goods.category, goods.shopName, ...(goods.tags || [])]
      .join(' ')
      .toLowerCase()
      .includes(value),
  )

  if (selectedTag.value !== 'all') {
    result = result.filter((goods) => goods.tags.includes(selectedTag.value))
  }

  if (selectedSort.value === 'sales') {
    result = [...result].sort((a, b) => b.soldCount - a.soldCount)
  } else if (selectedSort.value === 'price') {
    result = [...result].sort((a, b) => a.price - b.price)
  } else if (selectedSort.value === 'newest') {
    result = [...result].sort((a, b) => b.id.localeCompare(a.id))
  }

  return result
})

function loadHistory() {
  try {
    const raw = window.localStorage.getItem(goodsSearchHistoryKey)
    searchHistory.value = raw ? JSON.parse(raw) : []
  } catch {
    searchHistory.value = []
  }
}

function saveHistory(value) {
  const next = [value, ...searchHistory.value.filter((item) => item !== value)].slice(0, 10)
  searchHistory.value = next
  window.localStorage.setItem(goodsSearchHistoryKey, JSON.stringify(next))
}

function submitSearch(value = keyword.value) {
  const normalizedValue = value.trim()
  if (!normalizedValue) {
    searchedKeyword.value = ''
    selectedTag.value = 'all'
    return
  }

  keyword.value = normalizedValue
  searchedKeyword.value = normalizedValue
  selectedTag.value = 'all'
  saveHistory(normalizedValue)
}

function clearHistory() {
  searchHistory.value = []
  window.localStorage.removeItem(goodsSearchHistoryKey)
}

function openGoodsDetail(goods) {
  emit('open-page', 'goods-detail', {
    goodsId: goods.id,
    from: 'goods-search',
  })
}

function handleBack() {
  emit('back')
}

onMounted(() => {
  loadHistory()
})
</script>

<template>
  <div class="page-shell">
    <div class="page">
      <header class="search-header">
        <button class="back-btn" type="button" aria-label="返回" @click="handleBack">
          <span class="back-icon"></span>
        </button>

        <div class="search-box">
          <span class="search-icon"></span>
          <input
            v-model="keyword"
            type="search"
            :placeholder="goodsSearchPlaceholder"
            @keydown.enter.prevent="submitSearch()"
          />
          <button class="search-action" type="button" @click="submitSearch()">搜索</button>
        </div>
      </header>

      <main class="content">
        <div class="content-stack">
          <template v-if="!showSearchResult">
            <section class="card history-card">
              <div class="section-head">
                <h2>历史搜索</h2>
                <button
                  v-if="searchHistory.length"
                  class="clear-btn"
                  type="button"
                  @click="clearHistory"
                >
                  清空
                </button>
              </div>

              <div v-if="searchHistory.length" class="history-list">
                <button
                  v-for="item in searchHistory"
                  :key="item"
                  class="history-chip"
                  type="button"
                  @click="submitSearch(item)"
                >
                  {{ item }}
                </button>
              </div>

              <p v-else class="empty-text">还没有搜索记录，试试输入“青岛”或“零食”。</p>
            </section>
          </template>

          <template v-else>
            <section class="banner-card">
              <span class="banner-badge">{{ goodsSearchBanner.badge }}</span>
              <div class="banner-copy">
                <h2>{{ goodsSearchBanner.title }}</h2>
                <p>{{ goodsSearchBanner.desc }}</p>
              </div>
              <div class="banner-visual" aria-hidden="true">
                <span class="banner-orb"></span>
                <span class="banner-block"></span>
              </div>
            </section>

            <section class="filter-card">
              <div class="sort-row">
                <button
                  v-for="item in goodsSortOptions"
                  :key="item.value"
                  class="sort-chip"
                  :class="{ active: item.value === selectedSort }"
                  type="button"
                  @click="selectedSort = item.value"
                >
                  {{ item.label }}
                </button>
              </div>

              <div class="tag-row">
                <button
                  v-for="item in goodsTagFilters"
                  :key="item.value"
                  class="tag-chip"
                  :class="{ active: item.value === selectedTag }"
                  type="button"
                  @click="selectedTag = item.value"
                >
                  {{ item.label }}
                </button>
              </div>
            </section>

            <section class="goods-section">
              <div class="section-head">
                <h2>商品结果</h2>
                <span class="result-count">{{ filteredGoods.length }}件</span>
              </div>

              <div v-if="filteredGoods.length" class="goods-list">
                <article
                  v-for="goods in filteredGoods"
                  :key="goods.id"
                  class="goods-card"
                  @click="openGoodsDetail(goodsDetailMock[goods.id] || goods)"
                >
                  <div class="goods-cover">
                    <img :src="goods.cover" :alt="goods.name" />
                  </div>

                  <div class="goods-main">
                    <div class="goods-tags">
                      <span v-for="tag in goods.tags.slice(0, 2)" :key="tag" class="goods-tag">
                        {{ tag }}
                      </span>
                    </div>

                    <h3>{{ goods.name }}</h3>
                    <p class="goods-shop">{{ goods.shopName }}</p>

                    <div class="goods-price-row">
                      <strong>￥{{ goods.price }}</strong>
                      <span>￥{{ goods.originPrice }}</span>
                    </div>

                    <div class="goods-meta">
                      <span>{{ goods.brand }}</span>
                      <span>{{ goods.category }}</span>
                      <span>已售{{ goods.soldCount }}</span>
                    </div>
                  </div>
                </article>
              </div>

              <div v-else class="empty-card">
                <p>没有找到相关商品，换个关键词试试。</p>
              </div>
            </section>
          </template>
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
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  padding: 0 6px 0 12px;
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

.search-action {
  min-width: 52px;
  height: 28px;
  border: 0;
  border-radius: calc(var(--card-radius) - 4px);
  background: #2f69ea;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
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
.filter-card,
.goods-card,
.empty-card,
.banner-card {
  border-radius: var(--card-radius);
  background: #ffffff;
  box-shadow: 0 10px 24px rgba(30, 47, 86, 0.06);
}

.history-card {
  padding: 14px 12px;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.section-head h2,
.empty-text,
.banner-copy h2,
.banner-copy p,
.goods-main h3,
.goods-shop,
.empty-card p {
  margin: 0;
}

.section-head h2 {
  color: #22324a;
  font-size: 14px;
  font-weight: 700;
}

.clear-btn {
  border: 0;
  background: transparent;
  color: #8d9bb0;
  font-size: 12px;
}

.history-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.history-chip {
  min-height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 999px;
  background: #f4f7fb;
  color: #4f5f74;
  font-size: 12px;
}

.empty-text {
  margin-top: 12px;
  color: #8b97a8;
  font-size: 13px;
  line-height: 1.5;
}

.banner-card {
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 108px;
  gap: 12px;
  padding: 16px;
  background: linear-gradient(135deg, #fff1eb 0%, #ffe0d2 100%);
}

.banner-badge {
  position: absolute;
  top: 14px;
  left: 16px;
  min-height: 24px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  border-radius: calc(var(--card-radius) - 4px);
  background: rgba(255, 255, 255, 0.66);
  color: #f26f42;
  font-size: 11px;
  font-weight: 700;
}

.banner-copy {
  padding-top: 28px;
}

.banner-copy h2 {
  color: #21324b;
  font-size: 19px;
  line-height: 1.2;
  font-weight: 700;
}

.banner-copy p {
  margin-top: 8px;
  color: #6d7d92;
  font-size: 12px;
  line-height: 1.55;
}

.banner-visual {
  min-height: 108px;
  position: relative;
  border-radius: calc(var(--card-radius) - 2px);
  overflow: hidden;
  background: rgba(255, 255, 255, 0.35);
}

.banner-orb,
.banner-block {
  position: absolute;
  border-radius: var(--card-radius);
}

.banner-orb {
  width: 74px;
  height: 74px;
  right: 12px;
  top: 12px;
  background: rgba(255, 143, 98, 0.24);
}

.banner-block {
  width: 84px;
  height: 42px;
  left: 18px;
  bottom: 16px;
  background: linear-gradient(135deg, #ff9465 0%, #ff5f6b 100%);
  transform: rotate(-14deg);
}

.filter-card {
  padding: 12px;
}

.sort-row,
.tag-row {
  display: flex;
  gap: 8px;
  overflow-x: auto;
}

.tag-row {
  margin-top: 10px;
}

.sort-chip,
.tag-chip {
  min-height: 30px;
  padding: 0 12px;
  border: 0;
  border-radius: 999px;
  white-space: nowrap;
  background: #f4f7fb;
  color: #5d6d81;
  font-size: 12px;
}

.sort-chip.active,
.tag-chip.active {
  background: #edf3ff;
  color: #2f69ea;
  font-weight: 700;
}

.result-count {
  color: #8b97a8;
  font-size: 12px;
}

.goods-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 10px;
}

.goods-card {
  display: grid;
  grid-template-columns: 104px minmax(0, 1fr);
  gap: 12px;
  padding: 10px;
}

.goods-cover {
  width: 104px;
  height: 104px;
  border-radius: calc(var(--card-radius) - 2px);
  overflow: hidden;
  background: #eef2f7;
}

.goods-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.goods-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.goods-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.goods-tag {
  min-height: 20px;
  padding: 0 8px;
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  background: #fff1e8;
  color: #f57e49;
  font-size: 10px;
  font-weight: 700;
}

.goods-main h3 {
  margin-top: 8px;
  color: #22324a;
  font-size: 15px;
  line-height: 1.4;
  font-weight: 700;
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.goods-shop {
  margin-top: 6px;
  color: #6f7f93;
  font-size: 12px;
}

.goods-price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-top: 10px;
}

.goods-price-row strong {
  color: #ff6b3d;
  font-size: 19px;
  line-height: 1;
}

.goods-price-row span {
  color: #9aa6b6;
  font-size: 12px;
  text-decoration: line-through;
}

.goods-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 8px;
  color: #7d8c9f;
  font-size: 11px;
}

.empty-card {
  margin-top: 10px;
  padding: 20px 14px;
  text-align: center;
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

  .banner-card {
    grid-template-columns: minmax(0, 1fr) 96px;
    padding: 14px;
  }

  .goods-card {
    grid-template-columns: 96px minmax(0, 1fr);
  }

  .goods-cover {
    width: 96px;
    height: 96px;
  }
}
</style>
