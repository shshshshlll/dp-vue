<script setup>
const emit = defineEmits(['select'])

defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})

function handleSelect(item) {
  emit('select', item)
}
</script>

<template>
  <div class="service-grid">
    <button
      v-for="item in items"
      :key="item.label"
      class="service-item"
      type="button"
      @click="handleSelect(item)"
    >
      <span class="service-icon">{{ item.icon }}</span>
      <span class="service-label">{{ item.label }}</span>
    </button>
  </div>
</template>

<style scoped>
.service-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px 8px;
}

.service-item {
  min-width: 0;
  border: 0;
  background: transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #22324a;
  text-align: center;
  padding: 0;
  -webkit-tap-highlight-color: transparent;
}

.service-icon {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: linear-gradient(180deg, #f7f9fc, #eef3fb);
  color: #2f69ea;
  font-size: 15px;
  font-weight: 700;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.service-label {
  width: 100%;
  font-size: 12px;
  line-height: 1.35;
  word-break: keep-all;
}

@media (max-width: 420px) {
  .service-grid {
    gap: 12px 6px;
  }

  .service-icon {
    width: 34px;
    height: 34px;
    font-size: 14px;
  }

  .service-label {
    font-size: 11px;
  }
}
</style>
