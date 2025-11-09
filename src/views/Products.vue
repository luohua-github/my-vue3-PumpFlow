<template>
  <div>
    <h1>产品中心</h1>
    <p class="meta">我们提供以下主要产品线，点击查看详情与参数。</p>
    <div class="grid">
      <ProductCard v-for="p in products" :key="p.slug" :title="p.name" :slug="p.slug" :desc="p.desc" />
    </div>
  </div>
</template>

<script setup lang="ts">
import ProductCard from '../components/ProductCard.vue'
const products = [
  { name:'立式单级泵/管道泵', slug:'vertical-single-stage-pump', desc:'适用于供热/水处理/排污/消防等' },
  { name:'卧式单级离心泵', slug:'horizontal-single-stage-centrifugal-pump', desc:'高效离心设计，节能稳定' },
  { name:'GDL立式多级泵', slug:'gdl-vertical-multistage-pump', desc:'多级增压，适应高扬程场景' },
  { name:'CDL立式多级泵', slug:'cdl-vertical-multistage-pump', desc:'节能型多级泵，耐用可靠' },
  { name:'WQ潜水排污泵', slug:'wq-submersible-sewage-pump', desc:'潜水排污，耐磨抗堵' },
  { name:'二次加压成套机组设备', slug:'secondary-boosting-unit', desc:'整机成套，便于安装调试' },
  { name:'消防泵', slug:'firefighting-pump', desc:'满足消防规范，稳定可靠' },
  { name:'消防稳压成套机组设备', slug:'firefighting-pressure-stabilizing-unit', desc:'自动稳压，保障消防水压' },
  { name:'各种控制柜', slug:'control-cabinets', desc:'配电与控制一体化解决方案' }
]
</script>
