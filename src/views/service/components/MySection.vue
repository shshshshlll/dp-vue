<script setup>
defineProps({
  title: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <section class="section-card">
    <header class="section-head">
      <h2>{{ title }}</h2>
      <slot name="head-extra"></slot>
    </header>
    <div class="section-body">
      <slot></slot>
    </div>
  </section>
</template>

<style scoped>
.section-card {
  padding: 18px 16px 16px;
  border-radius: var(--card-radius);
  background: #ffffff;
  box-shadow: 0 10px 24px rgba(30, 47, 86, 0.06);
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

h2 {
  margin: 0;
  color: #1f2f45;
  font-size: 17px;
  font-weight: 700;
}

.section-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

@media (max-width: 420px) {
  .section-card {
    padding: 16px 14px 14px;
  }
}
</style>
