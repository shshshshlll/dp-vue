<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import AppFieldCard from '../../components/forms/AppFieldCard.vue'
import { getCurrentUserByToken, loginByCode, sendCode as requestCode } from '../../api/hmdp'

const emit = defineEmits(['login-success'])

const loginMode = ref('sms')
const agreementChecked = ref(true)
const countdown = ref(0)
const submitError = ref('')
const isSubmitting = ref(false)

const form = ref({
  phone: '',
  password: '',
  code: '',
})

let timer = null

const isSmsMode = computed(() => loginMode.value === 'sms')
const pageTitle = computed(() => (isSmsMode.value ? '欢迎登录' : '欢迎登录'))
const pageTip = computed(() =>
  isSmsMode.value
    ? ''
    : '',
)
const submitText = computed(() => (isSmsMode.value ? '登录 / 注册' : '登录'))
const switchLinkText = computed(() => (isSmsMode.value ? '密码登录' : '验证码登录'))
const codeButtonText = computed(() =>
  countdown.value > 0 ? `${countdown.value}s` : '获取验证码',
)
const isCodeDisabled = computed(() => countdown.value > 0 || !form.value.phone.trim())
const isSubmitDisabled = computed(() => {
  const phone = form.value.phone.trim()
  const password = form.value.password.trim()
  const code = form.value.code.trim()

  if (!agreementChecked.value || !phone) {
    return true
  }

  return isSmsMode.value ? !code : !password
})

function switchMode(mode) {
  if (mode === 'password') {
    submitError.value = '当前后端暂未提供密码登录，请使用验证码登录'
    loginMode.value = 'sms'
    return
  }

  loginMode.value = mode
  submitError.value = ''
}

function clearSubmitError() {
  submitError.value = ''
}

function startCountdown() {
  countdown.value = 60
  timer = window.setInterval(() => {
    if (countdown.value <= 1) {
      countdown.value = 0
      window.clearInterval(timer)
      timer = null
      return
    }

    countdown.value -= 1
  }, 1000)
}

async function sendCode() {
  if (isCodeDisabled.value) {
    if (!form.value.phone.trim()) {
      submitError.value = '请输入手机号'
    }
    return
  }

  try {
    submitError.value = ''
    await requestCode(form.value.phone.trim())
    startCountdown()
  } catch (error) {
    submitError.value = error.message || '验证码发送失败'
  }
}

async function submitLogin() {
  const phone = form.value.phone.trim()
  const password = form.value.password.trim()
  const code = form.value.code.trim()

  if (!phone) {
    submitError.value = '请输入手机号'
    return
  }

  if (!isSmsMode.value && !password) {
    submitError.value = '当前后端暂未提供密码登录，请使用验证码登录'
    return
  }

  if (isSmsMode.value && !code) {
    submitError.value = '请输入验证码'
    return
  }

  if (!agreementChecked.value) {
    submitError.value = '请阅读用户服务协议'
    return
  }

  submitError.value = ''
  isSubmitting.value = true

  try {
    const token = await loginByCode({ phone, code })
    const user = await getCurrentUserByToken(token)
    emit('login-success', { token, user })
  } catch (error) {
    submitError.value = error.message || '登录失败'
  } finally {
    isSubmitting.value = false
  }
}

onBeforeUnmount(() => {
  if (timer) {
    window.clearInterval(timer)
  }
})
</script>

