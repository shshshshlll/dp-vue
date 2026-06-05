<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  type: {
    type: String,
    default: 'text',
  },
  maxlength: {
    type: [String, Number],
    default: undefined,
  },
  inputmode: {
    type: String,
    default: undefined,
  },
})

const emit = defineEmits(['update:modelValue', 'input'])

function handleInput(event) {
  emit('update:modelValue', event.target.value)
  emit('input', event)
}
</script>

<template>
  <label class="field-wrap">
    <span v-if="label" class="field-label">{{ label }}</span>
    <span class="field-card">
      <input
        :value="modelValue"
        :type="type"
        :maxlength="maxlength"
        :inputmode="inputmode"
        :placeholder="placeholder"
        @input="handleInput"
      />
    </span>
  </label>
</template>

<style scoped>
.field-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-card {
  height: 32px;
  display: flex;
  align-items: center;
  padding: 0 14px;
  border-radius: calc(var(--card-radius) - 2px);
  background: linear-gradient(180deg, #fbfcfe 0%, #f6f8fb 100%);
  border: 1px solid #e2e8f0;
}

.field-label {
  margin: 0;
  color: #66758b;
  font-size: 12px;
  font-weight: 600;
}

.field-card input {
  width: 100%;
  height: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0 !important;
  outline: 0 !important;
  box-shadow: none !important;
  appearance: none;
  -webkit-appearance: none;
  background: transparent !important;
  color: #21324b;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.3;
}

.field-card input::placeholder {
  color: #b3bdca;
  font-weight: 500;
}

@media (max-width: 420px) {
  .field-card {
    height: 32px;
    padding: 0 12px;
  }

  .field-card input {
    font-size: 14px;
  }
}
</style>
