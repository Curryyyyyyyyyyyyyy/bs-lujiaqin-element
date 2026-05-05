import { onMounted, onUnmounted, type Ref } from "vue";

const useClickOutside = (elementRef: Ref<undefined | HTMLElement>, callback: (e: MouseEvent) => void) => {
  const hanlder = (e: MouseEvent) => {
    if(elementRef.value && e.target) {
      if(!elementRef.value.contains(e.target as HTMLElement)) {
        callback(e)
      }
    }
  }
  onMounted(() => {
    document.addEventListener('click', hanlder)
  })
  onUnmounted(() => {
    document.removeEventListener('click', hanlder)
  })
}

export default useClickOutside
