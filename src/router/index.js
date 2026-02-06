import { createRouter, createWebHistory } from 'vue-router'
import store from '../store'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/Login.vue'),
    meta: {
      requiresGuest: true
    }
  },
  {
    path: '/requests',
    name: 'requests',
    component: () => import('../views/RequestsInbox.vue')
  },
  {
    path: '/register',
    name: 'signup',
    component: () => import('../views/Signup.vue'),
    meta: {
      requiresGuest: true
    }
  },
  {
    path: '/pts/:id',
    name: 'pt-detail',
    component: () => import('../views/PTDetail.vue')
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/Profile.vue'),
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/request/:id',
    name: 'request-detail',
    component: () => import('../views/RequestDetail.vue'),
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/requests-history',
    name: 'requests-history',
    component: () => import('../views/RequestsHistory.vue'),
    meta: {
      requiresAuth: true
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = store.getters.isAuthenticated

  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'login' })
  } else if (to.meta.requiresGuest && isAuthenticated) {
    next({ name: 'home' })
  } else {
    next()
  }
})

export default router
