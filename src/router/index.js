import {createRouter, createWebHistory} from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Admin from "@/views/Admin.vue";
import AuthUserCallbackView from "@/views/AuthUserCallbackView.vue";
import Test from "../views/Test.vue";
import AuthAdminCallbackView from "@/views/AuthAdminCallbackView.vue";

const adminClientId = import.meta.env.VITE_SANJUP_ADMIN_CLIENT_ID
const userClientId = import.meta.env.VITE_SANJUP_USER_CLIENT_ID
const sanjupApiUrl = import.meta.env.VITE_SANJUP_URL

console.log('adminClientId', adminClientId);
console.log('adminClientId', userClientId);
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView,
        },
        {
            path: '/test',
            name: 'test',
            component: Test,
        },

        {
            path: '/admin',
            name: 'admin',
            component: Admin,
            meta: {guard: 'admin'}
        },

        {
            path: '/user',
            name: 'user',
            component: Admin,
            meta: {guard: 'user'}
        },

        {
            path: '/sso/user/callback',
            name: 'user.callback',
            component: AuthUserCallbackView
        },

        {
            path: '/sso/admin/callback',
            name: 'admin.callback',
            component: AuthAdminCallbackView
        },
    ]
})

// گارد مسیریابی برای بررسی احراز هویت
router.beforeEach((to, from, next) => {
    const guardName = to.meta.guard;
    const isAuthenticated = !!localStorage.getItem(`${guardName}_access_token`)
    const clientId = guardName === 'admin' ? adminClientId : userClientId

    if (to.meta.guard && !isAuthenticated) {
        const randomString = Math.random().toString(36).substring(2, 42)

        window.location.href = guardName === 'admin'
            ? `${sanjupApiUrl}/oauth/admin/authorize?client_id=${clientId}&response_type=code&scope=*&state=${randomString}`
            : `${sanjupApiUrl}/oauth/authorize?client_id=${clientId}&response_type=code&scope=*&state=${randomString}`

    } else {
        next()
    }
})

export default router