import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const routes = [
    {
        path: '/',
        redirect: '/todos',
    },
    {
        path: '/login',
        component: () => import('../Pages/Login.vue'),
        meta: { requiresAuth: false },
    },
    {
        path: '/register',
        component: () => import('../Pages/Register.vue'),
        meta: { requiresAuth: false },
    },
    {
        path: '/todos',
        component: () => import('../Pages/Todos.vue'),
        meta: { requiresAuth: true },
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach(async (to, from, next) => {
    const authStore = useAuthStore();

    if (authStore.token && !authStore.user) {
        await authStore.initializeAuth();
    }

    const requiresAuth = to.meta.requiresAuth;

    // 2. Auth Required Routes (e.g., /todos)
    if (requiresAuth && !authStore.isAuthenticated) {
        next('/login');
    } else if (!requiresAuth && authStore.isAuthenticated && (to.path === '/login' || to.path === '/register')) {
        next('/todos');
    } else {
        next();
    }
});

export default router;
