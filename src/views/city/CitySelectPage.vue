<script setup>
import { computed, ref } from 'vue'
import PageTopBar from '../../components/navigation/PageTopBar.vue'
import { cityGroups, cityIndexList, currentLocationCity } from '../../mocks/city'

const props = defineProps({
  city: {
    type: String,
    default: currentLocationCity,
  },
})

const emit = defineEmits(['back', 'select-city'])

const keyword = ref('')
const groupRefs = ref({})

const filteredGroups = computed(() => {
  const value = keyword.value.trim()
  if (!value) {
    return cityGroups
  }

  return cityGroups
    .map((group) => ({
      ...group,
      cities: group.cities.filter((city) => city.includes(value)),
    }))
    .filter((group) => group.cities.length > 0)
})

function handleBack() {
  emit('back')
}

function handleSelectCity(city) {
  emit('select-city', city)
}

function setGroupRef(letter, element) {
  if (element) {
    groupRefs.value[letter] = element
  }
}

function jumpToLetter(letter) {
  const target = groupRefs.value[letter]
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <div class="page-shell">
    <div class="page">
      <PageTopBar title="定位城市" mode="back" action-mode="capsule" @back="handleBack" />

      <main class="content">
        <div class="content-stack">
          <section class="search-panel">
            <label class="search-box">
              <span class="search-icon"></span>
              <input v-model="keyword" type="search" placeholder="搜索城市" />
            </label>
          </section>

          <section class="location-panel">
            <h2>当前定位城市</h2>
            <button class="current-city-btn" type="button" @click="handleSelectCity(props.city)">
              {{ props.city }}
            </button>
          </section>

          <section class="city-panel">
            <div
              v-for="group in filteredGroups"
              :key="group.letter"
              class="city-group"
              :ref="(element) => setGroupRef(group.letter, element)"
            >
              <h3>{{ group.letter }}</h3>

              <button
                v-for="cityItem in group.cities"
                :key="cityItem"
                class="city-item"
                type="button"
                @click="handleSelectCity(cityItem)"
              >
                {{ cityItem }}
              </button>
            </div>
          </section>
        </div>

        <aside class="city-index">
          <button
            v-for="letter in cityIndexList"
            :key="letter"
            class="index-letter"
            type="button"
            @click="jumpToLetter(letter)"
          >
            {{ letter }}
          </button>
        </aside>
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
  position: relative;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f2f4f7;
}

.content-stack {
  width: min(100%, 420px);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 38px 18px 12px;
}

.search-panel,
.location-panel,
.city-panel {
  border-radius: var(--card-radius);
  background: #ffffff;
  box-shadow: 0 10px 24px rgba(30, 47, 86, 0.06);
}

.search-panel {
  padding: 12px;
}

.search-box {
  height: 38px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border-radius: calc(var(--card-radius) - 2px);
  background: #f4f6f8;
}

.search-icon {
  width: 12px;
  height: 12px;
  border: 2px solid #7d8898;
  border-radius: 50%;
  position: relative;
  flex: none;
}

.search-icon::after {
  content: '';
  position: absolute;
  right: -5px;
  bottom: -3px;
  width: 6px;
  height: 2px;
  border-radius: 999px;
  background: #7d8898;
  transform: rotate(45deg);
}

.search-box input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: #31445b;
  font-size: 13px;
}

.search-box input::placeholder {
  color: #9aa6b6;
}

.location-panel {
  padding: 14px 12px;
}

.location-panel h2,
.city-group h3 {
  margin: 0;
  color: #7d8c9f;
  font-size: 12px;
  font-weight: 600;
}

.current-city-btn {
  margin-top: 10px;
  min-width: 88px;
  height: 34px;
  padding: 0 14px;
  border: 0;
  border-radius: calc(var(--card-radius) - 2px);
  background: #edf3ff;
  color: #2f69ea;
  font-size: 13px;
  font-weight: 700;
  -webkit-tap-highlight-color: transparent;
}

.city-panel {
  padding: 4px 0;
}

.city-group + .city-group {
  border-top: 1px solid #eef2f6;
}

.city-group h3 {
  padding: 12px 14px 8px;
}

.city-item {
  width: 100%;
  min-height: 42px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  border: 0;
  background: transparent;
  color: #22324a;
  font-size: 14px;
  text-align: left;
  -webkit-tap-highlight-color: transparent;
}

.city-item + .city-item {
  border-top: 1px solid #f4f6f8;
}

.city-index {
  position: absolute;
  top: 112px;
  right: 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.index-letter {
  width: 20px;
  height: 20px;
  border: 0;
  background: transparent;
  color: #7d8c9f;
  font-size: 11px;
  font-weight: 700;
  -webkit-tap-highlight-color: transparent;
}

@media (max-width: 420px) {
  .content-stack {
    padding: 10px 34px 16px 10px;
    gap: 10px;
  }

  .city-index {
    right: 4px;
  }
}
</style>
