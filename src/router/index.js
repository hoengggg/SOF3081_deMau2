import Page from '@/component/Page.vue'
import TrangChu from '@/component/TrangChu.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', component: TrangChu},  //phải khai báo 1 đg dẫn mặc định
    {path: '/phone', component: TrangChu}, //và 1 đường dẫn này
    {path: '/phone/add', component: TrangChu},
    {path: '/phone/:id/detail', component: TrangChu},
    {path: '/page', component: Page},
  ],
})

export default router
