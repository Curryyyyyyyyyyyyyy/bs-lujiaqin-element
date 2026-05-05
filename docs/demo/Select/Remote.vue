<script setup lang="ts">
  import { ref } from 'vue'
  import Select from '@/components/Select/Select.vue'
  const test = ref('')
  const states = [
    'Alabama',
    'Afsdovksdf',
    'Afjosd',
    'Cdjisof',
    'Cdiose',
    'Dfpdsjpo',
    'Dfdskgp',
    'Fdfsg',
    'Fdspojg',
    'Gfsgewsewf',
    'Hdfspogj',
    'Idso',
    'Isperof',
    'Jopierwg',
    'Kopws',
    'Kisjoig',
    'Lowsijg',
    'Miowsgj',
    'Mpowsg',
    'Nioowrg',
    'Ovuhbiows',
    'Poidrws',
    'Qvoiwsf',
    'Qopvsdv',
    'Rvo0psv',
    'Svgweop',
    'Sgweop',
    'Tpgkssdop',
    'Uoperg',
    'Vpowr',
    'Wwsopk',
    'Xopkrwf',
    'Xpwrof',
    'Zvfbdk'
  ]

  const remoteFilter = (query) => {
    return new Promise((resolve) => {
      if(query) {
        setTimeout(() => {
          const options = states.filter((item) => {
            return item.toLowerCase().includes(query.toLowerCase())
          }).map(label => {
            return {label, value: label}
          })
          resolve(options)
        }, 500);
      } else {
        resolve([])
      }
    })
  }
  const handleFetch = (query) => {
    if(!query) return Promise.resolve([])
    return fetch(`https://api.github.com/search/repositories?q=${query}`)
    .then(res => res.json())
    .then(({items}) => {
      return items.slice(0, 10).map(item => ({label: item.name, value: item.id}))
    })
  }
</script>
<template>
  <Select v-model="test" placeholder="搜索远程结果" filterable remote :remote-method="handleFetch" />
</template>
