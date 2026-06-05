<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

import PageTopBar from '../../components/navigation/PageTopBar.vue'
import { getShopsByType, getShopTypes } from '../../api/hmdp'

const emit = defineEmits(['back', 'open-page'])

const filterShellRef = ref(null)
const activeFilterKey = ref('')
const shopTypes = ref([])
const merchants = ref([])
const isLoading = ref(false)
const loadError = ref('')

const selectedFilters = ref({
  typeId: '',
  distance: 'default',
  hot: 'default',
  score: 'default',
})

const localFilterMenus = {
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

const currentType = computed(() =>
  shopTypes.value.find((item) => String(item.id) === String(selectedFilters.value.typeId)) || null,
)

const filterLabels = computed(() => [
  {
    key: 'type',
    currentLabel: currentType.value?.name || '分类',
  },
  {
    key: 'distance',
    currentLabel:
      localFilterMenus.distance.find((item) => item.value === selectedFilters.value.distance)?.label || '距离',
  },
  {
    key: 'hot',
    currentLabel: localFilterMenus.hot.find((item) => item.value === selectedFilters.value.hot)?.label || '人气',
  },
  {
    key: 'score',
    currentLabel:
      localFilterMenus.score.find((item) => item.value === selectedFilters.value.score)?.label || '评分',
  },
])

const activeMenuOptions = computed(() => {
  if (activeFilterKey.value === 'type') {
    return shopTypes.value.map((item) => ({
      label: item.name,
      value: String(item.id),
    }))
  }

  return localFilterMenus[activeFilterKey.value] || []
})

const filteredMerchants = computed(() => {
  let result = merchants.value.slice()

  if (selectedFilters.value.distance !== 'default') {
    result = result.filter((merchant) => merchant.distance !== null && merchant.distance <= selectedFilters.value.distance)
  }

  if (selectedFilters.value.hot === 'sold-desc') {
    result.sort((a, b) => b.sold - a.sold)
  } else if (selectedFilters.value.hot === 'comments-desc') {
    result.sort((a, b) => b.comments - a.comments)
  } else if (selectedFilters.value.score === 'score-desc') {
    result.sort((a, b) => b.scoreValue - a.scoreValue)
  } else if (selectedFilters.value.score === 'score-asc') {
    result.sort((a, b) => a.scoreValue - b.scoreValue)
  }

  return result
})

function handleBack() {
  emit('back')
}

function handleSearch() {
  emit('open-page', 'merchant-search')
}

function handleMerchantClick(merchant) {
  emit('open-page', 'merchant-detail', {
    merchantId: merchant.id,
    from: 'merchant-list',
  })
}

function toggleFilter(key) {
  activeFilterKey.value = activeFilterKey.value === key ? '' : key
}

function closeFilter() {
  activeFilterKey.value = ''
}

async function loadMerchantsForType(typeId) {
  if (!typeId) {
    merchants.value = []
    return
  }

  isLoading.value = true
  loadError.value = ''

  try {
    merchants.value = await getShopsByType(typeId)
  } catch (error) {
    merchants.value = []
    loadError.value = error.message || '商家列表加载失败'
  } finally {
    isLoading.value = false
  }
}

async function loadShopTypesAndMerchants() {
  isLoading.value = true
  loadError.value = ''

  try {
    const types = await getShopTypes()
    shopTypes.value = types

    const initialTypeId = types[0] ? String(types[0].id) : ''
    selectedFilters.value.typeId = initialTypeId
    await loadMerchantsForType(initialTypeId)
  } catch (error) {
    loadError.value = error.message || '商家分类加载失败'
    isLoading.value = false
  }
}

async function handleFilterSelect(filterKey, option) {
  if (filterKey === 'type') {
    selectedFilters.value.typeId = option.value
    await loadMerchantsForType(option.value)
    closeFilter()
    return
  }

  selectedFilters.value[filterKey] = option.value

  if (filterKey === 'hot' && option.value !== 'default') {
    selectedFilters.value.score = 'default'
  }

  if (filterKey === 'score' && option.value !== 'default') {
    selectedFilters.value.hot = 'default'
  }

  closeFilter()
}

function handleDocumentClick(event) {
  if (!filterShellRef.value?.contains(event.target)) {
    closeFilter()
  }
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    closeFilter()
  }
}

