<template>
  <div>
    <!-- <section class="hero">
      <h1>我司产品优势</h1>
      <p class="subtitle">轻松解决系统流量问题，满足系统供暖流量</p>
      <p class="subtitle">减阻节电增流供暖系统和一对一管网水力平衡完美结合是供暖系统的一次技术革命</p>
      <p class="subtitle">目前我公司所完成项目均施工完成调试完成，均不需要再调节，节省大量人力物力，全部满足用户需求</p>
      <div class="hero-actions">
        <router-link class="btn" to="/products">查看产品中心</router-link>
      </div>
    </section> -->

    <section>
      <h2>产品精选</h2>
      <div class="grid">
        <ProductCard v-for="p in products" :key="p.slug" :title="p.name" :slug="p.slug" :desc="p.desc" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import ProductCard from '../components/ProductCard.vue'
const company = '郑州兆晖暖通设备有限公司'
const products = [
  { name: '立式单级泵/管道泵', slug: 'vertical-single-stage-pump', desc: '适用于供热/水处理/排污/消防等' },
  { name: '卧式单级离心泵', slug: 'horizontal-single-stage-centrifugal-pump', desc: '高效离心设计，节能稳定' },
  { name: 'GDL立式多级泵', slug: 'gdl-vertical-multistage-pump', desc: '多级增压，适应高扬程场景' },
  { name: 'CDL立式多级泵', slug: 'cdl-vertical-multistage-pump', desc: '节能型多级泵，耐用可靠' }
]
</script>
