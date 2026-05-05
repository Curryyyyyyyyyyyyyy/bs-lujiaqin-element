<script setup lang="ts">
  import Form from '@/components/Form/Form.vue'
  import FormItem from '@/components/Form/FormItem.vue'
  import Input from '@/components/Input/Input.vue'
  import Button from '@/components/Button/Button.vue'
  import { reactive, ref } from 'vue';

  const formRef = ref()
  const model = reactive({
    email: '123',
    password: '',
    confirmPwd: ''
  })
  const rules = {
    email: [{type: 'email', required: true, trigger: 'blur'}],
    password: [{type: 'string', required: true, trigger: 'blur', min: 3, max: 5}],
    confirmPwd: [{type: 'string', required: true, trigger: 'blur', min: 3, max: 5}, {
      validator: (rule, value) => value === model.password, trigger: 'blur', message: '两个密码必须相同'
    }],
  }

  const submit = async () => {
    try {
      await formRef.value.validate()
      console.log('passed！')
    } catch (e) {
      console.log('the error', e)
    }
  }
  const reset = () => {
    formRef.value.resetFields()
  }
</script>

<template>
  <div>
    <Form :model="model" :rules="rules" ref="formRef">
      <FormItem label="the email" prop="email">
        <Input v-model="model.email"></Input>
      </FormItem>
      <FormItem label="the password" prop="password">
        <Input type="password" v-model="model.password"></Input>
      </FormItem>
      <FormItem label="the confirmPwd" prop="confirmPwd">
        <Input type="password" v-model="model.confirmPwd"></Input>
      </FormItem>
      <div :style="{textAlign: 'center'}">
        <Button type="primary" @click.prevent="submit">Submit</Button>
        <Button @click.prevent="reset">Reset</Button>
      </div>
    </Form>
    <p>
      form value:
      {{ model }}
    </p>
  </div>
</template>
