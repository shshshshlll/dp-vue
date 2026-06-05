<script setup>
defineProps({
  city: {
    type: String,
    default: '南京市',
  },
  title: {
    type: String,
    default: '服务',
  },
})
</script>

<template>
  <header class="my-header">
    <button class="city-entry" type="button">
      <span class="city-text">{{ city }}</span>
      <span class="city-arrow"></span>
    </button>

    <h1>{{ title }}</h1>

    <div class="header-actions">
      <button class="action-btn" type="button" aria-label="更多">···</button>
      <button class="action-btn" type="button" aria-label="消息">◎</button>
    </div>
  </header>
</template>

<style scoped>
.my-header {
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
.action-btn {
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
  text-align: center;
  color: #19263a;
  font-size: 20px;
  font-weight: 700;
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

@media (max-width: 420px) {
  .my-header {
    gap: 8px;
    padding-left: 10px;
    padding-right: 10px;
  }
}
</style>
