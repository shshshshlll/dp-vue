<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  items: {
    type: Array,
    default: () => [],
  },
  ariaLabel: {
    type: String,
    default: '底部导航',
  },
})

const emit = defineEmits(['update:modelValue', 'change'])

function selectTab(value) {
  if (value === props.modelValue) return
  emit('update:modelValue', value)
  emit('change', value)
}
</script>

<template>
  <nav class="tabbar" :aria-label="ariaLabel">
    <button
      v-for="item in items"
      :key="item.value"
      class="tab-item"
      :class="{ active: item.value === props.modelValue }"
      type="button"
      @click="selectTab(item.value)"
    >
      <span v-if="item.icon" class="tab-icon">{{ item.icon }}</span>
      <span class="tab-label">{{ item.label }}</span>
    </button>
  </nav>
</template>

<style scoped>
.tabbar {
  min-height: 30px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2px;
  width: 100%;
  padding:
    4px 8px
    calc(env(safe-area-inset-bottom, 0px) + 4px);
  border-top: 1px solid rgba(195, 205, 220, 0.92);
  background: #ffffff;
  box-shadow: 0 -8px 20px rgba(27, 39, 67, 0.06);
}

.tab-item {
  min-width: 0;
  height: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  border: 0;
  background: transparent;
  color: #7e8ca0;
  font-size: 10px;
  -webkit-tap-highlight-color: transparent;
}

.tab-icon {
  font-size: 13px;
  line-height: 1;
}

.tab-label {
  line-height: 1.2;
}

.tab-item.active {
  color: #2f69ea;
  font-weight: 700;
}

.tab-item:focus,
.tab-item:focus-visible,
.tab-item:active {
  outline: none;
  background: transparent;
}
</style>
