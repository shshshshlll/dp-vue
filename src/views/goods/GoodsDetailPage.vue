<script setup>
import { computed } from 'vue'
import PageTopBar from '../../components/navigation/PageTopBar.vue'
import { goodsDetailMock } from '../../mocks/goods'

const props = defineProps({
  goodsId: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['back'])

const goods = computed(() => goodsDetailMock[props.goodsId] || goodsDetailMock['goods-001'])
</script>

<template>
  <div class="page-shell">
    <div class="page">
      <PageTopBar title="" mode="back" action-mode="more" @back="emit('back')" />

      <main class="content">
        <div class="content-stack">
          <section class="hero-card">
            <img :src="goods.cover" :alt="goods.name" />
          </section>

          <section class="card goods-card">
            <div class="price-row">
              <strong>￥{{ goods.price }}</strong>
              <span>￥{{ goods.originPrice }}</span>
            </div>

            <h1>{{ goods.name }}</h1>
            <p class="desc">{{ goods.description }}</p>

            <div class="tag-list">
              <span v-for="tag in goods.tags" :key="tag" class="tag-chip">{{ tag }}</span>
            </div>
          </section>

          <section class="card info-card">
            <div class="section-head">
              <h2>商品信息</h2>
            </div>

            <div class="info-grid">
              <div class="info-item">
                <span class="label">品牌</span>
                <strong>{{ goods.brand }}</strong>
              </div>
              <div class="info-item">
                <span class="label">分类</span>
                <strong>{{ goods.category }}</strong>
              </div>
              <div class="info-item">
                <span class="label">店铺</span>
                <strong>{{ goods.shopName }}</strong>
              </div>
              <div class="info-item">
                <span class="label">已售</span>
                <strong>{{ goods.soldCount }}</strong>
              </div>
            </div>
          </section>

          <section class="card service-card">
            <div class="section-head">
              <h2>服务保障</h2>
            </div>

            <div class="highlight-list">
              <span v-for="item in goods.highlights" :key="item" class="highlight-chip">{{ item }}</span>
            </div>

            <ul class="service-list">
              <li v-for="item in goods.serviceNotes" :key="item">{{ item }}</li>
            </ul>
          </section>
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
  background: #f2f4f7;
}

.content {
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
}

.content-stack {
  width: min(100%, 420px);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
}

.hero-card,
.card {
  border-radius: var(--card-radius);
  background: #ffffff;
  box-shadow: 0 10px 24px rgba(30, 47, 86, 0.06);
}

.hero-card {
  overflow: hidden;
}

.hero-card img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  display: block;
}

.goods-card,
.info-card,
.service-card {
  padding: 14px;
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.price-row strong {
  color: #ff6b3d;
  font-size: 24px;
  line-height: 1;
}

.price-row span {
  color: #9aa6b6;
  font-size: 12px;
  text-decoration: line-through;
}

.goods-card h1,
.goods-card p,
.section-head h2 {
  margin: 0;
}

.goods-card h1 {
  margin-top: 10px;
  color: #22324a;
  font-size: 20px;
  line-height: 1.35;
  font-weight: 700;
}

.desc {
  margin-top: 8px;
  color: #6f7f93;
  font-size: 13px;
  line-height: 1.65;
}

.tag-list,
.highlight-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.tag-chip,
.highlight-chip {
  min-height: 28px;
  padding: 0 12px;
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}

.tag-chip {
  background: #fff1e8;
  color: #f57e49;
}

.highlight-chip {
  background: #edf3ff;
  color: #2f69ea;
}

.section-head h2 {
  color: #22324a;
  font-size: 15px;
  font-weight: 700;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 12px;
}

.info-item {
  min-width: 0;
  padding: 12px;
  border-radius: calc(var(--card-radius) - 2px);
  background: #f7f9fc;
}

.label {
  display: block;
  color: #8b97a8;
  font-size: 11px;
}

.info-item strong {
  display: block;
  margin-top: 6px;
  color: #22324a;
  font-size: 14px;
  line-height: 1.4;
}

.service-list {
  margin: 12px 0 0;
  padding-left: 18px;
  color: #5d6d81;
  font-size: 13px;
  line-height: 1.75;
}

@media (max-width: 420px) {
  .content-stack {
    padding: 10px;
    gap: 10px;
  }
}
</style>
