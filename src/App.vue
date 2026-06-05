<script setup>
import { computed, onMounted, ref } from 'vue'
import LoginView from './views/auth/LoginView.vue'
import HomeView from './views/home/HomeView.vue'
import MyPage from './views/service/MyPage.vue'
import AddBankBookPage from './views/account/AddBankBookPage.vue'
import AccountQueryPage from './views/account/AccountQueryPage.vue'
import MerchantListPage from './views/merchant/MerchantListPage.vue'
import MerchantDetailPage from './views/merchant/MerchantDetailPage.vue'
import CitySelectPage from './views/city/CitySelectPage.vue'
import MerchantSearchPage from './views/merchant/MerchantSearchPage.vue'
import GoodsSearchPage from './views/goods/GoodsSearchPage.vue'
import GoodsDetailPage from './views/goods/GoodsDetailPage.vue'
import { getCurrentUser } from './api/hmdp'
import { currentLocationCity } from './mocks/city'
import { clearStoredSession, getStoredToken, getStoredUser, setStoredToken, setStoredUser } from './utils/session'

const currentPage = ref('login')
const activeTab = ref('home')
const detailPage = ref('')
const detailOriginTab = ref('home')
const selectedMerchantId = ref('')
const selectedGoodsId = ref('')
const selectedCity = ref(currentLocationCity)
const session = ref({
  token: getStoredToken(),
  user: getStoredUser(),
})
const isRestoringSession = ref(true)

const isWorkspacePage = computed(() => currentPage.value === 'home')
const isServicePage = computed(() => activeTab.value === 'service')
const isAddBankBookPage = computed(() => detailPage.value === 'add-bankbook')
const isAccountQueryPage = computed(() => detailPage.value === 'account-query')
const isMerchantListPage = computed(() => detailPage.value === 'merchant-list')
const isMerchantDetailPage = computed(() => detailPage.value === 'merchant-detail')
const isCitySelectPage = computed(() => detailPage.value === 'city-select')
const isMerchantSearchPage = computed(() => detailPage.value === 'merchant-search')
const isGoodsSearchPage = computed(() => detailPage.value === 'goods-search')
const isGoodsDetailPage = computed(() => detailPage.value === 'goods-detail')
const detailParentPage = ref('')

function handleLoginSuccess(payload) {
  session.value = payload
  setStoredToken(payload.token)
  setStoredUser(payload.user)
  currentPage.value = 'home'
  activeTab.value = 'home'
  detailPage.value = ''
  detailOriginTab.value = 'home'
  selectedMerchantId.value = ''
  selectedGoodsId.value = ''
  detailParentPage.value = ''
}

function handleTabChange(value) {
  activeTab.value = value
  detailPage.value = ''
  detailOriginTab.value = value
  selectedMerchantId.value = ''
  selectedGoodsId.value = ''
  detailParentPage.value = ''
}

function handleOpenPage(page, payload = {}) {
  detailPage.value = page
  detailOriginTab.value = activeTab.value
  selectedMerchantId.value = payload.merchantId || ''
  selectedGoodsId.value = payload.goodsId || ''
  detailParentPage.value = payload.from || ''
}

function handleBackFromDetail() {
  if (
    detailParentPage.value &&
    (detailPage.value === 'merchant-detail' || detailPage.value === 'goods-detail')
  ) {
    detailPage.value = detailParentPage.value
    selectedMerchantId.value = ''
    selectedGoodsId.value = ''
    detailParentPage.value = ''
    return
  }

  detailPage.value = ''
  activeTab.value = detailOriginTab.value || 'home'
  selectedMerchantId.value = ''
  selectedGoodsId.value = ''
  detailParentPage.value = ''
}

function handleSelectCity(city) {
  selectedCity.value = city
  detailPage.value = ''
  activeTab.value = detailOriginTab.value || 'home'
  selectedGoodsId.value = ''
  detailParentPage.value = ''
}

async function restoreSession() {
  const token = getStoredToken()
  if (!token) {
    isRestoringSession.value = false
    return
  }

  try {
    const user = await getCurrentUser()
    session.value = { token, user }
    setStoredUser(user)
    currentPage.value = 'home'
  } catch {
    clearStoredSession()
    session.value = { token: '', user: null }
    currentPage.value = 'login'
  } finally {
    isRestoringSession.value = false
  }
}

onMounted(() => {
  restoreSession()
})
</script>

<template>
  <div v-if="isRestoringSession" class="boot-shell">
    <div class="boot-card">正在连接后端数据...</div>
  </div>
  <CitySelectPage
    v-else-if="isWorkspacePage && isCitySelectPage"
    :city="selectedCity"
    @back="handleBackFromDetail"
    @select-city="handleSelectCity"
  />
  <MerchantDetailPage
    v-else-if="isWorkspacePage && isMerchantDetailPage"
    :merchant-id="selectedMerchantId"
    @back="handleBackFromDetail"
  />
  <GoodsDetailPage
    v-else-if="isWorkspacePage && isGoodsDetailPage"
    :goods-id="selectedGoodsId"
    @back="handleBackFromDetail"
  />
  <GoodsSearchPage
    v-else-if="isWorkspacePage && isGoodsSearchPage"
    @back="handleBackFromDetail"
    @open-page="handleOpenPage"
  />
  <MerchantSearchPage
    v-else-if="isWorkspacePage && isMerchantSearchPage"
    @back="handleBackFromDetail"
    @open-page="handleOpenPage"
  />
  <MerchantListPage
    v-else-if="isWorkspacePage && isMerchantListPage"
    @back="handleBackFromDetail"
    @open-page="handleOpenPage"
  />
  <AccountQueryPage
    v-else-if="isWorkspacePage && isAccountQueryPage"
    @back="handleBackFromDetail"
  />
  <AddBankBookPage
    v-else-if="isWorkspacePage && isAddBankBookPage"
    @back="handleBackFromDetail"
  />
  <MyPage
    v-else-if="isWorkspacePage && isServicePage"
    :active-tab="activeTab"
    :user="session.user"
    @tab-change="handleTabChange"
    @open-page="handleOpenPage"
  />
  <HomeView
    v-else-if="isWorkspacePage"
    :active-tab="activeTab"
    :city="selectedCity"
    @tab-change="handleTabChange"
    @open-page="handleOpenPage"
  />
  <LoginView v-else @login-success="handleLoginSuccess" />
</template>

<style scoped>
.boot-shell {
  min-height: 100dvh;
  display: grid;
  place-items: center;
  background: #f2f4f7;
}

.boot-card {
  padding: 14px 18px;
  border-radius: var(--card-radius);
  background: #ffffff;
  color: #31445b;
  font-size: 14px;
  box-shadow: 0 10px 24px rgba(30, 47, 86, 0.06);
}
</style>
