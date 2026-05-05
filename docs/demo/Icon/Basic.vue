<script setup lang="ts">
  import Icon from '../../../src/components/Icon/Icon.vue'
</script>

<template>
  <div class="vk-icon">
    <Icon type="primary" icon="arrow-up"></Icon>
  </div>
  <div class="vk-icon">
    <Icon type="success" :icon="['fas', 'house']"></Icon>
  </div>
  <div class="vk-icon">
    <Icon type="info" :icon="['fas', 'file']"></Icon>
  </div>
  <div class="vk-icon">
    <Icon type="warning" :icon="['fas', 'headphones']"></Icon>
  </div>
  <div class="vk-icon">
    <Icon type="danger" :icon="['fas', 'magnifying-glass']"></Icon>
  </div>
</template>

<style>
.vk-icon {
  margin-right: 10px;
}
</style>
