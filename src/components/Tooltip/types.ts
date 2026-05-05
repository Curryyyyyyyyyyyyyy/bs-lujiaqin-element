import type { Options, Placement } from "@popperjs/core"

export interface TooltipProps {
  content?: string                 // 显示的内容
  trigger?: 'hover' | 'click'      // 如何触发 Tooltip
  placement?: Placement            // Tooltip 组件出现的位置
  manual?: boolean                 // 是否开启手动触发模式
  popperOptions?: Partial<Options> // popper配置项
  transition?: string              // 动画名称
  openDelay?: number               // 在触发后多久显示内容，单位毫秒
  closeDelay?: number              // 延迟关闭，单位毫秒
}

export interface TooltipEmits {
  (e: 'visible-change', value: boolean) : void
  (e: 'click-outside', value: boolean) : void
}

export interface TooltipInstance {
  show: () => void
  hide: () => void
}
