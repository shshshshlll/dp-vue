<script setup>
import PageTopBar from '../../components/navigation/PageTopBar.vue'

const emit = defineEmits(['back'])

const cards = [
  {
    id: 'bank-card',
    eyebrow: '券包服务',
    title: '添加优惠券包',
    desc: '支持添加活动券、满减券和折扣券，领取成功后可在下单时直接抵扣使用。',
    action: '去领取',
    tone: 'blue',
  },
  {
    id: 'passbook',
    eyebrow: '会员卡服务',
    title: '添加会员卡/次卡',
    desc: '补充会员卡、储值卡和次卡信息，便于统一管理并在到店核销时快速使用。',
    action: '去添加',
    tone: 'violet',
  },
]

function handleBack() {
  emit('back')
}
</script>

<template>
  <div class="page-shell">
    <div class="page">
      <PageTopBar title="添加券包/会员卡" mode="back" @back="handleBack" />

      <main class="content">
        <div class="content-stack">
          <article v-for="card in cards" :key="card.id" class="add-card" :class="`tone-${card.tone}`">
            <div class="card-copy">
              <span class="card-eyebrow">{{ card.eyebrow }}</span>
              <h2>{{ card.title }}</h2>
              <p>{{ card.desc }}</p>
              <button class="action-btn" type="button">{{ card.action }}</button>
            </div>

            <div class="card-visual" aria-hidden="true">
              <span class="visual-sheet visual-main"></span>
              <span class="visual-sheet visual-sub"></span>
              <span class="visual-chip"></span>
            </div>
          </article>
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
  overflow: hidden;
  background: #f2f4f7;
}

.content {
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f2f4f7;
}

.content-stack {
  width: min(100%, 392px);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 14px 12px 18px;
}

.add-card {
  min-height: 176px;
  height: 176px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 112px;
  gap: 14px;
  align-items: center;
  padding: 20px 18px;
  border-radius: var(--card-radius);
  box-shadow: 0 12px 24px rgba(30, 47, 86, 0.08);
}

.card-copy {
  min-width: 0;
}

.card-eyebrow,
.card-copy h2,
.card-copy p {
  margin: 0;
}

.card-eyebrow {
  display: inline-flex;
  align-items: center;
  min-height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.card-copy h2 {
  margin-top: 12px;
  min-height: 56px;
  color: #ffffff;
  font-size: 22px;
  line-height: 1.18;
  font-weight: 700;
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.card-copy p {
  margin-top: 10px;
  min-height: 62px;
  color: rgba(255, 255, 255, 0.92);
  font-size: 12px;
  line-height: 1.62;
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}

.action-btn {
  margin-top: 16px;
  min-width: 88px;
  height: 36px;
  padding: 0 18px;
  border: 0;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  color: #2149b5;
  font-size: 13px;
  font-weight: 700;
  -webkit-tap-highlight-color: transparent;
}

.card-visual {
  width: 112px;
  position: relative;
  height: 112px;
  justify-self: end;
}

.visual-sheet,
.visual-chip {
  position: absolute;
  border-radius: 18px;
}

.visual-main {
  width: 100px;
  height: 68px;
  right: 0;
  top: 12px;
}

.visual-sub {
  width: 76px;
  height: 50px;
  left: 8px;
  bottom: 18px;
}

.visual-chip {
  width: 46px;
  height: 16px;
  left: 18px;
  top: 28px;
  border-radius: 10px;
}

.tone-blue {
  background: linear-gradient(135deg, #4d7dff 0%, #2f63df 50%, #5ea0ff 100%);
}

.tone-blue .card-eyebrow {
  background: rgba(255, 255, 255, 0.18);
  color: #eaf1ff;
}

.tone-blue .visual-main {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.28), rgba(211, 228, 255, 0.18));
}

.tone-blue .visual-sub {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.18), rgba(195, 221, 255, 0.12));
}

.tone-blue .visual-chip {
  background: rgba(255, 235, 154, 0.85);
}

.tone-violet {
  background: linear-gradient(135deg, #6677ff 0%, #7264e7 48%, #9b8cff 100%);
}

.tone-violet .card-eyebrow {
  background: rgba(255, 255, 255, 0.18);
  color: #f0efff;
}

.tone-violet .visual-main {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.26), rgba(223, 217, 255, 0.16));
}

.tone-violet .visual-sub {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.18), rgba(214, 207, 255, 0.12));
}

.tone-violet .visual-chip {
  background: rgba(255, 227, 170, 0.84);
}

@media (max-width: 420px) {
  .content-stack {
    gap: 12px;
    padding: 12px 10px 16px;
  }

  .add-card {
    grid-template-columns: minmax(0, 1fr) 104px;
    min-height: 172px;
    height: 172px;
    gap: 12px;
    padding: 18px 16px;
  }

  .card-copy h2 {
    min-height: 52px;
    font-size: 21px;
  }

  .card-copy p {
    min-height: 58px;
  }

  .card-visual {
    width: 104px;
    height: 104px;
  }

  .visual-main {
    width: 92px;
    height: 62px;
  }

  .visual-sub {
    width: 68px;
    height: 46px;
  }
}
</style>
