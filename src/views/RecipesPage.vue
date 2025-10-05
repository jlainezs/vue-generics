<template>
  <h1>Recipes</h1>
  <List :items="items" :selected="items[0]" :Headers="headers"/>
</template>

<script setup lang="ts">
import Recipe from "@/domain/Recipe.ts"
import {ref} from "vue"
import List from "@/components/List.vue"

const items = ref<Recipe[]>([
    new Recipe("Recipe 1", "Ingredient 1"),
    new Recipe("Recipe 2", "Ingredient 2"),
    new Recipe("EERecipe 3", "Ingredient 3"),
    new Recipe("Recipe 4", "Ingredient 4"),
])

const headers = ref<string[]>(["Name", "Ingredients"])
</script>
