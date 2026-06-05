<script setup>
defineProps({
  title: {
    type: String,
    default: '',
  },
  desc: {
    type: String,
    default: '',
  },
  tone: {
    type: String,
    default: 'peach',
  },
})
</script>

<template>
  <article class="service-banner" :class="`tone-${tone}`">
    <div class="banner-copy">
      <strong>{{ title }}</strong>
      <p>{{ desc }}</p>
    </div>
    <div class="banner-visual" aria-hidden="true">
      <span class="cube cube-one"></span>
      <span class="cube cube-two"></span>
      <span class="cube cube-three"></span>
    </div>
  </article>
</template>

<style scoped>
.service-banner {
  min-height: 110px;
  padding: 16px 16px 14px;
  border-radius: calc(var(--card-radius) - 2px);
  display: grid;
  grid-template-columns: minmax(0, 1fr) 108px;
  gap: 12px;
  align-items: center;
  overflow: hidden;
}

.banner-copy strong,
.banner-copy p {
  margin: 0;
}

.banner-copy strong {
  display: block;
  font-size: 18px;
  line-height: 1.15;
  font-weight: 700;
}

.banner-copy p {
  margin-top: 6px;
  font-size: 12px;
  line-height: 1.55;
}

.banner-visual {
  position: relative;
  height: 78px;
}

.cube {
  position: absolute;
  border-radius: 18px;
}

.cube-one {
  width: 54px;
  height: 54px;
  right: 10px;
  top: 0;
}

.cube-two {
  width: 44px;
  height: 44px;
  right: 48px;
  bottom: 2px;
}

.cube-three {
  width: 24px;
  height: 24px;
  right: 0;
  bottom: 12px;
}

.tone-peach {
  background: linear-gradient(135deg, #fff2ed 0%, #ffe4dc 100%);
}

.tone-peach .banner-copy strong {
  color: #d8694d;
}

.tone-peach .banner-copy p {
  color: #c38776;
}

.tone-peach .cube-one,
.tone-peach .cube-two,
.tone-peach .cube-three {
  background: linear-gradient(135deg, rgba(255, 168, 148, 0.78), rgba(248, 117, 104, 0.42));
}

.tone-sand {
  background: linear-gradient(135deg, #fff8ea 0%, #fff0d7 100%);
}

.tone-sand .banner-copy strong {
  color: #d1933f;
}

.tone-sand .banner-copy p {
  color: #be9d6c;
}

.tone-sand .cube-one,
.tone-sand .cube-two,
.tone-sand .cube-three {
  background: linear-gradient(135deg, rgba(255, 204, 127, 0.72), rgba(243, 174, 73, 0.36));
}

@media (max-width: 420px) {
  .service-banner {
    grid-template-columns: minmax(0, 1fr) 92px;
    min-height: 100px;
    padding: 14px;
  }

  .banner-copy strong {
    font-size: 17px;
  }
}
</style>
