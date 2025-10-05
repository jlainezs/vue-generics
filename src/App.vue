<template>
  <header>
    <ul class="nav-bar">
      <li><router-link to="/">Home</router-link></li>
      <li><router-link to="/recipes">Recipes</router-link></li>
      <li><router-link to="/websites">Web sites</router-link></li>
    </ul>
  </header>
  <main>
    <router-view />
  </main>
</template>

<script setup lang="ts">
</script>

