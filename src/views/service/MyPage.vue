<script setup>
import { ref } from 'vue'
import TabBar from '../../components/navigation/TabBar.vue'
import AuthPanel from './components/AuthPanel.vue'
import MyHeader from './components/MyHeader.vue'
import MySection from './components/MySection.vue'
import OfficialServiceCard from './components/OfficialServiceCard.vue'
import ServiceBanner from './components/ServiceBanner.vue'
import ServiceGrid from './components/ServiceGrid.vue'

const props = defineProps({
  activeTab: {
    type: String,
    default: 'service',
  },
  user: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['tab-change', 'open-page'])

const cityName = ref('南京市')

const tabItems = [
  { value: 'home', label: '首页' },
  { value: 'discover', label: '发现' },
  { value: 'service', label: '服务' },
]

const personalItems = [
  { id: 'add-bankbook', icon: '券', label: '券包添加' },
  { icon: '抢', label: '爆款秒杀' },
  { icon: '兑', label: '兑换记录' },
  { icon: '约', label: '到店预约' },
  { icon: '惠', label: '优惠专区' },
  { icon: '团', label: '拼团核销' },
  { icon: '享', label: '会员权益' },
  { icon: '铃', label: '开抢提醒' },
  { icon: '客', label: '在线客服' },
  { icon: '荐', label: '好店推荐' },
  { icon: '单', label: '一键下单' },
  { icon: '圈', label: '我的社群' },
]

const corporateItems = [
  { icon: '驻', label: '商家入驻指南' },
  { icon: '报', label: '活动报名采集' },
  { icon: '店', label: '门店资料申请' },
  { icon: '更', label: '店铺信息变更' },
  { icon: '账', label: '订单对账' },
  { icon: '核', label: '核销进度查询' },
  { icon: '填', label: '物料申请单' },
  { icon: '园', label: '园区活动通行' },
]

const toolItems = [
  { icon: '查', label: '业务查询' },
  { icon: '导', label: '流程指引' },
  { icon: '问', label: '常见问答' },
  { icon: '助', label: '智能助手' },
]

function handleTabChange(value) {
  emit('tab-change', value)
}

function handlePersonalSelect(item) {
  if (item?.id === 'add-bankbook') {
    emit('open-page', 'add-bankbook')
  }
}
</script>

<template>
  <div class="page-shell">
    <div class="page">
      <MyHeader :city="cityName" title="服务" />

      <main class="content">
        <div class="content-stack">
          <AuthPanel :user="props.user" />

          <MySection title="抢购服务">
            <OfficialServiceCard />
            <ServiceGrid :items="personalItems" @select="handlePersonalSelect" />
          </MySection>

          <MySection title="商家服务">
            <ServiceBanner title="活动一点通" desc="一键快速了解今日抢购和爆款玩法" tone="peach" />
            <ServiceGrid :items="corporateItems" />
          </MySection>

          <MySection title="工具助手">
            <ServiceBanner title="爆款生活小助手" desc="常用查询和玩法指引更集中" tone="sand" />
            <ServiceGrid :items="toolItems" />
          </MySection>
        </div>
      </main>

      <TabBar :model-value="props.activeTab" :items="tabItems" @update:model-value="handleTabChange" />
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
  grid-template-rows: auto minmax(0, 1fr) auto;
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
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
}

@media (max-width: 420px) {
  .content-stack {
    padding: 10px;
  }
}
</style>
