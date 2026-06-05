<script setup>
import { computed, onBeforeUnmount, reactive, ref } from 'vue'
import AppFieldCard from '../../components/forms/AppFieldCard.vue'
import PageTopBar from '../../components/navigation/PageTopBar.vue'

const emit = defineEmits(['back'])

const form = reactive({
  accountName: '',
  phone: '',
  code: '',
})

const countdown = ref(0)
let codeTimer = null

const historyRecords = ref([
  {
    id: 'acct-001',
    bankName: '爆款团购订单',
    accountMask: '订单号 6222 **** 1038',
    balance: '128.50',
    updateTime: '今天 10:28',
    tag: '最近查询',
  },
  {
    id: 'acct-002',
    bankName: '限时秒杀订单',
    accountMask: '订单号 8836',
    balance: '62.08',
    updateTime: '昨天 16:42',
    tag: '历史记录',
  },
])

const canQuery = computed(() => form.accountName && form.phone && form.code)
const codeButtonText = computed(() =>
  countdown.value > 0 ? `${countdown.value}s 后重发` : '获取验证码',
)

function handleBack() {
  emit('back')
}

function sendCode() {
  if (countdown.value > 0 || !form.phone) return

  countdown.value = 60
  codeTimer = window.setInterval(() => {
    if (countdown.value <= 1) {
      countdown.value = 0
      window.clearInterval(codeTimer)
      codeTimer = null
      return
    }

    countdown.value -= 1
  }, 1000)
}

function handleQuery() {
  if (!canQuery.value) return

  historyRecords.value.unshift({
    id: `acct-${Date.now()}`,
    bankName: `${form.accountName} 查询记录`,
    accountMask: `手机号 ${form.phone.slice(0, 3)}****${form.phone.slice(-4)}`,
    balance: '89.20',
    updateTime: '刚刚',
    tag: '本次查询',
  })

  form.code = ''
}

onBeforeUnmount(() => {
  if (codeTimer) {
    window.clearInterval(codeTimer)
  }
})
</script>

<template>
  <div class="page-shell">
    <div class="page">
      <PageTopBar title="订单查询" mode="back" @back="handleBack" />

      <main class="content">
        <div class="content-stack">
          <section class="query-card">
            <div class="section-head">
              <h2>查询活动订单</h2>
              <p>输入活动名称、手机号和验证码后，可在下方查看历史查询记录。</p>
            </div>

            <div class="form-stack">
              <AppFieldCard
                v-model="form.accountName"
                label="活动名称"
              />

              <AppFieldCard
                v-model="form.phone"
                label="手机号码"
                type="tel"
                maxlength="11"
                inputmode="numeric"
              />

              <div class="code-row">
                <div class="field-code">
                  <AppFieldCard
                    v-model="form.code"
                    label="验证码"
                    type="text"
                    maxlength="6"
                    inputmode="numeric"
                  />
                </div>

                <button class="code-btn" :disabled="countdown > 0 || !form.phone" type="button" @click="sendCode">
                  {{ codeButtonText }}
                </button>
              </div>

              <button class="query-btn" :disabled="!canQuery" type="button" @click="handleQuery">
                查询订单
              </button>
            </div>
          </section>

          <section class="history-card">
            <div class="section-head">
              <h2>查询历史记录</h2>
              <p>后端接入后，这里可展示真实的订单金额、状态和明细记录。</p>
            </div>

            <div class="history-list">
              <article v-for="item in historyRecords" :key="item.id" class="history-item">
                <div class="history-main">
                  <div class="history-title-row">
                    <strong>{{ item.bankName }}</strong>
                    <span class="history-tag">{{ item.tag }}</span>
                  </div>
                  <p class="history-account">{{ item.accountMask }}</p>
                  <p class="history-meta">更新时间 {{ item.updateTime }}</p>
                </div>
                <div class="history-side">
                  <span class="history-label">金额</span>
                  <strong>¥{{ item.balance }}</strong>
                </div>
              </article>
            </div>
          </section>

          <div class="page-spacer"></div>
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

.content-stack {
  width: min(100%, 392px);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 14px 12px 18px;
}

.query-card,
.history-card {
  padding: 18px 16px 16px;
  border-radius: var(--card-radius);
  background: #ffffff;
  box-shadow: 0 10px 24px rgba(30, 47, 86, 0.06);
}

.section-head h2,
.section-head p,
.history-account,
.history-meta,
.history-label {
  margin: 0;
}

.section-head h2 {
  color: #1f2f45;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.25;
}

.section-head p {
  margin-top: 6px;
  color: #728197;
  font-size: 12px;
  line-height: 1.6;
}

.form-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
}

.code-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 106px;
  gap: 10px;
  align-items: end;
}

.field-code {
  min-width: 0;
}

.code-btn,
.query-btn {
  border: 0;
  border-radius: calc(var(--card-radius) - 2px);
  font-weight: 700;
  -webkit-tap-highlight-color: transparent;
}

.code-btn {
  height: 32px;
  background: linear-gradient(135deg, #e9f1ff 0%, #dce8ff 100%);
  color: #2f69ea;
  font-size: 13px;
}

.code-btn:disabled {
  background: linear-gradient(135deg, #eef2f8 0%, #e4eaf4 100%);
  color: #9aacbf;
}

.query-btn {
  height: 48px;
  background: linear-gradient(135deg, #4f7fff 0%, #2f69ea 100%);
  color: #ffffff;
  font-size: 15px;
}

.query-btn:disabled {
  background: linear-gradient(135deg, #b9c8e8 0%, #a9bbde 100%);
  color: rgba(255, 255, 255, 0.96);
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 16px;
}

.history-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 14px;
  border-radius: calc(var(--card-radius) - 2px);
  background: linear-gradient(180deg, #fbfcfe 0%, #f5f8fc 100%);
  border: 1px solid #e4eaf2;
}

.history-main {
  min-width: 0;
}

.history-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.history-title-row strong {
  min-width: 0;
  color: #22324a;
  font-size: 15px;
  line-height: 1.3;
}

.history-tag {
  flex: none;
  min-height: 22px;
  padding: 0 8px;
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  background: #edf3ff;
  color: #3d6de0;
  font-size: 10px;
  font-weight: 700;
}

.history-account {
  margin-top: 6px;
  color: #4f5f74;
  font-size: 13px;
}

.history-meta {
  margin-top: 4px;
  color: #8b97a8;
  font-size: 11px;
}

.history-side {
  text-align: right;
}

.history-label {
  color: #8b97a8;
  font-size: 11px;
}

.history-side strong {
  display: block;
  margin-top: 6px;
  color: #1f5fd9;
  font-size: 18px;
  line-height: 1.2;
}

.page-spacer {
  min-height: 72px;
}

@media (max-width: 420px) {
  .content-stack {
    gap: 12px;
    padding: 12px 10px 16px;
  }

  .query-card,
  .history-card {
    padding: 16px 14px 14px;
  }

  .code-row {
    grid-template-columns: minmax(0, 1fr) 98px;
  }

  .code-btn {
    height: 32px;
  }
}
</style>
