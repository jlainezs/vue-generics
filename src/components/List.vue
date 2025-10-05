<template>
  <table>
    <thead>
      <tr>
        <th v-for="header in Headers">{{ header }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in items">
        <td>{{ item }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script setup lang="ts" generic="T">
defineProps<{
  Headers: string[]
  items: T[]
  selected: T
}>()
</script>
