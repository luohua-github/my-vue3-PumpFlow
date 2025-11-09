<template>
  <article class="card">
    <img :src="img" alt="" class="card-img"/>
    <div class="card-body">
      <h3>{{ title }}</h3>
      <p class="meta">{{ desc }}</p>
      <router-link class="btn" :to="`/product/${slug}`">查看详情</router-link>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps({ title: String, desc: { type: String, default: '' }, slug: String })
const img = computed(()=> props.slug ? `/images/pumps/${props.slug}.jpg` : '/images/banner.jpg')
</script>
