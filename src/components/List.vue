<template>
  <table>
    <thead>
      <tr>
        <th v-for="header in Headers">
          {{ header }}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in items">
        <td v-for="value in Object.keys(item)">
          {{ item[value] }}
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup lang="ts" generic="T">
import type ListConfig from "@/domain/ListConfig.ts";

defineProps<{
  Headers: string[]
  items: T[]
  selected: T
  config: ListConfig
}>()
</script>
