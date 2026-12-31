import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/homeIndex.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/gamingView',
      name: 'gaming',
      component: () => import('../views/gamingView.vue'),
    },
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/index.html',
      redirect: '/',
    },
    {
      path: '/legendsPage',
      name: 'legends',
      component: () => import('../views/legendPage.vue'),
    },
    {
      path: '/projectView',
      name: 'projects',
      component: () => import('../views/projectView.vue'),
    },
    {
      path: '/socialPage',
      name: 'socials',
      component: () => import('../views/socialPage.vue'),
    },
    {
      path: '/updatesPage',
      name: 'updates',
      component: () => import('../views/updatesPage.vue'),
    },

    {
      path: '/transport/bus-list',
      name: 'bus-list',
      component: () => import('../views/transport/bus-list.vue'),
    },
    {
      path: '/transport/sort-date/bus-2024',
      name: 'bus-2024',
      component: () => import('../views/transport/sort-date/bus-2024.vue'),
    },

    {
      path: '/transport/sort-mftr/busMftr',
      name: 'busMftr',
      component: () => import('../views/transport/sort-features/busMftr.vue'),
    },

    {
      path: '/transport/sort-features/bus-seats',
      name: 'bus-seats',
      component: () => import('../views/transport/sort-features/bus-seats.vue'),
    },

    {
      path: '/transport/sort-region/NCA/alamedaBus',
      name: 'AlamedaBus',
      component: () => import('../views/transport/sort-region/NCA/alamedaBus.vue'),
    },
    {
      path: '/transport/sort-region/NCA/farNorth',
      name: 'farNorth',
      component: () => import('../views/transport/sort-region/NCA/farNorth.vue'),
    },
    {
      path: '/transport/sort-region/NCA/modestoArea',
      name: 'ModestoArea',
      component: () => import('../views/transport/sort-region/NCA/modestoArea.vue'),
    },
    {
      path: '/transport/sort-region/NCA/napaArea',
      name: 'NapaArea',
      component: () => import('../views/transport/sort-region/NCA/napaArea.vue'),
    },
    {
      path: '/transport/sort-region/NCA/sacramentoArea',
      name: 'SacramentoArea',
      component: () => import('../views/transport/sort-region/NCA/sacramentoArea.vue'),
    },
    {
      path: '/transport/sort-region/NCA/SFPeninsula',
      name: 'SFPeninsula',
      component: () => import('../views/transport/sort-region/NCA/SFPeninsula.vue'),
    },
    {
      path: '/transport/sort-region/NCA/sonomaMarin',
      name: 'SonomaMarin',
      component: () => import('../views/transport/sort-region/NCA/sonomaMarin.vue'),
    },

    {
      path: '/transport/sort-region/SCA/centralCoast',
      name: 'CentralCoast',
      component: () => import('../views/transport/sort-region/SCA/centralCoast.vue'),
    },
    {
      path: '/transport/sort-region/SCA/fresnoArea',
      name: 'FresnoArea',
      component: () => import('../views/transport/sort-region/SCA/fresnoArea.vue'),
    },
    {
      path: '/transport/sort-region/SCA/kernArea',
      name: 'KernArea',
      component: () => import('../views/transport/sort-region/SCA/kernArea.vue'),
    },
    {
      path: '/transport/sort-region/SCA/LAInner',
      name: 'LAInner',
      component: () => import('../views/transport/sort-region/SCA/LAInner.vue'),
    },
    {
      path: '/transport/sort-region/SCA/LAOuter',
      name: 'LAOuter',
      component: () => import('../views/transport/sort-region/SCA/LAOuter.vue'),
    },

    {
      path: '/transport/sort-region/bus-misc',
      name: 'bus-misc',
      component: () => import('../views/transport/sort-region/bus-misc.vue'),
    },
    {
      path: '/transport/sort-region/bus-NCA',
      name: 'bus-NCA',
      component: () => import('../views/transport/sort-region/bus-NCA.vue'),
    },
    {
      path: '/transport/sort-region/bus-SCA',
      name: 'bus-SCA',
      component: () => import('../views/transport/sort-region/bus-SCA.vue'),
    },
    {
      path: '/transport/sort-region/train-CA',
      name: 'train-CA',
      component: () => import('../views/transport/sort-region/train-CA.vue'),
    },
    {
      path: '/transport/sort-region/bus-NV',
      name: 'bus-NV',
      component: () => import('../views/transport/sort-region/bus-NV.vue')
    },
    {
      path: '/transport/sort-region/bus-HI',
      name: 'bus-HI',
      component: () => import('../views/transport/sort-region/bus-HI.vue')
    }
  ],
})

export default router
