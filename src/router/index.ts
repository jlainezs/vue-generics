import { createRouter, createWebHistory } from 'vue-router'
import HomePage from "@/views/HomePage.vue";
import RecipesPage from "@/views/RecipesPage.vue";
import WebSitesPage from "@/views/WebSitesPage.vue";


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/recipes',
      name: 'recipes',
      component: RecipesPage
    },
    {
      path: '/websites',
      name: 'websites',
      component: WebSitesPage,
    }
  ],
})

export default router
