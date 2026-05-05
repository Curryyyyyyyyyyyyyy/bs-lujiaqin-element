<script setup lang="ts">
  import { h, onMounted, ref } from 'vue';
  import Icon from './components/Icon/Icon.vue';
  import Button from './components/Button/Button.vue';
  import Collapse from './components/Collapse/Collapse.vue';
  import CollapseItem from './components/Collapse/CollapseItem.vue';
  import Switch from './components/Switch/Switch.vue';
  import Input from './components/Input/Input.vue';
  // import Tooltip from './components/Tooltip/Tooltip.vue';
  import Dropdown from './components/Dropdown/Dropdown.tsx';
  import type { ButtonInstance } from './components/Button/types';
  import type { TooltipInstance } from './components/Tooltip/types';
  import type { MenuOption } from './components/Dropdown/types';
  import { createMessage } from './components/Message/methods.ts';
  // import type { Options } from '@popperjs/core';

  const buttonRef = ref<ButtonInstance | null>(null)
  const tooltipRef = ref<TooltipInstance | null>(null)
  // const options: Partial<Options> = {placement: 'right-end', strategy: 'fixed'}
  const openedValue = ref(['a'])
  const options: MenuOption[] = [
    {key:1, label: h('b', 'this is bold')},
    {key:2, label: 'item2', disabled: true},
    {key:3, label: 'item3', divided: true},
    {key:4, label: 'item4'},
  ]
  const inlineConsole = (...args: any) => {
    console.log(...args)
  }
  const open = () => {
    tooltipRef.value?.show()
  }
  const close = () => {
    tooltipRef.value?.hide()
  }
  onMounted(() => {
    const instance = createMessage({message: 'hello world', duration: 0, type:'warning', showClose: true})
    createMessage({message: 'hello world again', duration: 0, type:'info', showClose: true})
    createMessage({message: 'hello world again', duration: 0, type: 'success', showClose: true})
    if(buttonRef.value) {
      console.log(buttonRef.value.ref)
    }
    setTimeout(() => {
      instance.destroy()
    }, 2000);
  })
  const value = ref(false)
  const inputValue = ref('')
</script>

<template>
  <Switch v-model="value" active-text="11111111111111" size="large"></Switch>
  <Input v-model="inputValue" clearable show-password></Input>
  <header>
    <Dropdown
      :menu-options="options"
      placement="right-start"
      trigger="click"
      @visible-change="(e) => inlineConsole('visible-change', e)"
      @select="(e) => inlineConsole('select', e)"
      ref="tooltipRef"
    >
      <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />
      <template #content>
        <h1>hello Tooltip aaaaaaaaaaaaaaaaa<br>dsvsivjisvsv</h1>
      </template>
    </Dropdown>
  </header>
  <Icon icon="arrow-up"  type="success"/>
  <main>
    <Button ref="buttonRef" @click="open">Test Button</Button>
    <Button plain @click="close">Plain Button</Button>
    <Button round>Round Button</Button>
    <Button circle>VK</Button>
    <Button disabled>Disabled Button</Button><br><br>
    <Button type="primary">primary</Button>
    <Button type="success">success</Button>
    <Button type="info">info</Button>
    <Button type="warning">warning</Button>
    <Button type="danger">danger</Button><br><br>
    <Button type="primary" plain>primary</Button>
    <Button type="success" plain>success</Button>
    <Button type="info" plain>info</Button>
    <Button type="warning" plain>warning</Button>
    <Button type="danger" plain>danger</Button><br><br>
    <Button size="large">large</Button>
    <Button size="small">small</Button><br><br>
    <Button size="large" loading>loading</Button>
    <Button size="large" icon="arrow-up">Icon</Button><br><br>


    <Collapse v-model="openedValue" accordion>
      <CollapseItem name="a">
        <template #title>
          <h1>nice title</h1>
        </template>
        <h1>headline title</h1>
        <div>this is a content aaa</div>
      </CollapseItem>
      <CollapseItem name="b" title="nice title b item b">
        <div>this is bbbb test</div>
      </CollapseItem>
      <CollapseItem name="c" title="nice title c item c" disabled>
        <div>this is ccc test</div>
      </CollapseItem>
    </Collapse>
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
  margin: 0 auto;
}

.logo {
  display: block;
  border: 1px solid green;
}

</style>
