<template>
  <h1>Web sites</h1>
  <List :items="items" :selected="items[0]" :Headers="headers" :config="listConfig"/>
</template>

<script setup lang="ts">
import WebSite from "@/domain/WebSite.ts"
import {ref} from "vue"
import List from "@/components/List.vue"
import ListConfig from "@/domain/ListConfig.ts"

const items = ref<WebSite[]>([
    new WebSite("Google", "https://www.google.com"),
    new WebSite("Vue", "https://vuejs.org/"),
    new WebSite("PHP", "https://www.php.net/"),
    new WebSite("Laravel", "https://laravel.com/"),
])

const headers = ref<string[]>(["Name", "URL"])
const listConfig = ref<ListConfig>(new ListConfig(false))
</script>
