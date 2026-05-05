<script setup lang="ts">
  import { computed, onUnmounted, reactive, ref, watch } from 'vue';
  import type { TooltipEmits, TooltipInstance, TooltipProps } from './types';
  import { createPopper, type Instance } from '@popperjs/core';
  import useClickOutside from '../../hooks/useClickOutside';
  import { debounce } from 'lodash-es';

  defineOptions({
    name: 'VkTooltip'
  })
  const props = withDefaults(defineProps<TooltipProps>(), {
    placement: 'bottom',
    trigger: 'hover',
    transition:'fade',
    openDelay: 0,
    closeDelay: 0
  })
  const eimts = defineEmits<TooltipEmits>()
  const isOpen = ref(false)
  const popperNode = ref<HTMLElement>()
  const triggerNode = ref<HTMLElement>()
  const popperContainerNode = ref<HTMLElement>()
  let popperInstance: null | Instance = null
  let events: Record<string, any> = reactive({})
  let outerEvents: Record<string, any> = reactive({})
  const popperOptions = computed(() => {
    return {
      placement: props.placement,
      modifiers: [
        {
          name: 'offset',
          options: {
            offset: [0, 9]
          },
        }
      ],
      ...props.popperOptions
    }
  })
  const open = () => {
    setTimeout(() => {
      isOpen.value = true
      eimts('visible-change', true)
    }, props.openDelay);
  }
  const close = () => {
    setTimeout(() => {
      isOpen.value = false
      eimts('visible-change', false)
    }, props.closeDelay);
  }
  const openDebounce = debounce(open, props.openDelay)
  const closeDebounce = debounce(close, props.closeDelay)
  const openFinal = () => {
    closeDebounce.cancel()
    openDebounce()
  }
  const closeFinal = () => {
    openDebounce.cancel()
    closeDebounce()
  }
  const togglePopper = () => {
    if(isOpen.value) {
      closeFinal()
    } else {
      openFinal()
    }
  }
  useClickOutside(popperContainerNode, () => {
    if(props.trigger === 'click' && isOpen.value && !props.manual) {
      closeFinal()
    }
    if(isOpen.value) {
      eimts('click-outside', true)
    }
  })
  // 处理如何触发Tooltip
  const attachEvents = () => {
    if(props.trigger === 'hover') {
      events['mouseenter'] = openFinal
      outerEvents['mouseleave'] = closeFinal
    } else if(props.trigger === 'click') {
      events['click'] = togglePopper
    }
  }
  if(!props.manual) {
    attachEvents()
  }
  watch(() => props.manual, (isManual) => {
    if(isManual) {
      events = {}
      outerEvents = {}
    } else {
      attachEvents()
    }
  })
  watch(() => props.trigger, (newTrigger, oldTrigger) => {
    if(newTrigger !== oldTrigger) {
      events = {}
      outerEvents = {}
      attachEvents()
    }
  })
  watch(isOpen, (newValue) => {
    if(newValue) {
      if(triggerNode.value && popperNode.value) {
        popperInstance = createPopper(triggerNode.value, popperNode.value, popperOptions.value)
      } else {
        popperInstance?.destroy()
      }
    }
  }, {flush: 'post'})

  onUnmounted(() => {
    popperInstance?.destroy()
  })

  defineExpose<TooltipInstance>({
    'show':openFinal,
    'hide':closeFinal
  })
</script>

<template>
  <div
    class="vk-tooltip"
    v-on="outerEvents"
    ref="popperContainerNode"
  >
    <div
      class="vk-tooltip__trigger"
      ref="triggerNode"
      v-on="events"
    >
      <slot></slot>
    </div>
    <transition :name="transition">
      <div
        v-if="isOpen"
        class="vk-tooltip__popper"
        ref="popperNode"
      >
        <slot name="content">
          {{ content }}
        </slot>
        <div id="arrow" data-popper-arrow></div>
      </div>
    </transition>
  </div>
</template>
