export type ButtonType = 'primary' | 'success' | 'warning' | 'danger' | 'info'
export type ButtonSize = 'small' | 'large'
export type NativeType = 'button' | 'submit' | 'reset'

export interface ButtonProps {
  type?: ButtonType       // 按钮类型
  size?: ButtonSize       // 尺寸
  plain?: boolean         // 是否为朴素元素
  round?: boolean         // 是否为圆角按钮
  circle?: boolean        // 是否为圆形按钮
  disabled?: boolean      // 按钮是否为禁用状态
  nativeType?: NativeType // 原生 type 属性
  autofocus?: boolean     // 原生 autofocus 属性
  icon?: string           // 添加的图标名称
  loading?: boolean       // 按钮是否为加载状态
}

export interface ButtonInstance {
  ref: HTMLButtonElement
}
