import { createRouter, createWebHistory } from 'vue-router'

import Homepage from '@/views/Homepage.vue'
import PostPage from '@/views/PostPage.vue'

export const router = createRouter({
  routes: [
    {
      path: '/',
      component: Homepage,
    },
    {
      path: '/post_org',
      component: PostPage,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  history: createWebHistory(),
  scrollBehavior(to, from, savedPosition) {
    return { top: 0 }
  },
})