<template>
  <div class="page-shell">
    <div class="login-device">
      <main class="login-card">
        <div class="login-content">
          <section class="hero-copy">
            <h1>{{ pageTitle }}</h1>
            <p class="hero-tip">{{ pageTip }}</p>
          </section>

          <section class="mode-switch" aria-label="登录方式切换">
            <button
              class="mode-chip"
              :class="{ active: !isSmsMode }"
              type="button"
              @click="switchMode('password')"
            >
              密码登录
            </button>
            <button
              class="mode-chip"
              :class="{ active: isSmsMode }"
              type="button"
              @click="switchMode('sms')"
            >
              验证码登录
            </button>
          </section>

          <form class="login-form" @submit.prevent="submitLogin">
            <AppFieldCard
              v-model="form.phone"
              label=""
              type="tel"
              maxlength="11"
              inputmode="numeric"
              placeholder="请输入手机号"
              @input="clearSubmitError"
            />

            <AppFieldCard
              v-if="!isSmsMode"
              v-model="form.password"
              label=""
              type="password"
              placeholder="请输入密码"
              @input="clearSubmitError"
            />

            <div v-else class="verification-row">
              <div class="code-field">
                <AppFieldCard
                  v-model="form.code"
                  label=""
                  type="text"
                  maxlength="6"
                  inputmode="numeric"
                  placeholder="请输入验证码"
                  @input="clearSubmitError"
                />
              </div>
              <button
                class="send-code-button"
                type="button"
                :disabled="isCodeDisabled"
                @click="sendCode"
              >
                {{ codeButtonText }}
              </button>
            </div>

            <button
              class="submit-button"
              type="submit"
              :disabled="isSubmitDisabled || isSubmitting"
            >
              {{ isSubmitting ? '登录中...' : submitText }}
            </button>

          </form>

          <label class="agreement-row">
            <input
              v-model="agreementChecked"
              type="checkbox"
              @change="agreementChecked && (submitError = '')"
            />
            <span>
              我已阅读并同意
              <a href="javascript:void(0)">《用户服务协议》</a>
              与
              <a href="javascript:void(0)">《隐私政策》</a>
            </span>
          </label>

          <p v-if="submitError" class="agreement-error">{{ submitError }}</p>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.page-shell {
  width: 100%;
  min-height: 100dvh;
  display: flex;
  align-items: stretch;
  justify-content: center;
  background: #f2f4f7;
}

.login-device {
  width: 100%;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: #f2f4f7;
}

.login-card {
  flex: 1 1 auto;
  min-height: 0;
  padding: calc(env(safe-area-inset-top, 0px) + 28px) 14px 18px;
  background: #f2f4f7;
}

.login-content {
  width: min(100%, 388px);
  min-height: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
}

.hero-copy {
  margin-bottom: 14px;
}

.hero-copy h1 {
  margin: 0;
  color: #1f2f45;
  font-size: clamp(24px, 6.4vw, 30px);
  line-height: 1.16;
  letter-spacing: -0.04em;
}

.hero-tip {
  margin: 6px 0 0;
  color: #7b899b;
  font-size: 12px;
  line-height: 1.55;
}

.mode-switch {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  padding: 3px;
  margin-bottom: 14px;
  border-radius: calc(var(--card-radius) - 2px);
  background: #eef2f6;
}

.mode-chip {
  height: 38px;
  border: 0;
  border-radius: calc(var(--card-radius) - 4px);
  background: transparent;
  color: var(--text-sub);
  font-size: 14px;
  font-weight: 600;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.mode-chip.active {
  background: #ffffff;
  color: var(--text-main);
  box-shadow: 0 1px 2px rgba(35, 57, 44, 0.05);
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.verification-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 96px;
  gap: 8px;
  align-items: end;
}

.code-field {
  min-width: 0;
}

.send-code-button {
  height: 32px;
  border: 0;
  border-radius: calc(var(--card-radius) - 2px);
  background: #edf3ff;
  color: #2f69ea;
  font-size: 12px;
  font-weight: 700;
}

.send-code-button:disabled {
  background: #eef2f8;
  color: #9aacbf;
  cursor: not-allowed;
}

.submit-button {
  min-height: 46px;
  margin-top: 2px;
  border: 0;
  border-radius: calc(var(--card-radius) - 2px);
  background: #2f69ea;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
}

.submit-button:disabled {
  background: #b5c4e2;
  color: rgba(255, 255, 255, 0.92);
  cursor: not-allowed;
}

.agreement-row {
  margin-top: auto;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding-top: 18px;
  color: var(--text-sub);
  font-size: 11px;
  line-height: 1.6;
}

.agreement-row input {
  width: 16px;
  height: 16px;
  margin-top: 1px;
  accent-color: var(--wechat-green);
  flex: none;
}

.agreement-row span {
  flex: 1;
}

.agreement-error {
  margin: 6px 0 0 26px;
  color: #f63;
  font-size: 12px;
  line-height: 1.5;
}

.mode-chip:focus-visible,
.send-code-button:focus-visible,
.submit-button:focus-visible,
.agreement-row input:focus-visible {
  outline: 3px solid rgba(7, 193, 96, 0.22);
  outline-offset: 2px;
}

@media (max-width: 520px) {
  .login-content {
    width: min(100%, 388px);
  }

  .verification-row {
    grid-template-columns: minmax(0, 1fr) 92px;
  }

  .send-code-button,
  .submit-button {
    border-radius: calc(var(--card-radius) - 2px);
  }

  .send-code-button {
    height: 32px;
  }
}
</style>
