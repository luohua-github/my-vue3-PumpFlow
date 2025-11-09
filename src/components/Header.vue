<template>
  <header class="navbar">
    <div class="nav-inner">
      <div class="brand">{{ company }}</div>

      <nav class="nav-desktop">
        <router-link to="/">首页</router-link>
        <router-link to="/products">产品中心</router-link>
        <!-- <router-link to="/solutions">解决方案</router-link> -->
        <router-link to="/about">关于我们</router-link>
        <router-link to="/contact">联系我们</router-link>
      </nav>

      <div class="right">
        <div class="phone">电话：15617917039</div>
        <button class="hamburger" @click="toggle" aria-label="菜单">
          <span :class="{open: open}"></span>
          <span :class="{open: open}"></span>
          <span :class="{open: open}"></span>
        </button>
      </div>
    </div>

    <transition name="slide">
      <nav v-if="open" class="nav-mobile" @click="toggle">
        <router-link to="/">首页</router-link>
        <router-link to="/products">产品中心</router-link>
        <!-- <router-link to="/solutions">解决方案</router-link> -->
        <router-link to="/about">关于我们</router-link>
        <router-link to="/contact">联系我们</router-link>
      </nav>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const open = ref(false)
const company = '郑州兆晖暖通设备有限公司'
function toggle(){ open.value = !open.value }
</script>
