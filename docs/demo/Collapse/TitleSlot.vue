<script setup lang="ts">
  import { ref } from 'vue';
  import Collapse from '../../../src/components/Collapse/Collapse.vue'
  import CollapseItem from '../../../src/components/Collapse/CollapseItem.vue'

  const openedValue = ref(['ItemA'])
</script>

<template>
  <Collapse v-model="openedValue" accordion>
    <CollapseItem name="ItemA">
      <template #title>
        <h4>ItemA</h4>
      </template>
      <div>
        this is Item A
      </div>
    </CollapseItem>
    <CollapseItem name="ItemB" title="ItemB">
      <div>
        this is Item B
      </div>
    </CollapseItem>
    <CollapseItem name="ItemC" title="ItemC">
      <div>
        this is Item C
      </div>
    </CollapseItem>
    <CollapseItem name="ItemD" title="ItemD">
      <div>
        this is Item D
      </div>
    </CollapseItem>
  </Collapse>
</template>
