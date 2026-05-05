---
title: Icon | V-Element
description: Icon 组件的文档
---

# Icon 图标

## 基础用法

<preview path="../demo/Icon/Basic.vue" title="Icon 图标" description="基础用法"></preview>

## API

### 属性

此 Icon 组件是对 fontawesome 的字体组件进行二次封装，沿用了 fontawesome 组件的所有属性，请前往 fontawesome 官网了解更多属性。`https://fontawesome.com/icons`

| Name                  | Description                                                             | Type                                                                            | Default |
| --------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------- |
| type                  | 常用颜色类型                                                             | `primary` / `info` / `success` / `danger` / `warning`                           |   --    |
| color                 | 自定义颜色                                                               | `string`                                                                        | 继承颜色 |