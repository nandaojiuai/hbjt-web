import {createWebHistory, createRouter, createWebHashHistory} from 'vue-router'
// 公共路由
export const constantRoutes = [
    {  //驾培首页统计大屏
        path: '/Driver',
        component: () => import('@/views/Driver/index.vue'),
        hidden: true
    },
    {  //客货邮首页统计大屏
        path: '/passenger',
        component: () => import('@/views/passenger/index.vue'),
        hidden: true
    },
    {  //交通资源及要素首页统计大屏
        path: '/transportation',
        component: () => import('@/views/transportation/index.vue'),
        hidden: true
    },
    {  //水运码头首页大屏
        path: '/dock',
        component: () => import('@/views/dock/index.vue'),
        hidden: true
    },
    {  //安全运行保障模块首页大屏
        path: '/safety',
        component: () => import('@/views/safety/index.vue'),
        hidden: true
    },


]


const router = createRouter({
    // history: createWebHistory(),
    history: createWebHashHistory(),
    routes: constantRoutes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition
        }
        return {top: 0}
    },
});

export default router;
