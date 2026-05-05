import type { VNode } from "vue";
import type { TooltipProps } from "../Tooltip/types";

export interface DropdownProps extends TooltipProps {
  menuOptions: MenuOption[], // 菜单选项
  hideAfterClick?: boolean   // 是否在点击菜单项后隐藏菜单
}
export interface MenuOption {
  label: string | VNode // 菜单展示标签
  key: string | number  // 菜单选项的key
  disabled?: boolean    // 是否禁用
  divided?: boolean     // 是否显示分隔符
}

export interface DropdownEmits {
  (e: 'visible-change', value: boolean): void
  (e: 'select', value: MenuOption): void
}
export interface DropdownInstance {
  show: () => void
  hide: () => void
}
