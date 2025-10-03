import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/atletas',
      name: 'atletas',
      component: () => import('../views/AtletasListView.vue'),
    },
    {
      path: '/ciudades',
      name: 'ciudades',
      component: () => import('../views/CiudadListView.vue'),
    },
    {
      path: '/atletaform',
      name: 'atletaform-create',
      component: () => import('../views/AtletaFormView.vue'),
    },
    {
      path: '/atletaform/:id',
      name: 'atletaform-edit',
      component: () => import('../views/AtletaFormView.vue'),
    },
    {
      path: '/ciudadform',
      name: 'ciudadform-create',
      component: () => import('../views/CiudadFormView.vue'),
    },
    {
      path: '/ciudadform/:id',
      name: 'ciudadform-edit',
      component: () => import('../views/CiudadFormView.vue'),
    },
  ],
})

export default router
