<script setup lang="ts">
  import { computed, onMounted, ref } from 'vue';
  import RenderVnode from '../Common/RenderVnode';
  import Icon from '../Icon/Icon.vue';
  import type { MessageProps } from './types';
  import { getLastBottomOffset } from './methods';
  import useEventListener from '../../hooks/useEventListener';

  defineOptions({
    name: 'VkMessage'
  })
  const props = withDefaults(defineProps<MessageProps>(), {
    type: 'info',
    duration: 3000,
    offset: 20,
    transitionName: 'fade-up'
  })
  const visible = ref(false)
  const messageRef = ref<HTMLElement>()
  // 计算偏移高度
  const height = ref(0)
  // 上一个实例的最下面的坐标数字， 第一个是0
  const lastOffset = computed(() => getLastBottomOffset(props.id))
  // 这个元素应该使用的top
  const topOffset = computed(() => props.offset + lastOffset.value)
  // 为下一个元素预留的 offset, 也就是它最低端 bottom 的值
  const bottomOffset = computed(() => height.value + topOffset.value)
  const cssStyle = computed(() => ({
    top: topOffset.value + 'px',
    zIndex: props.zIndex
  }))
  let timer: any
  function startTimer() {
    if(props.duration === 0) return
    timer = setTimeout(() => {
      visible.value = false
    }, props.duration);
  }
  function clearTimer() {
    clearTimeout(timer)
  }
  onMounted(async () => {
    visible.value = true
    startTimer()
    // await nextTick()
    // height.value = messageRef.value!.getBoundingClientRect().height
  })
  function keydown(e: Event) {
    const event = e as KeyboardEvent
    if(event.code === 'Escape') {
      visible.value = false
    }
  }
  useEventListener(document, 'keydown', keydown)
  // watch(visible, (newValue) => {
  //   if(!newValue) {
  //     props.onDestroy()
  //   }
  // })
  function destroyComponent() {
    props.onDestroy()
  }
  function updateHeight() {
    height.value = messageRef.value!.getBoundingClientRect().height
  }
  defineExpose({
    bottomOffset,
    visible
  })
</script>

<template>
  <transition
    :name="transitionName"
    @enter="updateHeight"
    @after-leave="destroyComponent"
  >
    <div
      v-show="visible"
      class="vk-message"
      :class="{
        [`vk-message--${type}`]: type,
        'is-close': showClose
      }"
      role="alert"
      ref="messageRef"
      :style="cssStyle"
      @mouseenter="clearTimer"
      @mouseleave="startTimer"
    >
      <div class="vk-message__content">
        <slot>
          <RenderVnode :v-node="message" v-if="message"></RenderVnode>
        </slot>
      </div>
      <div class="vk-message__close" v-if="showClose">
        <Icon @click.stop="$event => visible = false" icon="xmark"></Icon>
      </div>
    </div>
  </transition>
</template>

<!-- <style>
.vk-message {
  width: max-content;
  position: fixed;
  left: 50%;
  top: 20px;
  transform: translateX(-50%);
  border: 1px solid blue;
}
</style> -->
