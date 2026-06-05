<template>
  <article class="official-card">
    <div class="service-avatar" aria-hidden="true"></div>
    <div class="service-copy">
      <strong>官方活动助手</strong>
      <p>为您提供抢购攻略与开抢提醒</p>
    </div>
    <button class="wechat-btn" type="button">+ 领福利</button>
  </article>
</template>

<style scoped>
.official-card {
  display: grid;
  grid-template-columns: 50px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 14px 14px 14px 12px;
  border-radius: calc(var(--card-radius) - 2px);
  background:
    linear-gradient(135deg, rgba(236, 243, 255, 0.94), rgba(245, 249, 255, 0.98)),
    linear-gradient(90deg, rgba(77, 132, 255, 0.12), rgba(125, 194, 255, 0.06));
}

.service-avatar {
  width: 50px;
  height: 50px;
  border-radius: calc(var(--card-radius) - 1px);
  background:
    radial-gradient(circle at 50% 26%, #704532 0 24%, transparent 25%),
    radial-gradient(circle at 50% 62%, #f1d2bf 0 33%, transparent 34%),
    linear-gradient(180deg, #dce9ff 0%, #ffffff 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.service-copy strong,
.service-copy p {
  margin: 0;
}

.service-copy strong {
  color: #203149;
  font-size: 16px;
  font-weight: 700;
}

.service-copy p {
  margin-top: 4px;
  color: #6a7a90;
  font-size: 12px;
}

.wechat-btn {
  border: 0;
  height: 30px;
  padding: 0 14px;
  border-radius: 999px;
  background: linear-gradient(135deg, #5f93ff 0%, #2f69ea 100%);
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}

@media (max-width: 420px) {
  .official-card {
    grid-template-columns: 46px minmax(0, 1fr) auto;
    gap: 10px;
  }

  .service-avatar {
    width: 46px;
    height: 46px;
  }
}
</style>
