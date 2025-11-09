<template>
  <div>
    <h1>{{ title }}</h1>
    <img :src="img" alt="" class="detail-img" />
    <p>{{ title }} 采用高效节能设计，适用于供热、给排水、消防、工业等多领域。</p>

    <h2>技术参数（示例）</h2>
    <table>
      <tr>
        <td>流量范围</td>
        <td>0.5–1200 m³/h</td>
      </tr>
      <tr>
        <td>扬程范围</td>
        <td>0.5–200 m</td>
      </tr>
      <tr>
        <td>电机功率</td>
        <td>0.55–315 kW</td>
      </tr>
      <tr>
        <td>防护等级</td>
        <td>IP55（标准）</td>
      </tr>
    </table>

    <div style="margin-top:12px;">
      <!-- <router-link class="btn" to="/contact">询价/选型</router-link> -->
      <router-link class="btn outline" to="/products">返回产品中心</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
const titles = {
  'vertical-single-stage-pump': '立式单级泵/管道泵',
  'horizontal-single-stage-centrifugal-pump': '卧式单级离心泵',
  'gdl-vertical-multistage-pump': 'GDL立式多级泵',
  'cdl-vertical-multistage-pump': 'CDL立式多级泵',
  'wq-submersible-sewage-pump': 'WQ潜水排污泵',
  'secondary-boosting-unit': '二次加压成套机组设备',
  'firefighting-pump': '消防泵',
  'firefighting-pressure-stabilizing-unit': '消防稳压成套机组设备',
  'control-cabinets': '各种控制柜'
}
const route = useRoute()
const slug = route.params.slug as string
const title = computed(() => titles[slug] || '产品详情')
const img = computed(() => slug ? `/images/pumps/${slug}.jpg` : '/images/banner.jpg')
</script>
