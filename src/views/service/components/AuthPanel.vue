<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

import moreIcon from '@/assets/more.png'
import defaultAvatar from '@/assets/userhead.png'

const props = defineProps({
  user: {
    type: Object,
    default: null,
  },
})

const isMenuOpen = ref(false)
const isPreviewOpen = ref(false)
const actionRef = ref(null)
const avatarFailed = ref(false)
const previewFailed = ref(false)

const menuItems = ['设置管理', '修改授权信息', '查看授权说明', '取消授权']

const displayName = computed(() => props.user?.nickName || '立即授权')
const displayAvatar = computed(() => props.user?.icon || defaultAvatar)
const descriptionText = computed(() =>
  props.user?.nickName
    ? '已为您同步登录信息，后续可直接查看优惠、预约、抢购等专属服务。'
    : '为了给您更好地提供优惠化服务，需要授权获取您的微信信息，完成后可享受更便捷的专属服务。',
)
const highlightText = computed(() =>
  props.user?.nickName
    ? '欢迎回来，您的会员权益、优惠券和预约记录已准备就绪'
    : '授权后可同步优惠券、秒杀、兑换与预约等服务能力',
)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

function openPreview() {
  closeMenu()
  previewFailed.value = false
  avatarFailed.value = false
  isPreviewOpen.value = true
}

function closePreview() {
  isPreviewOpen.value = false
}

function handleAvatarError() {
  avatarFailed.value = true
}

function handlePreviewError() {
  previewFailed.value = true
}

function handleDocumentClick(event) {
  if (!actionRef.value?.contains(event.target)) {
    closeMenu()
  }
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    closeMenu()
    closePreview()
  }
}

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleDocumentClick)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <section class="auth-panel">
    <button class="auth-avatar" type="button" aria-label="预览用户头像" @click="openPreview">
      <img v-if="!avatarFailed" :src="displayAvatar" alt="用户头像" @error="handleAvatarError" />
      <span v-else class="avatar-fallback" aria-hidden="true">U</span>
    </button>

    <div class="auth-copy">
      <strong>{{ displayName }}</strong>
      <p>{{ descriptionText }}</p>
      <span>{{ highlightText }}</span>
    </div>

    <div ref="actionRef" class="auth-actions">
      <button
        class="more-btn"
        type="button"
        aria-label="更多设置"
        :aria-expanded="isMenuOpen"
        @click.stop="toggleMenu"
      >
        <img :src="moreIcon" alt="" />
      </button>

      <div v-if="isMenuOpen" class="auth-menu" role="menu" aria-label="授权设置菜单">
        <button
          v-for="item in menuItems"
          :key="item"
          class="auth-menu-item"
          type="button"
          role="menuitem"
          @click="closeMenu"
        >
          {{ item }}
        </button>
      </div>
    </div>
  </section>

  <Teleport to="body">
    <div v-if="isPreviewOpen" class="preview-overlay" @click.self="closePreview">
      <div class="preview-dialog" role="dialog" aria-modal="true" aria-label="头像预览">
        <div class="preview-toolbar">
          <button class="preview-action" type="button" aria-label="收起预览" @click="closePreview">
            -
          </button>
          <button class="preview-action preview-close" type="button" aria-label="关闭预览" @click="closePreview">
            &times;
          </button>
        </div>

        <div class="preview-body">
          <img
            v-if="!previewFailed"
            :src="displayAvatar"
            alt="用户头像大图"
            @error="handlePreviewError"
          />
          <div v-else class="preview-fallback">图片加载失败</div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.auth-panel {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 14px;
  border-radius: 16px;
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(28, 43, 65, 0.08);
}

.auth-avatar {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  overflow: hidden;
  border: 0;
  border-radius: 50%;
  background: #f2f4f7;
  padding: 0;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.auth-avatar img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.avatar-fallback {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #d9e6ff, #edf3ff);
  color: #4a6ecf;
  font-size: 20px;
  font-weight: 700;
}

.auth-copy {
  min-width: 0;
  flex: 1;
}

.auth-copy strong,
.auth-copy p,
.auth-copy span {
  display: block;
  margin: 0;
}

.auth-copy strong {
  color: #1c2b41;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.3;
}

.auth-copy p {
  margin-top: 4px;
  color: #67768a;
  font-size: 12px;
  line-height: 1.5;
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.auth-copy span {
  margin-top: 6px;
  color: #ff7a45;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
}

.auth-actions {
  position: relative;
  flex-shrink: 0;
  align-self: flex-start;
}

.more-btn {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: 0;
  outline: none;
  border-radius: 50%;
  background: #f6f7fb;
  padding: 0;
  cursor: pointer;
  appearance: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    background-color 0.2s ease,
    box-shadow 0.2s ease;
}

.more-btn:hover {
  background: #eef2f7;
}

.more-btn:active {
  background: #e7ecf3;
}

.more-btn:focus,
.more-btn:focus-visible,
.auth-avatar:focus,
.auth-avatar:focus-visible,
.preview-action:focus,
.preview-action:focus-visible,
.auth-menu-item:focus,
.auth-menu-item:focus-visible {
  outline: none;
  box-shadow: none;
}

.more-btn img {
  width: 18px;
  height: 18px;
  display: block;
  object-fit: contain;
}

.auth-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  min-width: 148px;
  padding: 6px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 12px 28px rgba(28, 43, 65, 0.14);
  z-index: 6;
}

.auth-menu-item {
  width: 100%;
  border: 0;
  padding: 10px 12px;
  border-radius: 8px;
  background: transparent;
  color: #314056;
  font-size: 13px;
  text-align: left;
  -webkit-tap-highlight-color: transparent;
}

.auth-menu-item:hover {
  background: #f6f7fb;
}

.preview-overlay {
  position: fixed;
  inset: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(76, 84, 96, 0.56);
}

.preview-dialog {
  width: min(100%, 360px);
  border-radius: 8px;
  background: #FFFFFF;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.24);
  overflow: hidden;
}

.preview-toolbar {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
  padding: 12px 12px 0;
}

.preview-action {
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  color: #d3cdcd;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.preview-close {
  font-size: 22px;
}

.preview-body {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 220px;
  padding: 12px 20px 24px;
}

.preview-body img {
  width: 100%;
  max-width: 280px;
  max-height: 56vh;
  display: block;
  object-fit: contain;
}

.preview-fallback {
  color: rgba(255, 255, 255, 0.72);
  font-size: 14px;
}

@media (max-width: 420px) {
  .auth-panel {
    gap: 10px;
    padding: 14px 12px;
  }

  .auth-avatar {
    width: 48px;
    height: 48px;
  }

  .more-btn {
    width: 34px;
    height: 34px;
  }

  .preview-overlay {
    padding: 18px;
  }

  .preview-dialog {
    width: 100%;
  }

  .preview-body {
    padding-left: 16px;
    padding-right: 16px;
    padding-bottom: 20px;
  }
}
</style>
