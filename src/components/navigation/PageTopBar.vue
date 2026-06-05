<script setup>
defineProps({
  title: {
    type: String,
    default: '',
  },
  mode: {
    type: String,
    default: 'back',
  },
  city: {
    type: String,
    default: '南京市',
  },
  actionMode: {
    type: String,
    default: 'double',
  },
  accentLine: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['back', 'search', 'more'])
</script>

<template>
  <header class="topbar" :class="{ 'with-accent': accentLine }">
    <button v-if="mode === 'back'" class="back-btn" type="button" aria-label="返回" @click="emit('back')">
      <span class="back-icon"></span>
    </button>

    <button v-else class="city-entry" type="button">
      <span class="city-text">{{ city }}</span>
      <span class="city-arrow"></span>
    </button>

    <h1>{{ title }}</h1>

    <div class="header-actions">
      <button
        v-if="actionMode === 'search'"
        class="action-btn search-btn"
        type="button"
        aria-label="搜索"
        @click="emit('search')"
      >
        <span class="search-icon"></span>
      </button>

      <div v-else-if="actionMode === 'capsule'" class="capsule-actions" aria-hidden="true">
        <span class="capsule-dot">···</span>
        <span class="capsule-split"></span>
        <span class="capsule-circle"></span>
      </div>

      <button
        v-else-if="actionMode === 'more'"
        class="action-btn more-btn"
        type="button"
        aria-label="更多"
        @click="emit('more')"
      >
        ···
      </button>

      <template v-else>
        <button class="action-btn more-btn" type="button" aria-label="更多" @click="emit('more')">
          ···
        </button>
        <button class="action-btn" type="button" aria-label="消息">◎</button>
      </template>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  display: grid;
  grid-template-columns: 44px 1fr auto;
  align-items: center;
  gap: 10px;
  padding:
    calc(env(safe-area-inset-top, 0px) + 10px)
    12px
    10px;
  background: #ffffff;
  border-bottom: 1px solid rgba(220, 228, 237, 0.88);
}

.topbar.with-accent {
  box-shadow: inset 0 -2px 0 #f1634c;
}

.back-btn,
.city-entry,
.action-btn {
  border: 0;
}

.back-btn {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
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

h1 {
  margin: 0;
  color: #19263a;
  font-size: 19px;
  font-weight: 700;
  text-align: center;
  line-height: 1.3;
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
  -webkit-tap-highlight-color: transparent;
}

.more-btn {
  letter-spacing: 1px;
  font-weight: 700;
}

.search-btn {
  position: relative;
}

.search-icon {
  width: 13px;
  height: 13px;
  border: 2px solid #5d6d81;
  border-radius: 50%;
  position: relative;
}

.search-icon::after {
  content: '';
  position: absolute;
  right: -5px;
  bottom: -3px;
  width: 6px;
  height: 2px;
  border-radius: 999px;
  background: #5d6d81;
  transform: rotate(45deg);
}

.capsule-actions {
  min-width: 74px;
  height: 32px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 999px;
  background: #f4f6f8;
  color: #5d6d81;
}

.capsule-dot {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1px;
}

.capsule-split {
  width: 1px;
  height: 14px;
  background: rgba(145, 156, 173, 0.4);
}

.capsule-circle {
  width: 12px;
  height: 12px;
  border: 1.8px solid #5d6d81;
  border-radius: 50%;
}

@media (max-width: 420px) {
  .topbar {
    gap: 8px;
    padding-left: 10px;
    padding-right: 10px;
  }

  h1 {
    font-size: 18px;
  }
}
</style>
