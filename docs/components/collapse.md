---
title: Collapse | V-Element
description: Collapse 组件的文档
---

# Collapse 折叠面板

通过折叠面板收纳内容区域

## 基础用法

可同时展开多个面板，面板之间不影响

<preview path="../demo/Collapse/Basic.vue" title="Collapse 折叠面板" description="Collapse 基础用法"></preview>

## 手风琴效果

每次只能展开一个面板

通过 `accordion` 属性来设置是否以手风琴模式显示。

<preview path="../demo/Collapse/Accordion.vue" title="Collapse 折叠面板" description="Collapse 手风琴效果"></preview>

## 自定义面板标题

除了可以通过 `title` 属性以外，还可以通过具名 `slot` 来实现自定义面板的标题内容，以实现增加图标等效果。

<preview path="../demo/Collapse/TitleSlot.vue" title="Collapse 折叠面板" description="Collapse 手风琴效果"></preview>

## Collapse API

### 属性

| Name                  | Description                                                             | Type                                                                            | Default |
| --------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------- |
| model-value / v-model | 展开的项目。string 或 number 类型的数组                                  | `Array`                                                                            |   []   |
| accordion             | 是否为手风琴模式                                                         | `boolean`                                                                         | false   |

### 事件

| Name              | Description                                                             | Type                                                                            |
| ----------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| change            | 改变折叠面板状态                                                         | `Function`                                                                        |
| update:modelValue | 改变折叠面板状态                                                         | `Function`                                                                        |

### 插槽

| Name              | Description                                                             | 子标签                                                                            |
| ----------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| default           | 自定义默认内容                                                           | Collapse Item                                                                        |

## Collapse Item API

### 属性

| Name                  | Description                                                             | Type                                                                            | Default |
| --------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------- |
| name                  | 唯一标志符                                                               | `string` / `number`                                                                 |   --    |
| title                 | 面板标题                                                                 | `string`                                                                          | ''      |
| disabled	            | 是否禁用                                                                 | `boolean`                                                                         | false      |

### 插槽

| Name              | Description                                                             |
| ----------------- | ----------------------------------------------------------------------- |
| default           | Collapse Item 的内容                                                    |
| title             | Collapse Item 的标题                                                    |