onMounted(() => {
  loadShopTypesAndMerchants()
  document.addEventListener('click', handleDocumentClick)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleDocumentClick)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="page-shell">
    <div class="page">
      <PageTopBar title="商家" mode="back" action-mode="search" @back="handleBack" @search="handleSearch" />

      <div ref="filterShellRef" class="filter-shell">
        <section class="filter-bar">
          <button
            v-for="item in filterLabels"
            :key="item.key"
            class="filter-item"
            :class="{ 'is-active': activeFilterKey === item.key }"
            type="button"
            @click.stop="toggleFilter(item.key)"
          >
            <span>{{ item.currentLabel }}</span>
            <span class="filter-arrow"></span>
          </button>
        </section>

        <section v-if="activeFilterKey" class="filter-menu">
          <button
            v-for="option in activeMenuOptions"
            :key="`${activeFilterKey}-${option.value}`"
            class="filter-option"
            :class="{
              'is-selected':
                activeFilterKey === 'type'
                  ? selectedFilters.typeId === option.value
                  : selectedFilters[activeFilterKey] === option.value,
            }"
            type="button"
            @click="handleFilterSelect(activeFilterKey, option)"
          >
            <span>{{ option.label }}</span>
            <span
              v-if="
                activeFilterKey === 'type'
                  ? selectedFilters.typeId === option.value
                  : selectedFilters[activeFilterKey] === option.value
              "
              class="option-check"
            >
              ✓
            </span>
          </button>
        </section>
      </div>

      <main class="content">
        <div v-if="isLoading" class="status-card">正在加载商家数据...</div>
        <div v-else-if="loadError" class="status-card error">{{ loadError }}</div>
        <div v-else-if="filteredMerchants.length" class="merchant-list">
          <div class="result-meta">共找到 {{ filteredMerchants.length }} 家商家</div>

          <article
            v-for="merchant in filteredMerchants"
            :key="merchant.id"
            class="merchant-card"
            @click="handleMerchantClick(merchant)"
          >
            <div class="merchant-cover">
              <img :src="merchant.cover" :alt="merchant.name" />
            </div>

            <div class="merchant-info">
              <h2>{{ merchant.name }}</h2>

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
        </div>

        <div v-else class="empty-state">
          <strong>暂无符合条件的商家</strong>
          <p>可以切换筛选条件，查看更多附近商家。</p>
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
  grid-template-rows: auto auto minmax(0, 1fr);
  overflow: hidden;
  background: #f2f4f7;
}

.filter-shell {
  position: relative;
  z-index: 4;
  background: #ffffff;
  box-shadow: 0 8px 18px rgba(28, 43, 65, 0.04);
}

.filter-bar {
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2px;
  padding: 0 10px;
  border-bottom: 1px solid rgba(225, 232, 240, 0.9);
}

.filter-item {
  min-width: 0;
  flex: 1;
  height: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 0;
  background: transparent;
  color: #31445b;
  font-size: 13px;
  font-weight: 600;
  -webkit-tap-highlight-color: transparent;
}

.filter-item.is-active {
  color: #ff6b35;
}

.filter-arrow {
  width: 7px;
  height: 7px;
  border-right: 1.5px solid #8794a8;
  border-bottom: 1.5px solid #8794a8;
  transform: rotate(45deg) translateY(-1px);
  transition: transform 0.2s ease;
}

.filter-item.is-active .filter-arrow {
  border-color: #ff6b35;
  transform: rotate(-135deg) translateY(-1px);
}

.filter-menu {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px 12px;
  background: #ffffff;
  border-bottom: 1px solid rgba(225, 232, 240, 0.9);
}

.filter-option {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border: 0;
  border-radius: 12px;
  background: #f7f9fc;
  color: #304158;
  font-size: 13px;
  font-weight: 600;
  padding: 12px 14px;
  text-align: left;
  -webkit-tap-highlight-color: transparent;
}

.filter-option.is-selected {
  background: rgba(255, 107, 53, 0.12);
  color: #ff6b35;
}

.option-check {
  font-size: 14px;
  font-weight: 700;
}

.content {
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f2f4f7;
}

.merchant-list,
.empty-state,
.status-card {
  width: min(100%, 420px);
  margin: 0 auto;
}

.merchant-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
}

.result-meta {
  color: #6c7a8d;
  font-size: 12px;
  padding: 0 2px;
}

.status-card,
.empty-state {
  margin-top: 12px;
  padding: 24px 18px;
  border-radius: var(--card-radius);
  background: #ffffff;
  box-shadow: 0 10px 24px rgba(30, 47, 86, 0.06);
  text-align: center;
  color: #536276;
}

.status-card.error {
  color: #cf4d36;
}

.merchant-card {
  display: grid;
  grid-template-columns: 108px minmax(0, 1fr);
  gap: 12px;
  padding: 12px;
  border-radius: var(--card-radius);
  background: #ffffff;
  box-shadow: 0 10px 24px rgba(30, 47, 86, 0.06);
  -webkit-tap-highlight-color: transparent;
}

.merchant-cover {
  width: 108px;
  height: 108px;
  border-radius: calc(var(--card-radius) - 2px);
  overflow: hidden;
  background: #eef2f7;
  flex: none;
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

.merchant-info h2,
.merchant-area,
.merchant-price,
.address-text,
.empty-state p,
.empty-state strong {
  margin: 0;
}

.merchant-info h2 {
  color: #22324a;
  font-size: 16px;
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

.empty-state strong {
  color: #22324a;
  font-size: 16px;
}

.empty-state p {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.5;
}

@media (max-width: 420px) {
  .merchant-list {
    padding: 10px;
    gap: 10px;
  }

  .merchant-card {
    grid-template-columns: 96px minmax(0, 1fr);
    gap: 10px;
    padding: 10px;
  }

  .merchant-cover {
    width: 96px;
    height: 96px;
  }

  .merchant-info h2 {
    font-size: 15px;
  }
}
</style>
